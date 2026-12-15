
variable "project_id" {
  type        = string
  description = "GCP project ID"
}

variable "worker_service_account_email" {
  type        = string
  description = "Attached Type 3 worker identity granted access only to this firm's base.env secret"
}

variable "region" {
  type    = string
  default = "asia-south1"
}

variable "zone" {
  type    = string
  default = "asia-south1-a"
}

variable "firm_slug" {
  type        = string
  description = "Unique lowercase firm slug, e.g. demo-firm"

  validation {
    condition     = can(regex("^[a-z][a-z0-9-]{1,30}[a-z0-9]$", var.firm_slug)) && !strcontains(var.firm_slug, "--")
    error_message = "firm_slug must be 3-32 lowercase letters/digits/dashes, start with a letter, end with a letter/digit, and not contain double dashes."
  }
}

variable "firm_name" {
  type    = string
  default = "Demo Firm"
}

variable "admin_email" {
  type        = string
  description = "Initial firm administrator email"
}

variable "admin_name" {
  type    = string
  default = "Firm Admin"
}

variable "machine_type" {
  type    = string
  default = "e2-standard-8"
}

variable "boot_disk_gb" {
  type    = number
  default = 100
}

variable "git_repo" {
  type    = string
  default = "https://github.com/Vamshi-SM/test-lisa.git"
}

variable "git_ref" {
  type        = string
  default     = "dev"
  description = "Branch or tag the firm VM clones at boot. Set a release tag for production; dev is the default so a test VM never points at a missing ref."

  validation {
    condition     = can(regex("^[A-Za-z0-9][A-Za-z0-9._/-]{0,99}$", var.git_ref)) && !strcontains(var.git_ref, "..")
    error_message = "git_ref must be a branch or tag name without spaces or '..'."
  }
}

variable "letsencrypt_email" {
  type        = string
  description = "Email for Let's Encrypt certificate registration"
}

variable "ssh_iap_only" {
  type        = bool
  default     = true
  description = "Allow SSH only through Google IAP TCP forwarding"
}

variable "create_firm_vm" {
  type        = bool
  default     = false
  description = "Worker-controlled second phase; only true after required Secret Manager versions are verified"
}

variable "license_seats" {
  type    = number
  default = 5
}

variable "license_expires_on" {
  type        = string
  default     = ""
  description = "License end date YYYY-MM-DD, or empty for no expiry"
}

variable "monthly_ai_budget_inr" {
  type    = number
  default = 0
}
