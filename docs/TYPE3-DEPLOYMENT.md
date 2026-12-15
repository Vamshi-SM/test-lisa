# Deploying a firm on its own VM (Type 3)

Type 3 gives one firm its own Compute Engine VM, its own `base.env` secret, its own service account, and its own Terraform state prefix. Nothing is shared with another firm, and nothing here touches Type 1 or Type 2.

This document covers the whole path: project bootstrap, secret, worker, firm creation, watching the deployment, verification, cost, and cleanup. Every command is written for Windows PowerShell unless it says otherwise.

## What exists today, and what does not

Built and tested:

- `scripts/bootstrap-type3.ps1`: project bootstrap (custom roles, IAM bindings, state bucket rules, secret container). Verified live against `main-i59jif`.
- `scripts/test-bootstrap-type3.ps1`: offline safety suite, 43 checks.
- `deploy/nyayasetu/terraform/`: the Terraform module that creates the VM, firewall, service account, and secret.
- `deploy/nyayasetu/terraform-worker/`: the worker service that runs Terraform, uploads the secret, and reports phases.
- The console onboard form: "Where it runs" chooses the shared server or its own VM. A Type 3 firm is saved, its job queued, and its page follows the phases.
- `deploy/nyayasetu/type3-firm.mjs`: the same create, status and destroy path from a terminal, for when the console is not reachable.

Not built yet:

- The worker needs a host of its own, with the worker identity attached. Section 4 explains the requirement.
- The console database currently lives on the console server's private Docker network, so the worker must run where it can reach that network.
- On a Type 3 firm's page, people, license changes and upgrades are read-only or absent: the console reaches shared firms over their Docker network, and a Type 3 firm runs elsewhere.

The VM image build on first boot is the slowest part. Expect 20 to 45 minutes before the app answers.

## 1. Before you start

You need:

- The `gcloud` CLI signed in to an account that can change IAM in `main-i59jif`.
- Terraform 1.6 or newer on your machine (only if you want to run the module by hand).
- The console server's `/opt/nyayasetu/base.env`, or an equivalent file with the application keys.

Confirm the context:

```powershell
gcloud auth list --filter=status:ACTIVE --format="value(account)"
gcloud config set project main-i59jif
gcloud config get-value project
```

Expected: your account, then `main-i59jif`. The bootstrap refuses to run against any other project.

## 2. Bootstrap the project, once

Run from the repository root.

Read-only check first. It makes no changes:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\bootstrap-type3.ps1 -PreflightOnly
```

Every line should be `[PASS]`. The script checks that the source secret container exists, not that it has a version, and it says so after the checks. Adding the version is section 3. The last two lines are:

```
Read-only preflight passed. No changes have been made yet.
Preflight-only mode: no GCP mutations were run.
```

Apply the bootstrap:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\bootstrap-type3.ps1
```

It prints the plan, asks you to type `main-i59jif`, then ends with `Type 3 bootstrap completed.`

What it changes, and only this:

- six custom roles: `nsType3WorkerServices`, `nsType3SecretLifecycle`, `nsType3FirmVmServiceAccounts`, `nsType3FirmCompute`, `nsType3ComputeLookup`, `nsType3StateAccess`
- the worker grants on the project, four of them restricted by IAM conditions
- one conditional grant on the state bucket, limited to `nyayasetu/type3/`
- the `ns-type3-source-base-env` secret container, if missing

What it never does: create a VM, run Terraform, read or write a secret payload, replace an existing IAM policy, or change Type 1 or Type 2 resources.

Other modes:

| Mode | Effect |
|---|---|
| `-ValidateOnly` | local checks only, no gcloud calls |
| `-DryRun` | prints the plan, no gcloud calls |
| `-PreflightOnly` | live read-only checks |
| `-Yes` | skips the typed confirmation, for automation |
| `-SourceSecretId` | overrides the secret name, must start with `ns-type3-` |

Running it twice is safe. It reports what already matches and adds only what is missing.

## 3. Load the source secret

This is the one step that uses real credentials. Do it on your own machine and never paste key material into chat, tickets, or commit messages.

Copy the base environment file from the console server:

```powershell
scp root@app.in.councilgpt.com:/opt/nyayasetu/base.env .\base.env.type3
```

Add it as a secret version:

```powershell
gcloud secrets versions add ns-type3-source-base-env --project=main-i59jif --data-file=.\base.env.type3
```

Verify, then remove your local copy:

```powershell
gcloud secrets versions list ns-type3-source-base-env --project=main-i59jif
Remove-Item .\base.env.type3
```

Expected: one version with state `ENABLED`. The worker reads `versions/latest` and copies the payload into each firm's own `<slug>-base-env` secret.

To rotate the keys later, add a new version with the same command. Old versions can stay; `latest` is what everything reads.

## 4. Deploy the worker

The worker is a private container that accepts jobs, runs Terraform, and reports progress into PocketBase. It needs three things from its host:

1. Docker.
2. The `ns-type3-worker@main-i59jif.iam.gserviceaccount.com` identity attached to the VM, so it can get Google credentials without a key file.
3. Network access to the console PocketBase.

