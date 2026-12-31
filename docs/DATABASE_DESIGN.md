# Database Entity Relationship Design (MySQL + Prisma)

> **Engine:** MySQL 8.x  
> **ORM:** Prisma  
> **Naming:** PascalCase models, camelCase fields, mapped snake_case tables where appropriate, UUID/CUID primary keys, explicit foreign keys & composite indexes.

---

## 1. Entity Relationship Overview

```mermaid
erDiagram
    User ||--o{ UserRole : has
    Role ||--o{ UserRole : assigned
    Role ||--o{ RolePermission : grants
    Permission ||--o{ RolePermission : included
    User ||--o| Customer : profile
    User ||--o| Technician : profile
    User ||--o{ AuditLog : performs
    User ||--o{ Notification : receives

    Customer ||--o{ CustomerProperty : owns
    Customer ||--o{ Enquiry : submits
    Customer ||--o{ Quotation : receives
    Customer ||--o{ InspectionBooking : books
    Customer ||--o{ MaintenanceBooking : books
    Customer ||--o{ Installation : has
    Customer ||--o{ Warranty : holds
    Customer ||--o{ Payment : makes
    Customer ||--o{ SupportTicket : opens
    Customer ||--o{ CustomerReview : writes

    CustomerProperty ||--o{ InspectionBooking : at
    CustomerProperty ||--o{ MaintenanceBooking : at
    CustomerProperty ||--o{ Installation : site

    Brand ||--o{ Product : makes
    ProductCategory ||--o{ Product : classifies
    Product ||--o{ QuotationItem : quoted
    Product ||--o{ Warranty : covered
    SolarPackage ||--o{ SolarPackageItem : contains
    Product ||--o{ SolarPackageItem : included

    Enquiry ||--o{ Quotation : converts
    Enquiry ||--o| InspectionBooking : schedules
    Quotation ||--o{ QuotationItem : details
    Quotation ||--o| Installation : approves
    Quotation ||--o{ Payment : billed

    Technician ||--o{ TechnicianAssignment : assigned
    TechnicianAssignment ||--o| ServiceReport : produces
    InspectionBooking ||--o{ TechnicianAssignment : dispatches
    Installation ||--o{ TechnicianAssignment : dispatches
    MaintenanceBooking ||--o{ TechnicianAssignment : dispatches

    Project ||--o{ ProjectImage : displays
```

---

## 2. Core Table Groups (31 Required Entities)

### Identity, Access & Auditing
| Model | Key Fields & Constraints |
|---|---|
| `User` | `id`, `email` (unique), `phone`, `passwordHash`, `fullName`, `locale`, `mfaEnabled`, `mfaSecretEnc`, `isActive`, `lastLoginAt`, `createdAt`, `updatedAt` |
| `Role` | `id`, `code` (unique: `ADMIN`, `STAFF`, `TECHNICIAN`, `CUSTOMER`), `name`, `description` |
| `Permission` | `id`, `code` (unique, e.g. `quotations:write`, `audit:read`), `module`, `description` |
| `UserRole` | `userId`, `roleId` (composite PK) |
| `RolePermission` | `roleId`, `permissionId` (composite PK) |
| `AuditLog` | `id`, `actorUserId`, `action`, `entityType`, `entityId`, `metadataJson` (redacted), `ipAddress`, `createdAt` — indexed on `(entityType, entityId)` & `createdAt` |

### Customers & Properties
| Model | Key Fields & Constraints |
|---|---|
| `Customer` | `id`, `userId` (unique nullable for walk-in leads), `customerCode` (unique), `fullName`, `email`, `phone`, `whatsapp`, `preferredLanguage`, `notes` |
| `CustomerProperty` | `id`, `customerId`, `label`, `addressLine1`, `city`, `district`, `province`, `postalCode`, `latitude`, `longitude`, `propertyType` (`RESIDENTIAL`/`COMMERCIAL`/`INDUSTRIAL`), `roofType`, `roofAreaSqFt` |

