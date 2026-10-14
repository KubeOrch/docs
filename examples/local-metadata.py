"""Exercise the documented saved-metadata journey on an explicit local fixture."""
import argparse
import ipaddress
import json
from pathlib import Path
import secrets
import sys
import time
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, ProxyHandler, Request, build_opener


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--core-url', required=True)
    parser.add_argument('--credentials-file', required=True)
    args = parser.parse_args()
    url = urlsplit(args.core_url)
    host = url.hostname
    loopback = host == 'localhost'
    if host and not loopback:
        try:
            loopback = ipaddress.ip_address(host).is_loopback
        except ValueError:
            pass
    if (url.scheme != 'http' or not loopback or url.username or url.password
            or url.query or url.fragment or url.path.rstrip('/') != '/v1/api'
            or any(char in args.core_url for char in '\\%\r\n\t')):
        raise ValueError('Select an explicit loopback HTTP /v1/api fixture URL')
    _ = url.port  # Validate the explicit port syntax before any request.
    raw = Path(args.credentials_file).read_bytes()
    if len(raw) > 16 * 1024:
        raise ValueError('Private fixture file is too large')
    account = json.loads(raw)
    email, password = account.get('email'), account.get('password')
    if not isinstance(email, str) or not isinstance(password, str) or not email or len(password) < 6:
        raise ValueError('Private fixture needs email and password')
    opener = build_opener(ProxyHandler({}), NoRedirect())
    base = args.core_url.rstrip('/')
    token = None

    # Runtime capability metadata is protected by interactive session auth.
    try:
        with opener.open(Request(base + '/runtime-capabilities'), timeout=15):
            raise RuntimeError('Runtime capabilities unexpectedly allowed an anonymous read')
    except HTTPError as exc:
        status = exc.code
        exc.close()
        if status != 401:
            raise RuntimeError('Unexpected anonymous capability status') from None

    def call(method, endpoint, body=None, key=None):
        time.sleep(0.3)
        headers = {'Accept': 'application/json', 'Content-Type': 'application/json'}
        if token:
            headers['Authorization'] = 'Bearer ' + token
        if key:
            headers['Idempotency-Key'] = key
        data = None if body is None else json.dumps(body).encode('utf-8')
        request = Request(base + endpoint, data=data, headers=headers, method=method)
        try:
            with opener.open(request, timeout=15) as response:
                if response.status not in (200, 201):
                    raise RuntimeError('Unexpected local API status')
                payload = response.read(128 * 1024 + 1)
        except HTTPError as exc:
            status = exc.code
            exc.close()
            raise RuntimeError('Local API request failed with HTTP ' + str(status)) from None
        except URLError:
            raise RuntimeError('Local Core fixture is unavailable') from None
        if len(payload) > 128 * 1024:
            raise RuntimeError('Local API response exceeded the bound')
        return json.loads(payload)

    login = call('POST', '/auth/login', {'email': email, 'password': password})
    token = login.get('token')
    if not isinstance(token, str) or not token:
        raise RuntimeError('Login did not return a private session')
    capabilities = call('GET', '/runtime-capabilities')
    if not isinstance(capabilities, dict) or not isinstance(capabilities.get('workspaceBuildsAvailable'), bool):
        raise RuntimeError('Authenticated runtime capability contract failed')
    marker = 'docs-example-' + secrets.token_hex(6)
    workspace = call('POST', '/workspaces', {'name': marker}, marker + '-workspace')
    workspace_id = workspace['id']
    route = '/workspaces/' + workspace_id
    environment = call('POST', route + '/environments', {'name': 'local-docs'}, marker + '-environment')
    app = call('POST', route + '/applications', {
        'environmentId': environment['id'], 'name': 'empty-docs-draft', 'desiredState': {}
    }, marker + '-application')
    app_route = route + '/applications/' + app['id']
    saved = call('GET', app_route)
    if saved['workspaceId'] != workspace_id or saved['environmentId'] != environment['id'] or saved['desiredState'] != {}:
        raise RuntimeError('Saved metadata identity contract failed')
    context = call('GET', app_route + '/context')
    if (context['schemaVersion'] != 'kubeorch.context.v1' or context['applicationId'] != app['id']
            or context['workspaceId'] != workspace_id or context['availability'] != 'unavailable'
            or context['observations'] or context['applicationName']['trust'] != 'untrusted'):
        raise RuntimeError('Missing-observation context contract failed')
    for mode in ('explain', 'diagnose'):
        insight = call('GET', app_route + '/' + mode)
        if (insight['schemaVersion'] != 'kubeorch.insights.v1' or insight['mode'] != mode
                or insight['engine'] != 'deterministic-evidence' or insight['rulesVersion'] != '1'
                or insight['provider'] != {'status': 'unavailable', 'reason': 'not_configured'}
                or insight['context']['applicationId'] != app['id']):
            raise RuntimeError('Deterministic insight contract failed')
    print('Local saved-metadata, scoped reads, unavailable evidence and deterministic insight checks passed. No deployment or build ran.')


if __name__ == '__main__':
    try:
        main()
    except (ValueError, KeyError, OSError, RuntimeError):
        print('Local example failed; inspect the selected disposable Core safely. Credentials and response bodies are withheld.', file=sys.stderr)
        sys.exit(1)
