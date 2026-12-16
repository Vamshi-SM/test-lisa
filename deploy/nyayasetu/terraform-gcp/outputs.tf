output "instance_name" {
  value = google_compute_instance.firm.name
}

output "external_ip" {
  value = google_compute_instance.firm.network_interface[0].access_config[0].nat_ip
}

output "firm_url" {
  value = "https://${var.firm_slug}.${replace(google_compute_instance.firm.network_interface[0].access_config[0].nat_ip, ".", "-")}.sslip.io"
}