### Catalog, Services & Packages
| Model | Key Fields & Constraints |
|---|---|
| `ServiceCategory` | `id`, `slug` (unique), `nameEn`, `nameTa`, `nameSi`, `isEnabled`, `sortOrder` |
| `ProductCategory` | `id`, `slug` (unique: `panels`, `inverters`, `batteries`, `accessories`), `nameEn`, `nameTa`, `nameSi`, `isEnabled` |
| `Brand` | `id`, `slug` (unique), `name`, `logoUrl`, `country`, `isActive` |
| `Product` | `id`, `categoryId`, `brandId`, `sku` (unique), `slug` (unique), `name`, `specJson`, `powerRatingW`, `warrantyYears`, `unitPriceLkr`, `stockStatus`, `isPublished`, `isFeatured` |
| `SolarPackage` | `id`, `slug` (unique), `name`, `systemType` (`ON_GRID`/`OFF_GRID`/`HYBRID`), `capacityKw`, `targetProperty`, `indicativePriceLkr`, `warrantySummary`, `isEnabled`, `isFeatured` |
| `SolarPackageItem` | `id`, `packageId`, `productId`, `quantity` |

### Sales, Quotations & Payments
| Model | Key Fields & Constraints |
|---|---|
| `Enquiry` | `id`, `referenceCode` (unique), `customerId`, `name`, `phone`, `whatsapp`, `email`, `propertyAddress`, `propertyType`, `monthlyKwh`, `monthlyBillLkr`, `preferredSystemType`, `billFileKey`, `message`, `source`, `status`, `createdAt` |
| `Quotation` | `id`, `referenceCode` (unique), `enquiryId`, `customerId`, `systemType`, `capacityKw`, `subtotalLkr`, `discountLkr`, `taxLkr`, `totalLkr`, `validityDate`, `warrantyTerms`, `paymentTerms`, `pdfFileKey`, `status` (`NEW`..`EXPIRED`), `createdByUserId`, `sentAt` |
| `QuotationItem` | `id`, `quotationId`, `productId` (nullable), `description`, `quantity`, `unitPriceLkr`, `lineTotalLkr`, `sortOrder` |
| `Payment` | `id`, `referenceCode` (unique), `customerId`, `quotationId`, `amountLkr`, `method` (`BANK_TRANSFER`/`CASH`/`GATEWAY`), `gatewayRef`, `status` (`PENDING`/`PAID`/`FAILED`/`REFUNDED`), `paidAt` — **no card details stored** |

### Operations, Bookings & Field Service
| Model | Key Fields & Constraints |
|---|---|
| `Technician` | `id`, `userId` (unique), `employeeCode` (unique), `specialization`, `serviceArea`, `isActive` |
| `InspectionBooking` | `id`, `referenceCode` (unique), `customerId`, `propertyId`, `enquiryId` (nullable), `scheduledStart`, `scheduledEnd`, `status` (`PENDING`/`CONFIRMED`/`RESCHEDULED`/`COMPLETED`/`CANCELLED`), `notes` — indexed on `(scheduledStart, scheduledEnd, status)` |
| `Installation` | `id`, `referenceCode` (unique), `customerId`, `propertyId`, `quotationId` (unique), `capacityKw`, `systemType`, `scheduledStart`, `scheduledEnd`, `status` (`SCHEDULED`/`IN_PROGRESS`/`COMMISSIONED`/`COMPLETED`/`CANCELLED`), `commissionedAt` |
| `MaintenanceBooking` | `id`, `referenceCode` (unique), `customerId`, `propertyId`, `serviceType` (`CLEANING`/`INSPECTION`/`INVERTER`/`BATTERY`/`PREVENTIVE`/`REPAIR`/`AMC`), `installedSystemInfo`, `reportedIssue`, `imageKeysJson`, `scheduledStart`, `scheduledEnd`, `status` |
| `TechnicianAssignment` | `id`, `technicianId`, `inspectionBookingId` (nullable), `installationId` (nullable), `maintenanceBookingId` (nullable), `slotStart`, `slotEnd`, `status`, `notes` — **checked in DB `$transaction` to prevent overlapping confirmed assignments** |
| `ServiceReport` | `id`, `assignmentId` (unique), `checklistJson`, `findings`, `workPerformed`, `beforeImagesJson`, `afterImagesJson`, `customerSignName`, `acknowledgedAt`, `reportPdfKey`, `completedAt` |
| `Warranty` | `id`, `customerId`, `installationId`, `productId` (nullable), `warrantyType` (`PANEL_PERFORMANCE`/`PANEL_PRODUCT`/`INVERTER`/`BATTERY`/`WORKMANSHIP`), `serialNumber`, `startDate`, `endDate`, `termsUrl`, `status` |

