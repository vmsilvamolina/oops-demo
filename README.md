# Oops!... I Leaked Again 🎤

> *"I leaked your secrets, got lost in the git log,  
> oh baby baby..."*

Demo repo para el laboratorio de **DevSecOps**: secret scanning, SAST, SCA, IaC y contenedores.  
Contiene credenciales, vulnerabilidades y misconfiguraciones **a propósito** — el objetivo es detectarlas.

---

## ⚠️ Spoiler: lo que filtramos

| Secreto | Archivo | Estado |
|---|---|---|
| AWS Access Key (`AKIA...`) | `src/config/aws.js` | 🔴 hardcodeada |
| AWS Secret Access Key | `src/config/aws.js` | 🔴 hardcodeada |
| JWT Secret | via `process.env` | 🟡 en `.env` |
| DB credentials | via `process.env` | 🟡 en `.env` |

## ⚠️ Spoiler 2: lo que rompimos

| Problema | Archivo | Lo detecta |
|---|---|---|
| SQL injection | `src/db.js` | Semgrep |
| Path traversal | `src/routes/products.js` | Semgrep |
| Command injection | `src/routes/orders.js` | Semgrep |
| JWT sin verificar firma | `src/middleware/auth.js` | Semgrep (regla propia en `.semgrep/`) |
| Dependencias con CVEs | `package-lock.json` | Trivy |
| Imagen EOL, root, sin healthcheck | `Dockerfile` | Checkov · Trivy |
| Bucket S3 público, SG abiertos, RDS pública sin cifrar | `terraform/` | Checkov · Trivy |

Runbooks: [`demo/README.md`](demo/README.md) (secretos) · [`demo/README-scanners.md`](demo/README-scanners.md) (SAST/SCA/IaC/imagen).

---

## Stack

- Node.js + Express
- PostgreSQL
- AWS S3 (almacenamiento de imágenes)
- Docker + Terraform (AWS)

## Setup

```bash
npm install
cp .env.example .env
npm start
```

---

> **Este repo es un honeypot educativo.**  
> No usar en producción. No rotar las keys. No llamar a Britney.