Today the console database is only reachable inside the console server's Docker network (`ns-console-type3`), so either run the worker there or give its own VM a route to it. This is the piece that is not yet deployed.

On the host, from the repository root:

```sh
export PB_ADMIN_EMAIL=...            # console PocketBase superuser
export PB_ADMIN_PASSWORD=...
export TYPE3_WORKER_KEY=...          # 32 or more characters, HMAC for worker requests
export TYPE3_WORKER_SERVICE_ACCOUNT_EMAIL=ns-type3-worker@main-i59jif.iam.gserviceaccount.com
export TYPE3_TF_STATE_BUCKET=main-i59jif-nyayasetu-type3-state
export TYPE3_LETSENCRYPT_EMAIL=ops@example.com
export TYPE3_SOURCE_BASE_ENV_SECRET=projects/main-i59jif/secrets/ns-type3-source-base-env/versions/latest
export TYPE3_GIT_REF=dev

docker compose -f deploy/nyayasetu/terraform-worker/compose.yml build
docker compose -f deploy/nyayasetu/terraform-worker/compose.yml up -d
```

Health check:

```sh
docker ps --filter name=ns-console-terraform-worker
docker logs --tail 50 ns-console-terraform-worker
```

Expected: the container is `healthy` and the log contains `type3_worker_listening`.

`TYPE3_GIT_REF` is the branch the firm VM clones at boot. It defaults to `dev`. Set it to a release tag for production, and make sure the branch exists in the repository before you build a VM, otherwise the VM fails at `git clone` and the job ends in `application_health_timeout`.

## 5. Create the firm

Open `https://nyayasetu.councilgpt.com/console/firms/new`.

1. Firm name and address (the subdomain). For a Type 3 firm the address names the firm and its VM; the VM reports its own URL when it is up.
2. Under **Where it runs**, pick **Its own VM**. The machine size (default `e2-standard-4`) and disk (50 GB minimum) appear.
3. First admin, then the license. The license is applied when the VM finishes its first boot.
4. Press **Build its VM**. The page moves to the firm and follows the phases.

What the console does at that point: saves the firm with `deployment_type = type3`, `cloud_provider = gcp`, the project, zone, machine type and disk, pins `terraform_state_prefix = nyayasetu/type3/<firm id>`, and queues one `type3_apply` job. The worker scans for queued jobs every few seconds, so nothing else has to be triggered.

**Shared server** stays the default and behaves exactly as before: it records the firm and calls the provisioner on the India server.

### From a terminal instead

The helper does the same three writes and is useful when the form is not reachable. It lives in the worker image, so run it in the worker container:

```sh
docker exec ns-console-terraform-worker node type3-firm.mjs \
  --sub type3-test \
  --name "Nyaya Setu Type 3 Test" \
  --admin-name "Test Admin" \
  --admin-email you@example.com
```

Optional flags: `--machine-type` (default `e2-standard-4`), `--disk-gb` (default 50, minimum 50), `--seats`, `--budget`. It prints the firm id, the state prefix and the job id, and it refuses to run if the address is taken.

## 6. Watch the deployment

Job phases, in order: `queued`, `init`, `plan`, `secret_upload`, `vm_starting`, `readiness`, `complete`. A destroy job goes `queued`, `destroy`, `complete`. The firm's page in the console shows the current phase while it runs, and the failure plus a Try again button if it stops.

Watch the worker:

```sh
docker logs -f ns-console-terraform-worker
```

Or ask for the job record, using the firm id the helper printed (the page shows the same):

```sh
docker exec ns-console-terraform-worker node type3-firm.mjs --status <firm id>
```

Expected: the firm line, then one row per job with its kind, `status/phase`, attempt count, and `last_error` when something failed.

Watch the VM appear:

```powershell
gcloud compute instances list --project=main-i59jif --filter="zone:asia-south1-a"
```

Expected: `ns-type3-test`, `RUNNING`, machine type `e2-standard-4`, 50 GB `pd-balanced` disk.

Confirm the Terraform state landed under the firm's own prefix:

```powershell
gcloud storage ls gs://main-i59jif-nyayasetu-type3-state/nyayasetu/type3/
```

Expected: a folder named after the firm id, containing `default.tfstate` and `worker.lock.json`.

## 7. Check the result

Startup log on the VM, through IAP only:

```powershell
gcloud compute ssh ns-type3-test --project=main-i59jif --zone=asia-south1-a --tunnel-through-iap --command="sudo tail -n 150 /var/log/nyayasetu-startup.log"
```

Expected ending: `NYAYASETU_DEPLOYMENT_FINISHED` followed by the firm slug, version, public IP, and URL.

Application health, from the worker's own check:

```powershell
$ip = (gcloud compute instances describe ns-type3-test --zone=asia-south1-a --project=main-i59jif --format="value(networkInterfaces[0].accessConfigs[0].natIP)")
Invoke-RestMethod "https://type3-test.$($ip.Replace('.','-')).sslip.io/api/version"
```

Isolation, all four worth checking:

