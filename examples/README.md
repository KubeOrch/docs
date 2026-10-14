# Local saved-metadata example

Run only against a disposable local Core with a registered private test account.
Use a protected JSON file containing `email` and `password`; other fixture fields
are ignored. Do not put values in command arguments or commit the file.

```sh
python examples/local-metadata.py --core-url http://localhost:3000/v1/api --credentials-file /absolute/path/to/private-test-account.json
```

The example uses no proxy/redirect, requires an explicit loopback HTTP origin,
checks anonymous capability reads fail with 401, logs in, checks authenticated
capability reads succeed, creates a uniquely named workspace/environment/empty draft application,
and reads context/Explain/Diagnose. It verifies identity joins, explicit missing
observations and the deterministic provider-unavailable contract. It prints only
a fixed success message. It never registers an Agent, runs a build or contacts
Kubernetes. Records remain in the disposable DB for review; fixture cleanup is
the operator's explicit next step. This is source/runtime acceptance, not a
published release or a deployment example.
