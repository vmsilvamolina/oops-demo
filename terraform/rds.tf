resource "aws_db_instance" "store" {
  identifier        = "store-${var.env}"
  engine            = "postgres"
  engine_version    = "16"
  instance_class    = "db.t3.micro"
  allocated_storage = 20

  db_name  = "store"
  username = "store_admin"
  password = var.db_password

  publicly_accessible     = true
  storage_encrypted       = false
  backup_retention_period = 0
  deletion_protection     = false
  skip_final_snapshot     = true

  vpc_security_group_ids = [aws_security_group.api.id]
}
