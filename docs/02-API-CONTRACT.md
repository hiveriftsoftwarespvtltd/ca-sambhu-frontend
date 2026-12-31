# 02 — API Contract (Verified Against Backend Source)

**Base URL (local development)**: `http://localhost:7006/shambhu_api`  
**Configurable via**: `VITE_API_BASE_URL` (e.g., `http://localhost:7006/shambhu_api` or `/shambhu_api` behind Nginx reverse proxy)

## Response Envelope

`TransformInterceptor` wraps every successful response in:

```json
{
  "success": true,
  "statusCode": 200,
  "data": "<controller return value>"
}
```

Note: `AuthController`, `ConsultationsController`, and `UploadController` also return `{ success, ... }`, resulting in double-wrapped responses (`res.data.data`). The frontend `src/api/responseAdapters.js` normalizes these cleanly.

`HttpExceptionFilter` returns errors as:

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error message or array of validation messages",
  "timestamp": "2026-..."
}
```

## Authentication

| Method | Endpoint | Auth | Request Body | Response (`data`) |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/auth/login` | Public | `{ email, password }` | `{ success, message, accessToken, user: { id, email, name, role } }` |
| `GET` | `/auth/me` | Bearer JWT | — | `{ success, user: { id, email, name, role } }` |

Missing endpoints (not implemented in backend):
- `POST /auth/register` — not available
- `POST /auth/refresh` — not available
- `GET /users` — not available

## Articles (`articles` / alias `manage-articles`)

| Method | Endpoint | Auth | Query / Body |
| :--- | :--- | :--- | :--- |
| `GET` | `/articles` | Public | `?category=&search=` (active only) |
| `GET` | `/articles/admin/all` | JWT | All articles |
| `GET` | `/articles/slug/:slug` | Public | Single active article |
| `GET` | `/articles/:id` | Public | Single article by ID |
| `POST` | `/articles` | JWT | `{ title, category, excerpt, content, slug?, date?, readTime?, author?, featuredImage?, toc?, isActive? }` |
| `PUT` | `/articles/:id` | JWT | Partial `CreateArticleDto` |
| `DELETE` | `/articles/:id` | JWT | — |
| `POST` | `/articles/seed` | Public | Seeds default articles |

## Insights (`insights` / alias `manage-insights`)

| Method | Endpoint | Auth | Query / Body |
| :--- | :--- | :--- | :--- |
| `GET` | `/insights` | Public | `?category=&search=` |
| `GET` | `/insights/admin/all` | JWT | All insights |
| `GET` | `/insights/slug/:slug` | Public | Single active insight |
| `GET` | `/insights/:id` | Public | Single insight by ID |
| `POST` | `/insights` | JWT | `{ title, category, summary, content, slug?, date?, excerpt?, source?, featuredImage?, isActive? }` |
| `PUT` | `/insights/:id` | JWT | Partial `CreateInsightDto` |
| `DELETE` | `/insights/:id` | JWT | — |

## Consultations (`consultations` / alias `consultation`)

| Method | Endpoint | Auth (Backend) | Request Body |
| :--- | :--- | :--- | :--- |
| `POST` | `/consultations` | Public | `{ name, email, phone, topic, date, time, message?, status? }` |
| `GET` | `/consultations/admin/all` | Public (should be Admin!) | — |
| `GET` | `/consultations/:id` | Public (should be Admin!) | — |
| `PATCH` | `/consultations/:id` | Public (should be Admin!) | Partial `CreateConsultationDto` |
| `DELETE` | `/consultations/:id` | Public (should be Admin!) | — |

## FAQs (`faqs` / alias `manage-faqs`)

| Method | Endpoint | Auth | Query / Body |
| :--- | :--- | :--- | :--- |
| `GET` | `/faqs` | Public | `?category=&search=` |
| `GET` | `/faqs/admin/all` | JWT | All FAQs |
| `GET` | `/faqs/:id` | Public | Single FAQ |
| `POST` | `/faqs` | JWT | `{ question, answer, category, order?, isActive? }` |
| `PUT` | `/faqs/:id` | JWT | Partial `CreateFaqDto` |
| `DELETE` | `/faqs/:id` | JWT | — |

## Downloads (`downloads` / alias `downloadable-resources`)

| Method | Endpoint | Auth | Query / Body |
| :--- | :--- | :--- | :--- |
| `GET` | `/downloads` | Public | `?category=&search=` |
| `GET` | `/downloads/admin/all` | JWT | All downloads |
| `GET` | `/downloads/:id` | Public | Single download |
| `POST` | `/downloads` | JWT | `{ title, format, size, category, link?, isActive? }` |
| `PUT` | `/downloads/:id` | JWT | Partial `CreateDownloadDto` |
| `DELETE` | `/downloads/:id` | JWT | — |

## Compliance Calendar (`compliance` / alias `compliance-calendar`)

| Method | Endpoint | Auth | Query / Body |
| :--- | :--- | :--- | :--- |
| `GET` | `/compliance` | Public | `?category=&search=` |
| `GET` | `/compliance/admin/all` | JWT | All compliance items |
| `GET` | `/compliance/:id` | Public | Single item |
| `POST` | `/compliance` | JWT | `{ title, date, category, description, status, isActive? }` |
| `PUT` | `/compliance/:id` | JWT | Partial `CreateComplianceDto` |
| `DELETE` | `/compliance/:id` | JWT | — |

## File Upload (`upload`)

| Method | Endpoint | Auth | Request |
| :--- | :--- | :--- | :--- |
| `POST` | `/upload` | Public (should be Admin!) | `multipart/form-data`, field `file` (max 10 MB) |
