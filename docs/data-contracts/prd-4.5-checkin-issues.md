# 📝 Data Contract: Check-In & Issue Reporting (PRD 4.5-4.6)

**Status:** Draft  
**Related Task:** [PRD 4.5-4.6 Integration](https://app.clickup.com/t/869cn0jdq)

## 1. Entities Involved

### 1.1 Check-In Token (`CheckInToken` Payload)
A short-lived payload passed between the member app and scanners to validate gym entry. (This is generally not stored persistently in the DB).

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `token` | `String` | Yes | JWT or encrypted string |
| `memberId` | `String` | Yes | ID of member checking in |
| `expiresAt`| `DateTime` | Yes | Timestamp of token expiration (e.g. +5 mins) |

### 1.2 Visit / Check-In (`CheckIn` Entity)
A recorded instance of a member visiting the facility.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | `String` | Yes | Unique identifier |
| `memberId` | `String` | Yes | Who visited |
| `method` | `Enum` | Yes | `QR_CODE`, `PIN`, `MANUAL` |
| `checkInAt` | `DateTime` | Yes | Entry timestamp |
| `checkOutAt`| `DateTime` | No | Exit timestamp (if tracked) |
| `verifiedBy`| `String` | No | Staff member ID (if manual check-in) |

### 1.3 Issue Ticket (`MaintenanceTicket` Entity)
A report submitted by a member or staff regarding broken equipment or facility issues.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | `String` | Yes | Unique identifier |
| `title` | `String` | Yes | Short summary |
| `description`| `String` | Yes | Details of the issue |
| `status` | `Enum` | Yes | See `TicketStatus` |
| `priority` | `Enum` | Yes | `LOW`, `MEDIUM`, `HIGH`, `URGENT` |
| `equipmentId`| `String` | No | Specific machine affected |
| `location` | `String` | No | E.g., "Men's locker room" |
| `reportedById`| `String` | No | Member or staff ID who reported. Recommended in application logic, nullable in the current schema |

---

## 2. Enums / Status Values

**`CheckInLifecycleStatus`** (For the token validation attempt)
- `PENDING`: Token generated, awaiting scan.
- `CHECKED_IN`: Scan successful, entry granted.
- `EXPIRED`: Token timeout reached.
- `DENIED`: Membership invalid or frozen.

**`TicketStatus`**
- `OPEN`: Newly reported.
- `IN_PROGRESS`: Maintenance is actively working on it.
- `RESOLVED`: Maintenance flagged as fixed.
- `CLOSED`: Verified and closed out.

---

## 3. Payload Shapes & Validation Constraints

### 3.1 Validate Check-In Token (`POST /api/check-in/scan`)

**Payload Shape:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI..."
}
```

**Constraints:**
- Must decode to a valid `memberId` and unexpired `expiresAt`.
- The `memberId` must link to an `ACTIVE` membership tier.
- If the token is valid, the server should automatically create a new `Visit` (CheckIn) record.

### 3.2 Report Issue (`POST /api/issues/report`)

**Payload Shape:**
```json
{
  "title": "Treadmill 4 Belt Slipping",
  "description": "The belt slips when running at > 10 km/h.",
  "location": "Cardio Zone",
  "priority": "HIGH"
}
```

**Constraints:**
- `reportedById` is assumed to be extracted securely from the JWT / Auth header.
- If `location` and `equipmentId` are both omitted, the server should reject it. At least one location context is required.

---

## 4. Mock Payload Examples

**Check-In Result Response (`200 OK`)**
```json
{
  "success": true,
  "status": "CHECKED_IN",
  "memberName": "Jane Doe",
  "membershipStatus": "ACTIVE",
  "visitId": "chk_88291"
}
```

**Issue Ticket Detail (`GET /api/issues/:id`)**
```json
{
  "ticketId": "tkt_102",
  "title": "Treadmill 4 Belt Slipping",
  "status": "IN_PROGRESS",
  "reportedBy": {
    "name": "Jane Doe",
    "role": "MEMBER"
  },
  "assignedTo": {
    "name": "Mike Staff",
    "role": "MAINTENANCE"
  },
  "createdAt": "2026-04-18T09:00:00Z"
}
```
