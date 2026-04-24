# 📝 Data Contract: Classes & Bookings (PRD 4.3)

**Status:** Draft  
**Related Task:** [PRD 4.3 Integration](https://app.clickup.com/t/869cn0ja3)

## 1. Entities Involved

### 1.1 Class Schedule (`ClassSchedule`)
Defines an available class slot that members can book.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | `String` | Yes | Unique identifier (CUID/UUID) |
| `name` | `String` | Yes | Name of the class (e.g., "HIIT Training") |
| `description` | `String` | No | Details about the class |
| `trainerId` | `String` | Yes | ID of the assigned trainer |
| `dayOfWeek` | `Enum` | Yes | Enum: `MONDAY`, `TUESDAY`, etc. |
| `startTime` | `String` | Yes | Format: `HH:mm` (24-hour) |
| `endTime` | `String` | Yes | Format: `HH:mm` (24-hour) |
| `capacity` | `Int` | Yes | Maximum number of attendees |
| `location` | `String` | No | Studio or room name |
| `isActive` | `Boolean` | Yes | Default: `true` |

### 1.2 Booking (`Booking`)
Represents a member's reservation for a class or session.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | `String` | Yes | Unique identifier (CUID/UUID) |
| `memberId` | `String` | Yes | ID of the member booking the class |
| `classId` | `String` | Yes | ID of the class schedule |
| `bookingDate` | `DateTime` | Yes | Exact date of the booking |
| `status` | `Enum` | Yes | See `BookingStatus` enum |
| `notes` | `String` | No | Special requests or constraints |

### 1.3 Waitlist (`WaitlistEntry`)
If a class is full, members can join the waitlist.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | `String` | Yes | Unique identifier |
| `memberId` | `String` | Yes | ID of the member |
| `classId` | `String` | Yes | ID of the full class |
| `dateTarget`| `DateTime` | Yes | Date the waitlist applies to |
| `joinedAt` | `DateTime` | Yes | Timestamp for priority queuing |
| `status` | `Enum` | Yes | See `WaitlistStatus` enum |

---

## 2. Enums / Status Values

**`BookingStatus`**
- `CONFIRMED`: Member holds a spot.
- `CANCELLED`: Member relinquished their spot.
- `COMPLETED`: Member attended the class.
- `NO_SHOW`: Member missed the class without cancelling.

**`WaitlistStatus`**
- `PENDING`: Waiting for a confirmed spot to open.
- `PROMOTED`: Spot opened and member was assigned it.
- `EXPIRED`: Class started before a spot opened.

---

## 3. Payload Shapes & Validation Constraints

### 3.1 Create Booking (`POST /api/bookings`)

**Payload Shape:**
```json
{
  "memberId": "cuid_member_123",
  "classId": "cuid_class_456",
  "bookingDate": "2026-04-20T10:00:00Z",
  "notes": "Bringing my own yoga mat"
}
```

**Constraints:**
- `memberId` and `classId` must be valid, existing references.
- `bookingDate` must be a future date and align with the `ClassSchedule.dayOfWeek`.
- If active bookings count >= `capacity`, the booking should be rejected (prompt UI to use Waitlist).

### 3.2 Update Booking Status (`PATCH /api/bookings/:id/status`)

**Payload Shape:**
```json
{
  "status": "CANCELLED"
}
```

**Constraints:**
- Cannot cancel a booking if `status` is already `COMPLETED` or `NO_SHOW`.
- If status transitions from `CONFIRMED` to `CANCELLED`, the system should automatically check the `Waitlist` for promotion.

---

## 4. Mock Payload Examples

**Successful GET Class Roster (`GET /api/classes/:id/roster?date=2026-04-20`)**
```json
{
  "classId": "cls_001",
  "date": "2026-04-20",
  "capacity": 20,
  "bookedCount": 2,
  "attendees": [
    {
      "bookingId": "bk_889",
      "memberId": "mem_111",
      "name": "Jane Doe",
      "status": "CONFIRMED"
    },
    {
      "bookingId": "bk_890",
      "memberId": "mem_222",
      "name": "John Smith",
      "status": "CONFIRMED"
    }
  ]
}
```
