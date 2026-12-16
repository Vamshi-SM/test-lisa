provider "google" {
  project = var.project_id
  region  = var.region
  zone    = var.zone
}

locals {
  instance_tag = "ns-${var.firm_slug}"
  startup_script = templatefile("${path.module}/startup.sh.tftpl", {
    deployment_json = jsonencode({
      project_id        = var.project_id
      firm_slug         = var.firm_slug
      firm_name         = var.firm_name
      admin_name        = var.admin_name
      admin_email       = var.admin_email
      license           = var.license
      git_repo          = var.git_repo
      git_ref           = var.git_ref
      letsencrypt_email = var.letsencrypt_email
      base_env_secret   = var.base_env_secret
      gcp_key_secret    = var.gcp_key_secret
      result_secret     = var.result_secret
    })
  })
}

resource "google_secret_manager_secret" "base_env" {
  project   = var.project_id
  secret_id = var.base_env_secret

  replication {
    auto {}
  }
}

resource "google_secret_manager_secret" "gcp_key" {
  project   = var.project_id
  secret_id = var.gcp_key_secret

  replication {
    auto {}
  }
}

resource "google_secret_manager_secret" "result" {
  project   = var.project_id
  secret_id = var.result_secret

  replication {
    auto {}
  }
}

resource "google_service_account" "firm" {
  project      = var.project_id
  account_id   = "ns-${substr(var.deployment_id, 0, 12)}"
  display_name = "Nyaya Setu ${var.firm_slug} runtime"
}

resource "google_secret_manager_secret_iam_member" "base_env_reader" {
  project   = var.project_id
  secret_id = google_secret_manager_secret.base_env.secret_id
  role      = "roles/secretmanager.secretAccessor"
  member    = "serviceAccount:${google_service_account.firm.email}"
}

resource "google_secret_manager_secret_iam_member" "gcp_key_reader" {
  project   = var.project_id
  secret_id = google_secret_manager_secret.gcp_key.secret_id
  role      = "roles/secretmanager.secretAccessor"
  member    = "serviceAccount:${google_service_account.firm.email}"
}

resource "google_secret_manager_secret_iam_member" "result_writer" {
  project   = var.project_id
  secret_id = google_secret_manager_secret.result.secret_id
  role      = "roles/secretmanager.secretVersionAdder"
  member    = "serviceAccount:${google_service_account.firm.email}"
}

resource "google_secret_manager_secret_iam_member" "result_reader" {
  project   = var.project_id
  secret_id = google_secret_manager_secret.result.secret_id
  role      = "roles/secretmanager.secretAccessor"
  member    = "serviceAccount:${var.deployer_service_account}"
}

resource "google_compute_firewall" "firm_web" {
  name    = "${var.firm_slug}-web"
  project = var.project_id
  network = "default"

  allow {
    protocol = "tcp"
    ports    = ["80", "443"]
  }

  source_ranges = ["0.0.0.0/0"]
  target_tags   = [local.instance_tag]
}

resource "google_compute_firewall" "firm_ssh_iap" {
  name    = "${var.firm_slug}-ssh-iap"
  project = var.project_id
  network = "default"

  allow {
    protocol = "tcp"
    ports    = ["22"]
  }

  source_ranges = ["35.235.240.0/20"]
  target_tags   = [local.instance_tag]
}

resource "google_compute_instance" "firm" {
  name         = "ns-${var.firm_slug}"
  project      = var.project_id
  zone         = var.zone
  machine_type = var.machine_type
  tags         = [local.instance_tag]

  boot_disk {
    initialize_params {
      image = "ubuntu-os-cloud/ubuntu-2204-lts"
      size  = var.boot_disk_gb
      type  = "pd-balanced"
    }
  }

  network_interface {
    network = "default"
    access_config {}
  }

  metadata_startup_script = local.startup_script

  service_account {
    email  = google_service_account.firm.email
    scopes = ["https://www.googleapis.com/auth/cloud-platform"]
  }

  labels = {
    application = "nyayasetu"
    firm        = replace(var.firm_slug, "-", "_")
    deployment  = "dedicated"
  }

  depends_on = [
    google_compute_firewall.firm_web,
    google_compute_firewall.firm_ssh_iap,
    google_secret_manager_secret_iam_member.base_env_reader,
    google_secret_manager_secret_iam_member.gcp_key_reader,
    google_secret_manager_secret_iam_member.result_writer,
  ]
}
