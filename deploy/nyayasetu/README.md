# Nyaya Setu on the India server

The super admin console is at `https://nyayasetu.councilgpt.com`. Onboarding can provision a firm on the existing India server, or create a dedicated VM in the firm's own GCP project. Dedicated deployments use the firm's external IP with a temporary `sslip.io` hostname and are not attached to the India server's Docker networks.

## Layout

| Path | What |
|---|---|
| `/opt/nyayasetu/src` | `v5-India` source. `.ns-version` holds its commit. |
| `/opt/nyayasetu/base.env` | Shared keys copied from the live `.env.prod`: AI, GCP, Indian Kanoon, SES, backup bucket. |
| `/opt/nyayasetu/secrets/gcp.json` | Google service account (voice, transcription). |
| `/opt/nyayasetu/console/.env` | Console settings and secrets. |
| `/opt/nyayasetu/firms/<sub>/.env` | One firm: version, secrets, console key (mode 600). |
| `/opt/nyayasetu/shared-source.env` | Read-only access to the live PocketBase, for `ns import-shared`. |

## Containers

- **Console** (compose project `ns-console`):
  - `ns-console-app`: the console UI;
  - `ns-console-pb`: the console's database;
  - `ns-console-provisioner`: runs `ns`; holds the Docker socket; private network only;
  - `ns-causelist`: the shared High Court cause-list reader.
- **Each firm** (`ns-<sub>`): `ns-<sub>-app`, `ns-<sub>-pb`, `engine`, `voice`, `gotenberg`, on the networks `ns-<sub>-int` and `ns-<sub>-edge`.
- **Dedicated GCP firm**: its own Compute Engine VM, running the same firm containers behind its own Traefik instance. The console records its project, VM, address and status.

## Dedicated GCP onboarding

The central provisioner runs Terraform using the service account attached to
the central console VM. In `/opt/nyayasetu/console/.env`, configure:

```env
NS_GCP_DEPLOYER_SERVICE_ACCOUNT=<central-vm-service-account-email>
NS_GCP_TERRAFORM_STATE_BUCKET=<private-versioned-gcs-bucket-in-the-central-project>
NS_GCP_GIT_REPO=https://github.com/Vamshi-SM/test-lisa.git
NS_GCP_GIT_REF=v5-india-001
```

The configured service-account email must match the identity attached to the
central VM, which must have the `cloud-platform` OAuth scope. The central
identity also needs object read/write access to the state bucket. Rebuild and
restart the console after changing its environment.
The provisioner image includes Terraform and persists a separate GCS backend
prefix for every firm record.

Before pressing **Start the instance**, the firm project owner must enable
billing and the Compute Engine and Secret Manager APIs, then grant the central
service account project-scoped permissions to manage Compute Engine resources,
create/attach a runtime service account, and create Secret Manager secrets and
their IAM bindings. A restricted custom role is preferred. The target project
must have a `default` VPC network and enough quota for the selected VM.

The form accepts only the project ID, region/zone, an approved E2 machine type,
disk size and certificate email. It does not accept a service-account key.
Runtime configuration is copied from the central host into per-firm Secret
Manager secrets; Terraform state contains resource metadata, not those secret
values. Each firm VM can read only its own runtime secrets. VM, disk, egress,
and Secret Manager charges are billed to the firm's project.

For dedicated deployments, the console currently supports firm/license/people
management and usage polling. Container upgrade, backup, suspend/resume and
automatic-upgrade actions remain available only for firms on the existing
India server.

## Everyday commands

Run these on the server as root.

```sh
docker exec ns-console-provisioner ns status
docker exec ns-console-provisioner ns backup medhaslaw manual
docker exec ns-console-provisioner ns restore medhaslaw s3://<bucket>/nyayasetu/medhaslaw/nightly/<file>.zip
docker exec ns-console-provisioner ns upgrade medhaslaw            # newest version, backup first
docker exec ns-console-provisioner ns rollback medhaslaw
```

## Releasing a new version

```sh
# from the Mac: copy the branch to the server
git -C lisa archive --format=tar v5-India | ssh root@app.in.councilgpt.com 'rm -rf /opt/nyayasetu/src.new && mkdir -p /opt/nyayasetu/src.new && tar -x -C /opt/nyayasetu/src.new'
ssh root@app.in.councilgpt.com 'cd /opt/nyayasetu && echo <commit> > src.new/.ns-version && rm -rf src.old && mv src src.old && mv src.new src && src/deploy/nyayasetu/ns build && src/deploy/nyayasetu/ns console-up'
```

After that, firms upgrade from the console: click Upgrade, or turn on Auto-upgrade and the console upgrades the firm at 02:00 IST.

## Backups

- **Nightly:** at 01:30 IST through `/etc/cron.d/nyayasetu`, to `s3://$BACKUP_S3_BUCKET/nyayasetu/<sub>/nightly/`. The 14 newest are kept.
- **Pre-upgrade:** one before every upgrade, under `.../pre-upgrade/`. The 5 newest are kept.
- **Console:** the console's own database goes to `nyayasetu/_console/`.

Each backup holds the PocketBase database and every uploaded file. Logs are in `/var/log/nyayasetu-backup.log`.

## Re-attaching Traefik

The live site's deploys can recreate its Traefik. `ns-attach.timer` re-attaches it every minute, so firm sites come back within a minute.

## Removing Nyaya Setu

1. Run the following on the server:

   ```sh
   docker exec ns-console-provisioner ns destroy-all
   systemctl disable --now ns-attach.timer
   rm /etc/cron.d/nyayasetu /etc/systemd/system/ns-attach.*
   rm -rf /opt/nyayasetu
   ```

2. Delete the `nyayasetu` and `*.nyayasetu` DNS records in Cloudflare.
3. Delete `s3://<bucket>/nyayasetu/` if the backups are no longer wanted.
