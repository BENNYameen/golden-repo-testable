terraform {
  required_version = ">= 1.6.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

resource "aws_security_group" "storefront_api" {
  name        = "${var.service_name}-sg"
  description = "Security group for the storefront Express API deployment"

  ingress {
    description = "SSH from anywhere — intentional IaC finding for checkov/tfsec"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_s3_bucket" "exports" {
  bucket = "${var.service_name}-exports"

  tags = {
    Service = var.service_name
  }
}
