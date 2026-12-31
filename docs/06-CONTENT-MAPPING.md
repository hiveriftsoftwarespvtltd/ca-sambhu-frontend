# 06 — Content Mapping

## Status of Master DOCX Files

The six requested DOCX files were **not found** in `e:\office project\ca_sambhu`:

| Requested Source Document | Mapped Frontend Slug | Current Status |
| :--- | :--- | :--- |
| `Shambhu_Kumar_Co_Audit_Assurance_Services.docx` | `audit-assurance` | Structured content module in `src/content/services/servicesData.js` — replace when DOCX supplied |
| `Taxation_Advisory_Services_Master_Content.docx` | `taxation-advisory` | Structured content module in `src/content/services/servicesData.js` — replace when DOCX supplied |
| `Financial_Advisory_Services_Master_Content.docx` | `financial-advisory` | Structured content module in `src/content/services/servicesData.js` — replace when DOCX supplied |
| `Virtual_CFO_Services_Master_Content.docx` | `virtual-cfo` | Structured content module in `src/content/services/servicesData.js` — replace when DOCX supplied |
| `MSME_Funding_Advisory_Services_Master_Content.docx` | `msme-funding-advisory` | Structured content module in `src/content/services/servicesData.js` — replace when DOCX supplied |
| `Startup_Advisory_Services_Master_Content.docx` | `startup-advisory` | Structured content module in `src/content/services/servicesData.js` — replace when DOCX supplied |

## Backend Schema Alignment

The existing backend has no `services` collection or `/services` endpoints. To support full CMS editing of services in the future, add a `ServicesModule` with schema fields matching `title`, `slug`, `category`, `subtitle`, `overview`, `valueProposition`, `offerings`, `benefits`, `industries`, `process`, `faqs`, `isActive`, and `order`.
