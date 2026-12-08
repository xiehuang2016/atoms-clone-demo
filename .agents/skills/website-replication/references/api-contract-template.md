# API Contract Template

## Protocol

```text
Base URL:
Content type:
Success envelope:
Failure envelope:
Timestamp unit:
Authentication:
Idempotency:
```

## Domain Models

| Model | Field | Type | Required | Description |
| ----- | ----- | ---- | -------- | ----------- |

## Endpoints

### `METHOD /path`

```text
Purpose:
Auth:
Parameters:
Request schema:
Success status and schema:
Failure statuses and codes:
Mock behavior:
Real behavior:
Persistence side effects:
```

## Error Codes

| Code | Example HTTP | Meaning | Client action |
| ---- | -----------: | ------- | ------------- |

## Persistence

| Entity | Storage | Version | Initialize | Read | Write | Delete/reset |
| ------ | ------- | ------- | ---------- | ---- | ----- | ------------ |

## Mock / Real

| Mode | Transport | Data source | Required config | Failure behavior |
| ---- | --------- | ----------- | --------------- | ---------------- |

## OpenAPI Checklist

- [ ] Every public path/method documented.
- [ ] Request and response schemas match runtime validation.
- [ ] Success and failure examples present.
- [ ] Transport status and business code distinction documented.
- [ ] Mock handlers use the same path and contract.
- [ ] Root and published contract copies stay synchronized when both exist.
