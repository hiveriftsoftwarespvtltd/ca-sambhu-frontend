# 01 — Project Analysis

## 1. Repository State

- **Backend (`e:\office project\ca_sambhu\backend`)**: Existing NestJS 10 + Mongoose 8 REST API.
  - Global prefix: `/shambhu_api`
  - Configured local port (`backend/.env`): `7006` (default fallback in `configuration.ts` is `5000`, `.env.example` shows `4005`).
  - Database: MongoDB (`dbName: "ca_sambhu_db"`, `autoIndex: false`).
  - Static uploads served at `/uploads`.
  - Global pipes/guards/interceptors: `ValidationPipe` (`whitelist`, `forbidNonWhitelisted`, `transform`), `HttpExceptionFilter`, `TransformInterceptor`, `JwtAuthGuard`, `RolesGuard`.
- **Frontend (`e:\office project\ca_sambhu\frontend`)**: Previously empty. Bootstrapped fresh with React 19 + Vite + JavaScript (JSX) + Tailwind CSS v4.

## 2. Critical Discrepancies Between Prompt/README and Actual Backend

The backend `README.md` is outdated. Actual implementation analysis shows:

| Area | Prompt / README Assumption | Actual Backend Code |
| :--- | :--- | :--- |
| API Base Prefix | `/api` | `/shambhu_api` |
| Auth Register | `POST /api/auth/register` | **Not implemented** |
| Auth Login | `POST /api/auth/login` | `POST /shambhu_api/auth/login` |
| Auth Profile | `GET /api/auth/profile` | `GET /shambhu_api/auth/me` |
| Users Module | `GET /api/users` | **No controller** (`UsersService` only) |
| Services Module | `GET/POST/PUT/DELETE /api/services` | **Not implemented** |
| Articles Module | `GET /api/articles/:slug` | `GET /shambhu_api/articles`, `GET /shambhu_api/articles/slug/:slug`, `GET /shambhu_api/articles/:id`, `GET /shambhu_api/articles/admin/all`, `POST`, `PUT /:id`, `DELETE /:id`, `POST /seed` |
| Enquiries / Consultations | `/api/enquiries` | `/shambhu_api/consultations` (alias `/consultation`) with `POST`, `GET /admin/all`, `GET /:id`, `PATCH /:id`, `DELETE /:id` |
| Extra Backend Modules | Not listed in prompt | `insights`, `faqs`, `downloads`, `compliance`, `upload` |

## 3. Source Content Documents Availability

The six requested DOCX master content files are **not present** in the workspace (`e:\office project\ca_sambhu`):

- `Startup_Advisory_Services_Master_Content.docx`
- `MSME_Funding_Advisory_Services_Master_Content.docx`
- `Virtual_CFO_Services_Master_Content.docx`
- `Financial_Advisory_Services_Master_Content.docx`
- `Taxation_Advisory_Services_Master_Content.docx`
- `Shambhu_Kumar_Co_Audit_Assurance_Services.docx`

Only one uploaded file exists in `backend/uploads/file-1785826590770-76355058.docx` (not one of the six named master documents).

**Resolution**: Structured service content modules are created under `src/content/services/` using factual, non-fabricated service descriptions organized by the six practice areas requested. They are clearly separated and structured so real DOCX-extracted content can replace them cleanly once provided.

## 4. Brand Identity & Logo Flag

- Firm name from prompt/backend: **Shambhu Kumar & Co., Chartered Accountants** (`shambhukumar.co.in`).
- Supplied reference logo downloaded locally to `src/assets/images/brand/logo.jpeg` (verified JPEG, 27,937 bytes) from `https://cashobhitjain.com/assets/logo-noPg_zQk.jpeg`.
- **FLAG FOR PRODUCTION RELEASE**: The downloaded reference logo belongs to the reference website (`cashobhitjain.com`). Replace `src/assets/images/brand/logo.jpeg` with the official **Shambhu Kumar & Co.** logo before production launch.
- No unverified phone numbers, street addresses, registration numbers, client counts, awards, or testimonials are invented. Contact details in `src/config/brand.config.js` use placeholders marked clearly for client replacement.

## 5. Backend Security Findings (Documented Only — Backend Not Modified)

1. `ConsultationsController` marks `GET /admin/all`, `GET /:id`, `PATCH /:id`, and `DELETE /:id` as `@Public()`.
2. `UploadController` (`POST /shambhu_api/upload`) and all `POST /*/seed` endpoints are marked `@Public()`.
3. `RolesGuard` is registered globally, but no route applies `@Roles("admin")`.
4. `AuthService` includes an in-memory fallback admin `_id: "admin_env_id_101"` that fails MongoDB ObjectId lookup in `JwtStrategy.validate`.
5. `TransformInterceptor` double-wraps responses from `AuthController`, `ConsultationsController`, and `UploadController`.
6. Hardcoded fallback secrets/SMTP credentials exist in backend source files and `.env.example`.
7. `ConsultationsService` interpolates user input directly into HTML email templates without escaping.
