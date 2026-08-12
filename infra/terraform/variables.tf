variable "aws_region" {
  description = "AWS region for the storefront API infrastructure"
  type        = string
  default     = "us-east-1"
}

variable "service_name" {
  description = "Service name prefix for tagged resources"
  type        = string
  default     = "storefront-api"
}