- the VM runs as `ns-type3test-vm@main-i59jif.iam.gserviceaccount.com`, not a shared identity
- that identity can read only `type3-test-base-env`, not any other firm's secret
- the state prefix contains one firm only
- the worker's own grants are conditioned on Type 3 names, so it cannot touch Type 1 or Type 2 resources

## 8. Cost

The test firm costs roughly:

- VM `e2-standard-4` in `asia-south1`: about 0.19 USD per hour, about 4.50 USD per day while it runs
- 50 GB `pd-balanced` boot disk: about 5 USD per month
- egress and Secret Manager calls: negligible at test volume

A stopped VM still pays for the disk. A destroyed VM pays nothing but the state object and the bucket.

## 9. Cleanup

Preferred, from the firm's page in the console: **Remove the VM**. It queues a `type3_destroy` job after you confirm. The page then follows the removal.

From a terminal, the same thing:

```sh
docker exec ns-console-terraform-worker node type3-firm.mjs --destroy <firm id>
```

The helper refuses to queue a destroy for a firm that is not Type 3.

Terraform owns everything the firm got, so the destroy removes the VM, both firewall rules, the VM service account, the per-firm `<slug>-base-env` secret with its versions, and its IAM members. Nothing shared is touched.

If you prefer to run it yourself instead:

```powershell
cd deploy\nyayasetu\terraform
terraform init -reconfigure -backend-config="bucket=main-i59jif-nyayasetu-type3-state" -backend-config="prefix=nyayasetu/type3/<firm id>"
terraform destroy -auto-approve -var-file=type3-test.tfvars -var=create_firm_vm=true
```

What is left afterwards, and yours to remove by hand:

```powershell
gcloud storage rm --recursive gs://main-i59jif-nyayasetu-type3-state/nyayasetu/type3/<firm id>/
```

Then mark the firm record in PocketBase as `deployment_status = destroyed`, or delete the firm and its job records if you do not want the history.

Do not delete the state bucket, the six custom roles, the worker service account, or the source secret while another Type 3 firm exists. None of them are Type 1 or Type 2 resources.

## 10. Troubleshooting

Errors this project actually hit, and what each one means.

| Message | Cause | Fix |
|---|---|---|
| `HTTPError 409 ... already own it` | the bucket exists | already handled; the script treats 409 as already exists |
| `Condition expression compilation failed ... undeclared reference to 'matches'` | IAM Conditions have no regular expressions | conditions now use `startsWith` and `endsWith` |
| `Logical operators count must not be more than 12` | an IAM condition was too complex | clauses were merged; keep new conditions short |
| `not found: 404` on the bucket, with `projectNumber` missing | gcloud's default describe has no project number | the script reads `--raw`, which does |
| bucket reported as containing an object outside the prefix, while empty | an empty bucket still prints `gs://bucket/:` | header lines are ignored |
| the source secret never verifies | Secret Manager returns the project **number** in resource names | the check accepts the number and the project id |
| `remote branch v5-india-001 not found` at boot | the ref does not exist in the repository | set `TYPE3_GIT_REF` or `git_ref` to a real branch or tag |
| `boot_disk_gb` rejected | the database, the worker, and the app schema all require at least 50 | use 50 or more |
| `Required 'compute.subnetworks.use' permission` during apply | was missing from `nsType3FirmCompute`, because the VM sits on the `default` network with an external IP | fixed; the role now includes `compute.subnetworks.get`, `use` and `useExternalIp` |
| `application_health_timeout` | the VM started but the app did not answer within 30 minutes | read `/var/log/nyayasetu-startup.log` on the VM first, usually a failed clone or image build |

One habit to keep: the bootstrap never rewrites a custom role that already exists with different permissions, it stops and asks you to review. When you change a permission list in the script, apply it with gcloud and re-run the bootstrap to confirm:

```powershell
gcloud iam roles update nsType3FirmCompute --project=main-i59jif "--add-permissions=compute.subnetworks.get,compute.subnetworks.use,compute.subnetworks.useExternalIp"
```

## 11. Files that matter

| Path | Purpose |
|---|---|
| `scripts/bootstrap-type3.ps1` | project bootstrap, safe to re-run |
| `scripts/test-bootstrap-type3.ps1` | offline safety suite |
| `deploy/nyayasetu/terraform/` | VM module, startup script, test tfvars |
| `deploy/nyayasetu/terraform-worker/` | worker service and its container |
| `deploy/nyayasetu/type3-firm.mjs` | creates a Type 3 firm and job |
| `lib/os/type3-deployment.ts` | request validation shared by the app |

## Security notes

- The source secret is never in Terraform variables, state, VM metadata, PocketBase, or logs. The worker copies it server-side into the firm's own secret.
- The worker has no key files and no Docker socket. It gets credentials from the attached service account.
- Each firm VM can read only its own secret, and can write nothing into the state bucket.
- The worker's project grants are conditional. Review them with `gcloud projects get-iam-policy main-i59jif --flatten="bindings[].members" --filter="bindings.members:ns-type3-worker@main-i59jif.iam.gserviceaccount.com"`.
