variable "project_id" {
  type        = string
  description = "The firm's existing GCP project."
}

variable "region" {
  type = string
}

variable "zone" {
  type = string
}

variable "firm_slug" {
  type = string
}

variable "firm_name" {
  type = string
}

variable "admin_name" {
  type = string
}

variable "admin_email" {
  type = string
}

variable "license" {
  type = object({
    seats       = number
    expires_on  = string
    budget_inr  = number
    inr_per_usd = number
    features = object({
      voice      = bool
      causelists = bool
    })
  })
}

variable "machine_type" {
  type        = string
  description = "Approved Compute Engine machine size."

  validation {
    condition     = contains(["e2-standard-4", "e2-standard-8", "e2-standard-16"], var.machine_type)
    error_message = "machine_type must be one of the approved E2 standard sizes."
  }
}

variable "boot_disk_gb" {
  type = number

  validation {
    condition     = var.boot_disk_gb >= 100 && var.boot_disk_gb <= 500 && floor(var.boot_disk_gb) == var.boot_disk_gb
    error_message = "boot_disk_gb must be a whole number between 100 and 500."
  }
}

variable "deployment_id" {
  type = string
}

variable "deployer_service_account" {
  type        = string
  description = "Central console service account granted access to this project."
}

variable "base_env_secret" {
  type = string
}

variable "gcp_key_secret" {
  type = string
}

variable "result_secret" {
  type = string
}

variable "git_repo" {
  type = string
}

variable "git_ref" {
  type = string
}

variable "letsencrypt_email" {
  type = string
}