### Content, Reviews, Support & Settings
| Model | Key Fields & Constraints |
|---|---|
| `Project` | `id`, `slug` (unique), `title`, `location`, `propertyType`, `systemType`, `capacityKw`, `completedDate`, `summary`, `isPublished`, `isFeatured` |
| `ProjectImage` | `id`, `projectId`, `imageUrl`, `altText`, `sortOrder` |
| `CustomerReview` | `id`, `customerId` (nullable), `projectId` (nullable), `displayName`, `location`, `rating` (1-5), `comment`, `isVerified`, `isPublished` |
| `Notification` | `id`, `userId`, `channel` (`IN_APP`/`EMAIL`/`SMS`), `title`, `body`, `readAt`, `sentAt`, `status` |
| `SupportTicket` | `id`, `referenceCode` (unique), `customerId`, `subject`, `message`, `priority`, `status` (`OPEN`/`IN_PROGRESS`/`RESOLVED`/`CLOSED`), `assignedUserId` |
| `BlogPost` | `id`, `slug` (unique), `locale`, `title`, `excerpt`, `contentMd`, `coverImageUrl`, `authorName`, `seoTitle`, `seoDesc`, `isPublished`, `publishedAt` |
| `FAQ` | `id`, `locale`, `category`, `question`, `answer`, `sortOrder`, `isPublished`, `includeInAiContext` |
| `CalculatorSettings` | `id`, `key` (unique), `tariffSlabsJson`, `avgSunHoursPerDay`, `performanceRatio`, `shadingLossPct`, `selfConsumptionPct`, `exportRateLkrPerKwh`, `costPerKwOnGridLkr`, `costPerKwHybridLkr`, `costPerKwOffGridLkr`, `batteryCostPerKwhLkr`, `updatedByUserId` |
| `CompanySettings` | `id`, `key` (unique), `companyName`, `tagline`, `logoUrl`, `primaryColor`, `accentColor`, `phone`, `whatsapp`, `email`, `address`, `businessHours`, `freeQuoteEnabled`, `socialLinksJson`, `seoDefaultsJson` |

---

## 3. Indexing & Booking Conflict Prevention

- Unique indexes on all `referenceCode`, `slug`, `sku`, and `email` columns.
- Composite index `@@index([technicianId, slotStart, slotEnd, status])` on `TechnicianAssignment`.
- **Conflict Prevention:** Confirming or rescheduling a booking runs inside `prisma.$transaction`, querying any overlapping `CONFIRMED`/`SCHEDULED` record where `existingStart < newEnd AND existingEnd > newStart` for the same technician before writing.

---

## 4. Backup & Recovery Procedure

- **Automated Daily Backups:** `mysqldump --single-transaction --routines --triggers` encrypted and uploaded to S3-compatible backup bucket with 30-day retention (weekly archive for 12 months).
- **Restore Verification:** Monthly restore test into an isolated staging database verifying row counts, migration state, and foreign key integrity.
- **Prisma Migrations:** Never use `db push` in production; deploy schema changes strictly via `npx prisma migrate deploy`.
