# Dedicated GCP firm deployment

This stack creates one Compute Engine VM, a dedicated runtime service account,
public-web and IAP-only SSH firewall rules, and Secret Manager resources in an
existing firm-owned project. The VM downloads its runtime configuration from
Secret Manager; secret values are not Terraform variables or Terraform state.

The central provisioner runs Terraform using its attached Google service
account. Configure `NS_GCP_DEPLOYER_SERVICE_ACCOUNT` to that identity and
`NS_GCP_TERRAFORM_STATE_BUCKET` to a private, versioned GCS bucket in the
central project. The provisioner identity needs object read/write access to the
state bucket.

Before onboarding a firm, its project owner must enable the Compute Engine and
Secret Manager APIs, enable billing, and grant the configured central service
account permissions in that project to create Compute Engine resources,
service accounts and Secret Manager secrets/IAM bindings, and to add/read
Secret Manager versions. Use a project-scoped custom role with only the needed
permissions where practical. The user must have permission to attach the
runtime service account to the VM.

The firm project is billed for the VM, disk, network egress, and Secret
Manager. SSH is only open to Google IAP. Web ports 80 and 443 are public.

Terraform state is stored per deployment in the configured GCS bucket. Protect
that bucket, enable object versioning, and restrict state access to the
provisioner identity and operators. The firm's API configuration and runtime
GCP key are copied from the central host's `/opt/nyayasetu/base.env` and
`/opt/nyayasetu/secrets/gcp.json` into that firm's Secret Manager project.
They are read by that firm's VM identity only.
