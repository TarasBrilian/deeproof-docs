# Deeproof Backend API Documentation

This documentation details the API endpoints available in the Deeproof backend service.

## Base URL

By default, the backend runs on:
`http://localhost:3001`

## Authentication

Currently, endpoints are public or secured via internal checks. (Note: Add specific auth details if implemented later).

---

## Identity API

### Bind Identity
Associates a wallet address with a Deeproof identity.

- **URL:** `/identity/bind`
- **Method:** `POST`
- **Body:**
  ```json
  {
    "walletAddress": "0x...", // Required, 40-char hex string
    "identityCommitment": "string" // Optional
  }
  ```
- **Success Response:**
  - **Code:** 200 / 201

### Get Identity
Retrieves identity information for a specific wallet.

- **URL:** `/identity/:walletAddress`
- **Method:** `GET`
- **URL Params:**
  - `walletAddress`: Ethereum wallet address (0x...)
- **Success Response:**
  - **Code:** 200
  - **Content:** `{ ...identityData }`

---

## KYC API

### Submit KYC Proof
Submits ZK-KYC proof metadata and commitment.

- **URL:** `/kyc/submit`
- **Method:** `POST`
- **Body:**
  ```json
  {
    "walletAddress": "0x...", // Required
    "proofReference": "string", // Required
    "commitment": "string", // Required
    "provider": "string", // Optional (e.g., 'binance')
    "txHash": "0x...", // Optional
    "kycScore": 100, // Optional (0-100)
    "solidityParams": { // Optional, for on-chain verification
      "a": ["..."],
      "b": [["..."]],
      "c": ["..."],
      "input: ["..."]
    }
  }
  ```

### Get KYC Status
Checks the current KYC status of a wallet.

- **URL:** `/kyc/status/:walletAddress`
- **Method:** `GET`
- **Success Response:**
  - **Code:** 200
  - **Content:**
    ```json
    {
      "status": "PENDING" | "VERIFIED" | "REJECTED",
      "updatedAt": "..."
    }
    ```

### Check Verification (Boolean)
Simple check if a wallet is verified.

- **URL:** `/kyc/verified/:walletAddress`
- **Method:** `GET`
- **Success Response:**
  - **Code:** 200
  - **Content:** `{ "verified": true/false }`

### Update KYC Status (Internal)
Updates the status of a KYC record.

- **URL:** `/kyc/status/:walletAddress`
- **Method:** `PATCH`
- **Body:**
  ```json
  {
    "status": "PENDING" | "VERIFIED" | "REJECTED", // Required
    "txHash": "0x..." // Optional
  }
  ```

---

## Protocol API

### Check Wallet Protocol Status
External protocol hook query. Read-only, no PII.

- **URL:** `/protocol/check/:walletAddress`
- **Method:** `GET`
- **Success Response:**
  - **Code:** 200
