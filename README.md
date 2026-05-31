# Oops!... I Leaked Again 🎤

> *"I leaked your secrets, got lost in the git log,  
> oh baby baby..."*

Demo repo para el laboratorio de **Secret Scanning** en DevSecOps.  
Contiene credenciales hardcodeadas **a propósito** — el objetivo es detectarlas.

---

## ⚠️ Spoiler: lo que filtramos

| Secreto | Archivo | Estado |
|---|---|---|
| AWS Access Key (`AKIA...`) | `src/config/aws.js` | 🔴 hardcodeada |
| AWS Secret Access Key | `src/config/aws.js` | 🔴 hardcodeada |
| JWT Secret | via `process.env` | 🟡 en `.env` |
| DB credentials | via `process.env` | 🟡 en `.env` |

---

## Stack

- Node.js + Express
- PostgreSQL
- AWS S3 (almacenamiento de imágenes)

## Setup

```bash
npm install
cp .env.example .env
npm start
```

---

> **Este repo es un honeypot educativo.**  
> No usar en producción. No rotar las keys. No llamar a Britney.
