# 📝 Data Contract: Workouts & Training (PRD 4.4)

**Status:** Draft  
**Related Task:** [PRD 4.4 Integration](https://app.clickup.com/t/869cn0jc1)

## 1. Entities Involved

### 1.1 Workout Plan (`WorkoutPlan`)
A structured, multi-week training program assigned to a member.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | `String` | Yes | Unique identifier |
| `memberId` | `String` | Yes | Member receiving the plan |
| `trainerId`| `String` | Yes | Trainer creating the plan |
| `title` | `String` | Yes | E.g., "Hypertrophy Phase 1" |
| `description`| `String` | No | Overarching plan goals |
| `startDate`| `DateTime` | Yes | First day of the plan |
| `endDate` | `DateTime` | Yes | Expected completion date |
| `status` | `Enum` | Yes | See `PlanStatus` enum |

### 1.2 Personal Training Session (`PersonalTrainingSession`)
A 1-on-1 booked slot between a trainer and member.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | `String` | Yes | Unique identifier |
| `trainerId` | `String` | Yes | Trainer leading the session |
| `memberId` | `String` | Yes | Derived via `Booking` relation |
| `date` | `DateTime` | Yes | Date of the session |
| `startTime`| `String` | Yes | `HH:mm` format |
| `endTime` | `String` | Yes | `HH:mm` format |
| `location` | `String` | No | Gym floor or private studio |
| `notes` | `String` | No | Private trainer notes |

The current Prisma schema does not store a first-class session status on `PersonalTrainingSession`.
Session status should be derived from the related `Booking.status` and the session date/time until a dedicated field is added.

### 1.3 Session Log (`SessionLog`)
Detailed tracking of exercises, sets, and reps within a session or workout.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | `String` | Yes | Unique identifier |
| `memberId` | `String` | Yes | Member tracking the workout |
| `planId` | `String` | No | If tied to a Workout Plan |
| `sessionId`| `String` | No | If tied to a specific PT session |
| `date` | `DateTime` | Yes | When the workout occurred |
| `exercises`| `Json` | Yes | Array of tracking data (sets, weight) |
| `durationMin`| `Int` | No | How long the workout took |
| `status` | `Enum` | Yes | See `LogStatus` enum |

---

## 2. Enums / Status Values

**`PlanStatus`**
- `ACTIVE`: Member is currently doing this plan.
- `PAUSED`: Plan temporarily halted.
- `COMPLETED`: Finished explicitly by member or trainer.
- `DRAFT`: Trainer is still building it.

**`SessionStatus`** (Derived, not currently stored on `PersonalTrainingSession`)
- `SCHEDULED`
- `COMPLETED`
- `CANCELLED`
- `NO_SHOW`

**`LogStatus`**
- `IN_PROGRESS`: The workout is actively being tracked.
- `SAVED`: Workout finished and stored.

---

## 3. Payload Shapes & Validation Constraints

### 3.1 Assign Workout Plan (`POST /api/workouts/plans`)

**Payload Shape:**
```json
{
  "memberId": "cuid_member_123",
  "trainerId": "cuid_trainer_456",
  "title": "Hypertrophy Phase 1",
  "startDate": "2026-05-01T00:00:00Z",
  "endDate": "2026-06-01T00:00:00Z",
  "status": "DRAFT"
}
```

**Constraints:**
- `endDate` must be strictly after `startDate`.
- Only a Trainer can assign a plan.

### 3.2 Interpret Personal Training Session Status (Derived)

The application should derive a PT session lifecycle from the related booking and scheduled time window.

**Derived Rules:**
- `SCHEDULED` when the related booking is `CONFIRMED`
- `COMPLETED` when the related booking is `COMPLETED`
- `CANCELLED` when the related booking is `CANCELLED`
- `NO_SHOW` when the related booking is `NO_SHOW`

### 3.3 Track Workout Log (`POST /api/workouts/logs`)

**Payload Shape:**
```json
{
  "memberId": "cuid_member_123",
  "date": "2026-05-01T14:30:00Z",
  "durationMin": 45,
  "status": "SAVED",
  "exercises": [
    {
      "name": "Barbell Squat",
      "sets": 3,
      "reps": [10, 10, 8],
      "weightKg": [60, 60, 65]
    }
  ]
}
```

**Constraints:**
- The `exercises` array must be a valid JSON array of objects.
- `durationMin` should be greater than 0.

---

## 4. Mock Payload Examples

**Get Member Active Plan (`GET /api/members/:id/active-plan`)**
```json
{
  "planId": "plan_789",
  "title": "Hypertrophy Phase 1",
  "status": "ACTIVE",
  "progressPercent": 25,
  "nextWorkoutDue": "2026-04-22"
}
```
