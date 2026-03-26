// ============================================================================
// Project Vigor — Database Seed
// Gym / Fitness Center Management Platform
// Run: npx ts-node --project tsconfig.json prisma/seed.ts
// ============================================================================

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { PrismaClient } = require("@prisma/client");
// Type helper — populated by `prisma generate`
type EquipmentRow = { id: string; name: string };

const prisma = new PrismaClient();

// Hardcoded bcrypt hash for "Password123!" — replace with real hashing in
// production (e.g. import bcrypt and call bcrypt.hashSync)
const DEFAULT_PASSWORD_HASH =
  "$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi"; // password: "password"

async function main() {
  console.log("🌱 Seeding database...");

  // ==========================================================================
  // 1. CLEANUP (order matters — children before parents)
  // ==========================================================================
  await prisma.auditLog.deleteMany();
  await prisma.automationRule.deleteMany();
  await prisma.notificationTemplate.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.report.deleteMany();
  await prisma.dashboardMetric.deleteMany();
  await prisma.documentAccess.deleteMany();
  await prisma.document.deleteMany();
  await prisma.staffShift.deleteMany();
  await prisma.operationalTask.deleteMany();
  await prisma.inventoryItem.deleteMany();
  await prisma.equipmentMaintenanceSchedule.deleteMany();
  await prisma.maintenanceLog.deleteMany();
  await prisma.maintenanceTicket.deleteMany();
  await prisma.equipment.deleteMany();
  await prisma.guestPass.deleteMany();
  await prisma.trainerSchedule.deleteMany();
  await prisma.checkIn.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.personalTrainingSession.deleteMany();
  await prisma.classSchedule.deleteMany();
  await prisma.progressLog.deleteMany();
  await prisma.assessment.deleteMany();
  await prisma.membership.deleteMany();
  await prisma.membershipPlan.deleteMany();
  await prisma.member.deleteMany();
  await prisma.trainer.deleteMany();
  await prisma.user.deleteMany();

  console.log("✅ Cleanup done");

  // ==========================================================================
  // 2. MEMBERSHIP PLANS
  // ==========================================================================
  const plans = await Promise.all([
    prisma.membershipPlan.create({
      data: {
        name: "Basic Monthly",
        description: "Access to gym floor and cardio equipment during off-peak hours.",
        durationDays: 30,
        price: 800,
        currency: "ETB",
        features: ["Gym Floor Access", "Cardio Area", "Locker Room"],
        isActive: true,
      },
    }),
    prisma.membershipPlan.create({
      data: {
        name: "Standard Monthly",
        description: "Full gym access including group classes and pool.",
        durationDays: 30,
        price: 1500,
        currency: "ETB",
        features: ["Full Gym Access", "Group Classes (2/week)", "Pool", "Locker Room"],
        isActive: true,
      },
    }),
    prisma.membershipPlan.create({
      data: {
        name: "Premium Monthly",
        description: "Unlimited access plus one personal training session per month.",
        durationDays: 30,
        price: 2500,
        currency: "ETB",
        features: [
          "Unlimited Gym Access",
          "Unlimited Group Classes",
          "Pool & Sauna",
          "1 PT Session/Month",
          "Nutritionist Consultation",
        ],
        isActive: true,
      },
    }),
    prisma.membershipPlan.create({
      data: {
        name: "Annual Standard",
        description: "12-month standard membership at a discounted rate.",
        durationDays: 365,
        price: 15000,
        currency: "ETB",
        features: ["Full Gym Access", "Group Classes (2/week)", "Pool", "Locker Room"],
        isActive: true,
      },
    }),
  ]);

  const [basicPlan, standardPlan, premiumPlan, annualPlan] = plans;
  console.log(`✅ Created ${plans.length} membership plans`);

  // ==========================================================================
  // 3. USERS (CEO, Managers, Trainers, Front Desk, Maintenance, Members)
  // ==========================================================================

  // CEO
  const ceoUser = await prisma.user.create({
    data: {
      email: "ceo@vigorfit.et",
      passwordHash: DEFAULT_PASSWORD_HASH,
      firstName: "Abebe",
      lastName: "Girma",
      phone: "+251911000001",
      role: "CEO",
      status: "ACTIVE",
    },
  });

  // Manager
  const managerUser = await prisma.user.create({
    data: {
      email: "manager@vigorfit.et",
      passwordHash: DEFAULT_PASSWORD_HASH,
      firstName: "Selamawit",
      lastName: "Tesfaye",
      phone: "+251911000002",
      role: "MANAGER",
      status: "ACTIVE",
    },
  });

  // Front Desk staff
  const frontDesk1 = await prisma.user.create({
    data: {
      email: "frontdesk1@vigorfit.et",
      passwordHash: DEFAULT_PASSWORD_HASH,
      firstName: "Dawit",
      lastName: "Hailu",
      phone: "+251911000003",
      role: "FRONT_DESK",
      status: "ACTIVE",
    },
  });

  const frontDesk2 = await prisma.user.create({
    data: {
      email: "frontdesk2@vigorfit.et",
      passwordHash: DEFAULT_PASSWORD_HASH,
      firstName: "Tigist",
      lastName: "Bekele",
      phone: "+251911000004",
      role: "FRONT_DESK",
      status: "ACTIVE",
    },
  });

  // Maintenance staff
  const maintenanceUser = await prisma.user.create({
    data: {
      email: "maintenance@vigorfit.et",
      passwordHash: DEFAULT_PASSWORD_HASH,
      firstName: "Kebede",
      lastName: "Alemu",
      phone: "+251911000005",
      role: "MAINTENANCE",
      status: "ACTIVE",
    },
  });

  // Trainer users
  const trainerUser1 = await prisma.user.create({
    data: {
      email: "trainer1@vigorfit.et",
      passwordHash: DEFAULT_PASSWORD_HASH,
      firstName: "Yonas",
      lastName: "Wondimu",
      phone: "+251911000006",
      role: "TRAINER",
      status: "ACTIVE",
    },
  });

  const trainerUser2 = await prisma.user.create({
    data: {
      email: "trainer2@vigorfit.et",
      passwordHash: DEFAULT_PASSWORD_HASH,
      firstName: "Hiwot",
      lastName: "Tadesse",
      phone: "+251911000007",
      role: "TRAINER",
      status: "ACTIVE",
    },
  });

  // Member users
  const memberUsers = await Promise.all([
    prisma.user.create({
      data: {
        email: "member1@gmail.com",
        passwordHash: DEFAULT_PASSWORD_HASH,
        firstName: "Biruk",
        lastName: "Assefa",
        phone: "+251922000001",
        role: "MEMBER",
        status: "ACTIVE",
      },
    }),
    prisma.user.create({
      data: {
        email: "member2@gmail.com",
        passwordHash: DEFAULT_PASSWORD_HASH,
        firstName: "Meron",
        lastName: "Negash",
        phone: "+251922000002",
        role: "MEMBER",
        status: "ACTIVE",
      },
    }),
    prisma.user.create({
      data: {
        email: "member3@gmail.com",
        passwordHash: DEFAULT_PASSWORD_HASH,
        firstName: "Habtamu",
        lastName: "Worku",
        phone: "+251922000003",
        role: "MEMBER",
        status: "ACTIVE",
      },
    }),
    prisma.user.create({
      data: {
        email: "member4@gmail.com",
        passwordHash: DEFAULT_PASSWORD_HASH,
        firstName: "Lidya",
        lastName: "Solomon",
        phone: "+251922000004",
        role: "MEMBER",
        status: "ACTIVE",
      },
    }),
    prisma.user.create({
      data: {
        email: "member5@gmail.com",
        passwordHash: DEFAULT_PASSWORD_HASH,
        firstName: "Tesfaye",
        lastName: "Mulugeta",
        phone: "+251922000005",
        role: "MEMBER",
        status: "INACTIVE",
      },
    }),
  ]);

  console.log(`✅ Created ${2 + 2 + 1 + 2 + memberUsers.length} users`);

  // ==========================================================================
  // 4. TRAINER PROFILES
  // ==========================================================================
  const trainer1 = await prisma.trainer.create({
    data: {
      userId: trainerUser1.id,
      specializations: ["Weight Training", "HIIT", "Sports Conditioning"],
      certifications: ["ACE Certified Personal Trainer", "CPR/AED Certified"],
      bio: "Yonas has 6 years of experience in strength and conditioning. Former national-level athlete, now passionate about helping clients achieve their fitness goals.",
      hireDate: new Date("2022-03-15"),
    },
  });

  const trainer2 = await prisma.trainer.create({
    data: {
      userId: trainerUser2.id,
      specializations: ["Yoga", "Pilates", "Flexibility & Mobility"],
      certifications: ["RYT-200 Yoga Alliance", "NASM Certified"],
      bio: "Hiwot specializes in holistic fitness — integrating yoga, pilates, and mindfulness for her clients.",
      hireDate: new Date("2023-01-10"),
    },
  });

  console.log("✅ Created 2 trainer profiles");

  // ==========================================================================
  // 5. TRAINER SCHEDULES
  // ==========================================================================
  await prisma.trainerSchedule.createMany({
    data: [
      { trainerId: trainer1.id, dayOfWeek: "MONDAY",    startTime: "07:00", endTime: "13:00", isActive: true },
      { trainerId: trainer1.id, dayOfWeek: "WEDNESDAY", startTime: "07:00", endTime: "13:00", isActive: true },
      { trainerId: trainer1.id, dayOfWeek: "FRIDAY",    startTime: "07:00", endTime: "13:00", isActive: true },
      { trainerId: trainer2.id, dayOfWeek: "TUESDAY",   startTime: "09:00", endTime: "17:00", isActive: true },
      { trainerId: trainer2.id, dayOfWeek: "THURSDAY",  startTime: "09:00", endTime: "17:00", isActive: true },
      { trainerId: trainer2.id, dayOfWeek: "SATURDAY",  startTime: "08:00", endTime: "12:00", isActive: true },
    ],
  });

  console.log("✅ Created trainer schedules");

  // ==========================================================================
  // 6. MEMBER PROFILES
  // ==========================================================================
  const [mu1, mu2, mu3, mu4, mu5] = memberUsers;

  const members = await Promise.all([
    prisma.member.create({
      data: {
        userId: mu1.id,
        dateOfBirth: new Date("1995-04-12"),
        gender: "MALE",
        emergencyContact: "Almaz Assefa",
        emergencyPhone: "+251922100001",
        healthNotes: "No known conditions.",
        joinDate: new Date("2024-01-15"),
      },
    }),
    prisma.member.create({
      data: {
        userId: mu2.id,
        dateOfBirth: new Date("1998-09-23"),
        gender: "FEMALE",
        emergencyContact: "Yohannes Negash",
        emergencyPhone: "+251922100002",
        healthNotes: "Mild asthma — avoid high-intensity without warm-up.",
        joinDate: new Date("2024-02-10"),
      },
    }),
    prisma.member.create({
      data: {
        userId: mu3.id,
        dateOfBirth: new Date("1990-07-04"),
        gender: "MALE",
        emergencyContact: "Aster Worku",
        emergencyPhone: "+251922100003",
        joinDate: new Date("2023-11-01"),
      },
    }),
    prisma.member.create({
      data: {
        userId: mu4.id,
        dateOfBirth: new Date("2001-12-30"),
        gender: "FEMALE",
        emergencyContact: "Girma Solomon",
        emergencyPhone: "+251922100004",
        healthNotes: "Recovering from knee injury — no heavy squats.",
        joinDate: new Date("2024-03-01"),
      },
    }),
    prisma.member.create({
      data: {
        userId: mu5.id,
        dateOfBirth: new Date("1988-03-17"),
        gender: "MALE",
        emergencyContact: "Hanna Mulugeta",
        emergencyPhone: "+251922100005",
        joinDate: new Date("2023-06-20"),
      },
    }),
  ]);

  const [member1, member2, member3, member4, member5] = members;
  console.log(`✅ Created ${members.length} member profiles`);

  // ==========================================================================
  // 7. MEMBERSHIPS
  // ==========================================================================
  const now = new Date();
  const in30Days = new Date(now); in30Days.setDate(now.getDate() + 30);
  const in365Days = new Date(now); in365Days.setDate(now.getDate() + 365);
  const past30Days = new Date(now); past30Days.setDate(now.getDate() - 30);

  await prisma.membership.createMany({
    data: [
      {
        memberId: member1.id,
        planId: premiumPlan.id,
        startDate: new Date("2024-01-15"),
        endDate: in30Days,
        status: "ACTIVE",
      },
      {
        memberId: member2.id,
        planId: standardPlan.id,
        startDate: new Date("2024-02-10"),
        endDate: in30Days,
        status: "ACTIVE",
      },
      {
        memberId: member3.id,
        planId: annualPlan.id,
        startDate: new Date("2023-11-01"),
        endDate: in365Days,
        status: "ACTIVE",
      },
      {
        memberId: member4.id,
        planId: basicPlan.id,
        startDate: new Date("2024-03-01"),
        endDate: in30Days,
        status: "FROZEN",
        frozenAt: new Date("2024-03-20"),
        frozenUntil: new Date("2024-04-20"),
        notes: "Member requested freeze due to travel.",
      },
      {
        memberId: member5.id,
        planId: standardPlan.id,
        startDate: new Date("2023-06-20"),
        endDate: past30Days,
        status: "EXPIRED",
        notes: "Did not renew.",
      },
    ],
  });

  console.log("✅ Created memberships");

  // ==========================================================================
  // 8. ASSESSMENTS
  // ==========================================================================
  await prisma.assessment.createMany({
    data: [
      {
        memberId: member1.id,
        assessedById: trainer1.id,
        weight: 81.5,
        height: 178.0,
        bodyFatPercent: 18.2,
        bmi: 25.7,
        waist: 88.0,
        chest: 100.5,
        hips: 97.0,
        arms: 36.0,
        goals: "Build lean muscle mass and improve cardiovascular endurance.",
        recommendations: "3x strength training, 2x cardio per week.",
        fitnessNotes: "Good baseline strength. Needs to improve flexibility.",
      },
      {
        memberId: member2.id,
        assessedById: trainer2.id,
        weight: 62.0,
        height: 163.0,
        bodyFatPercent: 24.5,
        bmi: 23.3,
        waist: 70.0,
        chest: 87.0,
        hips: 92.0,
        arms: 27.5,
        goals: "Tone up and improve flexibility. Reduce stress.",
        recommendations: "Yoga 2x/week, light HIIT 1x/week.",
        fitnessNotes: "Mild asthma noted. Keep intensity moderate.",
      },
      {
        memberId: member3.id,
        assessedById: trainer1.id,
        weight: 94.0,
        height: 182.0,
        bodyFatPercent: 22.1,
        bmi: 28.4,
        waist: 97.0,
        chest: 108.0,
        hips: 103.0,
        arms: 40.0,
        goals: "Lose 10 kg over 6 months.",
        recommendations: "High-intensity interval training 3x/week, controlled diet.",
      },
    ],
  });

  console.log("✅ Created assessments");

  // ==========================================================================
  // 9. PROGRESS LOGS
  // ==========================================================================
  await prisma.progressLog.createMany({
    data: [
      { memberId: member1.id, logDate: new Date("2024-02-01"), weight: 82.0, bodyFatPercent: 18.5, notes: "Starting strong." },
      { memberId: member1.id, logDate: new Date("2024-03-01"), weight: 80.5, bodyFatPercent: 17.8, notes: "Good progress on cut." },
      { memberId: member1.id, logDate: new Date("2024-04-01"), weight: 79.0, bodyFatPercent: 16.9 },
      { memberId: member2.id, logDate: new Date("2024-02-15"), weight: 62.5, notes: "Feeling more flexible." },
      { memberId: member2.id, logDate: new Date("2024-03-15"), weight: 61.8, notes: "Yoga is helping posture." },
      { memberId: member3.id, logDate: new Date("2024-01-15"), weight: 94.5, bodyFatPercent: 22.8 },
      { memberId: member3.id, logDate: new Date("2024-02-15"), weight: 92.0, bodyFatPercent: 21.5, notes: "Consistent training." },
    ],
  });

  console.log("✅ Created progress logs");

  // ==========================================================================
  // 10. CLASS SCHEDULES
  // ==========================================================================
  const classMorningHIIT = await prisma.classSchedule.create({
    data: {
      name: "Morning HIIT Blast",
      description: "High-intensity interval training to kickstart your week.",
      trainerId: trainer1.id,
      dayOfWeek: "MONDAY",
      startTime: "07:00",
      endTime: "08:00",
      capacity: 20,
      location: "Studio A",
      isActive: true,
    },
  });

  const classYoga = await prisma.classSchedule.create({
    data: {
      name: "Morning Yoga Flow",
      description: "Gentle yoga flow for flexibility and mindfulness.",
      trainerId: trainer2.id,
      dayOfWeek: "TUESDAY",
      startTime: "09:00",
      endTime: "10:00",
      capacity: 15,
      location: "Studio B",
      isActive: true,
    },
  });

  const classStrength = await prisma.classSchedule.create({
    data: {
      name: "Strength & Conditioning",
      description: "Full-body strength training with compound movements.",
      trainerId: trainer1.id,
      dayOfWeek: "WEDNESDAY",
      startTime: "07:00",
      endTime: "08:30",
      capacity: 16,
      location: "Weights Area",
      isActive: true,
    },
  });

  const classPilates = await prisma.classSchedule.create({
    data: {
      name: "Pilates Core",
      description: "Core-focused pilates session for all levels.",
      trainerId: trainer2.id,
      dayOfWeek: "THURSDAY",
      startTime: "10:00",
      endTime: "11:00",
      capacity: 12,
      location: "Studio B",
      isActive: true,
    },
  });

  const classSaturdayBurn = await prisma.classSchedule.create({
    data: {
      name: "Saturday Fat Burn",
      description: "Weekend cardio circuit to burn calories and have fun.",
      trainerId: trainer2.id,
      dayOfWeek: "SATURDAY",
      startTime: "08:00",
      endTime: "09:00",
      capacity: 25,
      location: "Main Floor",
      isActive: true,
    },
  });

  console.log("✅ Created 5 class schedules");

  // ==========================================================================
  // 11. PERSONAL TRAINING SESSIONS
  // ==========================================================================
  const ptSession1 = await prisma.personalTrainingSession.create({
    data: {
      trainerId: trainer1.id,
      date: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 3),
      startTime: "10:00",
      endTime: "11:00",
      location: "Weights Area",
      notes: "Focus on deadlift form and accessory movements.",
    },
  });

  const ptSession2 = await prisma.personalTrainingSession.create({
    data: {
      trainerId: trainer2.id,
      date: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 5),
      startTime: "14:00",
      endTime: "15:00",
      location: "Studio B",
      notes: "Flexibility assessment follow-up with stretching routine.",
    },
  });

  console.log("✅ Created 2 personal training sessions");

  // ==========================================================================
  // 12. BOOKINGS
  // ==========================================================================
  await prisma.booking.createMany({
    data: [
      // Class bookings
      {
        memberId: member1.id,
        classId: classMorningHIIT.id,
        bookingDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7),
        status: "CONFIRMED",
      },
      {
        memberId: member2.id,
        classId: classYoga.id,
        bookingDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 8),
        status: "CONFIRMED",
      },
      {
        memberId: member3.id,
        classId: classStrength.id,
        bookingDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 9),
        status: "CONFIRMED",
      },
      {
        memberId: member4.id,
        classId: classPilates.id,
        bookingDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 10),
        status: "CANCELLED",
        cancelledAt: new Date(),
        notes: "Member cancelled due to knee discomfort.",
      },
      {
        memberId: member1.id,
        classId: classSaturdayBurn.id,
        bookingDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 12),
        status: "CONFIRMED",
      },
      // PT session bookings
      {
        memberId: member1.id,
        sessionId: ptSession1.id,
        bookingDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 3),
        status: "CONFIRMED",
      },
      {
        memberId: member2.id,
        sessionId: ptSession2.id,
        bookingDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 5),
        status: "CONFIRMED",
      },
    ],
  });

  console.log("✅ Created bookings");

  // ==========================================================================
  // 13. CHECK-INS
  // ==========================================================================
  await prisma.checkIn.createMany({
    data: [
      {
        memberId: member1.id,
        method: "QR_CODE",
        checkInAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 7, 5),
        checkOutAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 8, 45),
      },
      {
        memberId: member1.id,
        method: "QR_CODE",
        checkInAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 3, 7, 2),
        checkOutAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 3, 8, 30),
      },
      {
        memberId: member2.id,
        method: "PIN",
        checkInAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 9, 10),
        checkOutAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 10, 5),
      },
      {
        memberId: member3.id,
        method: "QR_CODE",
        checkInAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 2, 18, 0),
        checkOutAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 2, 19, 30),
      },
      {
        memberId: member4.id,
        method: "MANUAL",
        checkInAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 5, 10, 20),
        verifiedBy: frontDesk1.id,
      },
      {
        memberId: member5.id,
        method: "QR_CODE",
        checkInAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 14, 8, 0),
        checkOutAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 14, 9, 0),
      },
    ],
  });

  console.log("✅ Created check-ins");

  // ==========================================================================
  // 14. GUEST PASSES
  // ==========================================================================
  await prisma.guestPass.createMany({
    data: [
      {
        guestName: "Robel Tesfaye",
        guestPhone: "+251933000001",
        guestEmail: "robel@gmail.com",
        invitedById: member1.id,
        visitDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 2),
        notes: "Friend of Biruk. Interested in premium membership.",
      },
      {
        guestName: "Aziza Hussen",
        guestPhone: "+251933000002",
        invitedById: member3.id,
        visitDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 5),
      },
      {
        guestName: "Fekadu Desta",
        visitDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1),
        notes: "Walk-in guest. No prior contact.",
      },
    ],
  });

  console.log("✅ Created guest passes");

  // ==========================================================================
  // 15. EQUIPMENT
  // ==========================================================================
  const equipmentList = await Promise.all([
    prisma.equipment.create({
      data: {
        name: "Treadmill A1",
        category: "Cardio",
        brand: "Life Fitness",
        model: "T5",
        serialNumber: "LF-T5-001",
        purchaseDate: new Date("2022-06-01"),
        warrantyExpiry: new Date("2025-06-01"),
        location: "Cardio Zone",
        status: "OPERATIONAL",
      },
    }),
    prisma.equipment.create({
      data: {
        name: "Treadmill A2",
        category: "Cardio",
        brand: "Life Fitness",
        model: "T5",
        serialNumber: "LF-T5-002",
        purchaseDate: new Date("2022-06-01"),
        warrantyExpiry: new Date("2025-06-01"),
        location: "Cardio Zone",
        status: "NEEDS_REPAIR",
        notes: "Belt misalignment reported by member.",
      },
    }),
    prisma.equipment.create({
      data: {
        name: "Squat Rack",
        category: "Free Weights",
        brand: "Rogue",
        model: "R-3",
        serialNumber: "RG-R3-001",
        purchaseDate: new Date("2021-03-15"),
        location: "Weights Area",
        status: "OPERATIONAL",
      },
    }),
    prisma.equipment.create({
      data: {
        name: "Leg Press Machine",
        category: "Resistance",
        brand: "Precor",
        model: "DSL0503",
        serialNumber: "PC-DSL-001",
        purchaseDate: new Date("2022-01-10"),
        warrantyExpiry: new Date("2024-01-10"),
        location: "Weights Area",
        status: "OPERATIONAL",
      },
    }),
    prisma.equipment.create({
      data: {
        name: "Stationary Bike B1",
        category: "Cardio",
        brand: "Schwinn",
        model: "IC4",
        serialNumber: "SC-IC4-001",
        purchaseDate: new Date("2023-02-20"),
        warrantyExpiry: new Date("2026-02-20"),
        location: "Cardio Zone",
        status: "OPERATIONAL",
      },
    }),
    prisma.equipment.create({
      data: {
        name: "Cable Machine",
        category: "Resistance",
        brand: "Body-Solid",
        model: "GDCC210",
        serialNumber: "BS-CC-001",
        purchaseDate: new Date("2021-09-05"),
        location: "Weights Area",
        status: "OUT_OF_SERVICE",
        notes: "Cable snapped. Waiting for replacement part.",
      },
    }),
  ]);

  const [treadmillA1, treadmillA2, , , , cableMachine] = equipmentList;
  console.log(`✅ Created ${equipmentList.length} equipment items`);

  // ==========================================================================
  // 16. EQUIPMENT MAINTENANCE SCHEDULES
  // ==========================================================================
  await prisma.equipmentMaintenanceSchedule.createMany({
    data: equipmentList.map((eq: EquipmentRow) => ({
      equipmentId: eq.id,
      description: `Routine inspection and lubrication for ${eq.name}`,
      intervalDays: 30,
      nextDue: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 15),
    })),
  });

  console.log("✅ Created equipment maintenance schedules");

  // ==========================================================================
  // 17. MAINTENANCE TICKETS
  // ==========================================================================
  const ticket1 = await prisma.maintenanceTicket.create({
    data: {
      title: "Treadmill A2 Belt Misalignment",
      description: "Member reported the belt on Treadmill A2 wobbles during use and feels unsafe.",
      status: "IN_PROGRESS",
      priority: "HIGH",
      reportedById: frontDesk1.id,
      assignedToId: maintenanceUser.id,
      equipmentId: treadmillA2.id,
      location: "Cardio Zone",
    },
  });

  const ticket2 = await prisma.maintenanceTicket.create({
    data: {
      title: "Cable Machine Snapped Cable",
      description: "The main cable on the cable machine snapped. Equipment out of service until fixed.",
      status: "OPEN",
      priority: "URGENT",
      reportedById: managerUser.id,
      assignedToId: maintenanceUser.id,
      equipmentId: cableMachine.id,
      location: "Weights Area",
    },
  });

  const ticket3 = await prisma.maintenanceTicket.create({
    data: {
      title: "Men's Locker Room Shower Leak",
      description: "One of the shower heads is leaking. Minor but needs attention.",
      status: "OPEN",
      priority: "MEDIUM",
      reportedById: frontDesk2.id,
      location: "Locker Room — Men's",
    },
  });

  // Resolved ticket
  const ticket4 = await prisma.maintenanceTicket.create({
    data: {
      title: "Air Conditioning in Studio A",
      description: "AC unit in Studio A was making loud noise during classes.",
      status: "RESOLVED",
      priority: "HIGH",
      reportedById: trainerUser1.id,
      assignedToId: maintenanceUser.id,
      location: "Studio A",
      resolvedAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 2),
      resolutionNote: "Tightened loose fan blade. Unit operational.",
    },
  });

  console.log("✅ Created 4 maintenance tickets");

  // ==========================================================================
  // 18. MAINTENANCE LOGS
  // ==========================================================================
  await prisma.maintenanceLog.createMany({
    data: [
      {
        ticketId: ticket1.id,
        action: "Inspected belt alignment",
        notes: "Belt needs adjustment tool. Ordered replacement belt as precaution.",
        loggedById: maintenanceUser.id,
      },
      {
        ticketId: ticket2.id,
        action: "Assessed cable damage",
        notes: "Cable completely severed. Part ordered from supplier.",
        loggedById: maintenanceUser.id,
      },
      {
        ticketId: ticket4.id,
        action: "Opened unit and inspected fan",
        notes: "Found loose fan blade. Tightened with appropriate tool.",
        loggedById: maintenanceUser.id,
      },
      {
        ticketId: ticket4.id,
        action: "Verified unit operation",
        notes: "Ran for 30 minutes — no noise. Resolved.",
        loggedById: maintenanceUser.id,
      },
    ],
  });

  console.log("✅ Created maintenance logs");

  // ==========================================================================
  // 19. INVENTORY ITEMS
  // ==========================================================================
  await prisma.inventoryItem.createMany({
    data: [
      {
        name: "Yoga Mats",
        category: "Studio Equipment",
        quantity: 25,
        unit: "pcs",
        reorderLevel: 10,
        supplier: "Fitness Supply Co.",
        lastRestocked: new Date("2024-01-01"),
      },
      {
        name: "Resistance Bands (Set)",
        category: "Accessories",
        quantity: 18,
        unit: "sets",
        reorderLevel: 8,
        supplier: "Fitness Supply Co.",
        lastRestocked: new Date("2024-02-15"),
      },
      {
        name: "Hand Sanitizer (1L)",
        category: "Hygiene",
        quantity: 12,
        unit: "bottles",
        reorderLevel: 5,
        supplier: "Hygiene Direct",
        lastRestocked: new Date("2024-03-01"),
      },
      {
        name: "Paper Towels",
        category: "Hygiene",
        quantity: 3,
        unit: "packs",
        reorderLevel: 10,
        supplier: "Hygiene Direct",
        notes: "LOW STOCK — reorder soon.",
        lastRestocked: new Date("2024-02-20"),
      },
      {
        name: "Protein Shake Cups",
        category: "Reception",
        quantity: 500,
        unit: "pcs",
        reorderLevel: 100,
        supplier: "Local Print Shop",
      },
      {
        name: "Equipment Lubricant (WD-40)",
        category: "Maintenance",
        quantity: 6,
        unit: "cans",
        reorderLevel: 3,
        supplier: "Hardware Store",
      },
      {
        name: "Locker Keys",
        category: "Facility",
        quantity: 80,
        unit: "pcs",
        reorderLevel: 20,
        supplier: "Locksmith Supply",
      },
    ],
  });

  console.log("✅ Created inventory items");

  // ==========================================================================
  // 20. OPERATIONAL TASKS
  // ==========================================================================
  await prisma.operationalTask.createMany({
    data: [
      {
        title: "Prepare monthly revenue report for March",
        description: "Compile membership fee income, guest pass revenue, and PT session fees for March.",
        status: "TODO",
        priority: "HIGH",
        assigneeId: managerUser.id,
        createdById: ceoUser.id,
        dueDate: new Date(now.getFullYear(), now.getMonth() + 1, 5),
      },
      {
        title: "Follow up on expired memberships",
        description: "Contact members whose memberships expired in the last 30 days with renewal offers.",
        status: "IN_PROGRESS",
        priority: "MEDIUM",
        assigneeId: frontDesk1.id,
        createdById: managerUser.id,
        dueDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 5),
      },
      {
        title: "Order replacement cable for cable machine",
        description: "Urgently order the spare cable for the out-of-service cable machine.",
        status: "TODO",
        priority: "URGENT",
        assigneeId: maintenanceUser.id,
        createdById: managerUser.id,
        dueDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2),
      },
      {
        title: "Update member waivers for Q2",
        description: "Review and update liability waiver templates to include new equipment.",
        status: "DONE",
        priority: "MEDIUM",
        assigneeId: managerUser.id,
        createdById: ceoUser.id,
        completedAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 5),
      },
      {
        title: "Restock paper towels and sanitizer",
        description: "Paper towels critically low. Place order with Hygiene Direct.",
        status: "TODO",
        priority: "HIGH",
        assigneeId: frontDesk2.id,
        createdById: managerUser.id,
        dueDate: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1),
      },
    ],
  });

  console.log("✅ Created operational tasks");

  // ==========================================================================
  // 21. STAFF SHIFTS
  // ==========================================================================
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
  const dayAfter = new Date(today); dayAfter.setDate(today.getDate() + 2);

  await prisma.staffShift.createMany({
    data: [
      { userId: frontDesk1.id, date: today,    startTime: "06:00", endTime: "14:00", role: "FRONT_DESK" },
      { userId: frontDesk2.id, date: today,    startTime: "14:00", endTime: "22:00", role: "FRONT_DESK" },
      { userId: frontDesk1.id, date: tomorrow, startTime: "06:00", endTime: "14:00", role: "FRONT_DESK" },
      { userId: frontDesk2.id, date: tomorrow, startTime: "14:00", endTime: "22:00", role: "FRONT_DESK" },
      { userId: maintenanceUser.id, date: today,    startTime: "08:00", endTime: "16:00", role: "MAINTENANCE" },
      { userId: maintenanceUser.id, date: tomorrow, startTime: "08:00", endTime: "16:00", role: "MAINTENANCE" },
      { userId: managerUser.id, date: today,    startTime: "09:00", endTime: "18:00", role: "MANAGER" },
      { userId: managerUser.id, date: dayAfter, startTime: "09:00", endTime: "18:00", role: "MANAGER" },
    ],
  });

  console.log("✅ Created staff shifts");

  // ==========================================================================
  // 22. DOCUMENTS
  // ==========================================================================
  const doc1 = await prisma.document.create({
    data: {
      title: "Standard Member Liability Waiver Q2 2024",
      type: "WAIVER",
      fileUrl: "https://storage.vigorfit.et/documents/waiver-q2-2024.pdf",
      fileSize: 204800,
      mimeType: "application/pdf",
      accessLevel: "STAFF",
      createdById: managerUser.id,
      description: "Updated liability waiver for all members effective Q2 2024.",
    },
  });

  const doc2 = await prisma.document.create({
    data: {
      title: "Q1 2024 Revenue Report",
      type: "REPORT",
      fileUrl: "https://storage.vigorfit.et/documents/revenue-q1-2024.pdf",
      fileSize: 512000,
      mimeType: "application/pdf",
      accessLevel: "MANAGER",
      createdById: managerUser.id,
      description: "Quarterly revenue breakdown including membership fees and ancillary income.",
    },
  });

  const doc3 = await prisma.document.create({
    data: {
      title: "Equipment Purchase Contract — Life Fitness 2022",
      type: "CONTRACT",
      fileUrl: "https://storage.vigorfit.et/documents/contract-lf-2022.pdf",
      fileSize: 1048576,
      mimeType: "application/pdf",
      accessLevel: "CEO",
      createdById: ceoUser.id,
      description: "Purchase contract for treadmills and cardio equipment from Life Fitness.",
    },
  });

  console.log("✅ Created 3 documents");

  // ==========================================================================
  // 23. DOCUMENT ACCESS
  // ==========================================================================
  await prisma.documentAccess.createMany({
    data: [
      { documentId: doc1.id, userId: frontDesk1.id,  canEdit: false },
      { documentId: doc1.id, userId: frontDesk2.id,  canEdit: false },
      { documentId: doc2.id, userId: ceoUser.id,     canEdit: false },
      { documentId: doc3.id, userId: managerUser.id, canEdit: false },
    ],
  });

  console.log("✅ Created document access grants");

  // ==========================================================================
  // 24. DASHBOARD METRICS
  // ==========================================================================
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const monthEnd   = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  await prisma.dashboardMetric.createMany({
    data: [
      {
        type: "MEMBER_COUNT",
        value: 5,
        unit: "members",
        periodStart: monthStart,
        periodEnd: monthEnd,
        metadata: { active: 4, inactive: 1 },
      },
      {
        type: "REVENUE",
        value: 37500.00,
        unit: "ETB",
        periodStart: monthStart,
        periodEnd: monthEnd,
        metadata: { memberships: 34500, guestPasses: 1500, ptSessions: 1500 },
      },
      {
        type: "CHECK_IN_COUNT",
        value: 6,
        unit: "check-ins",
        periodStart: monthStart,
        periodEnd: monthEnd,
      },
      {
        type: "NEW_SIGNUPS",
        value: 2,
        unit: "members",
        periodStart: monthStart,
        periodEnd: monthEnd,
      },
      {
        type: "RETENTION_RATE",
        value: 80.00,
        unit: "%",
        periodStart: new Date(now.getFullYear(), now.getMonth() - 1, 1),
        periodEnd: new Date(now.getFullYear(), now.getMonth(), 0),
      },
      {
        type: "TICKET_RESOLUTION_TIME",
        value: 2.5,
        unit: "days",
        periodStart: monthStart,
        periodEnd: monthEnd,
        metadata: { resolvedTickets: 1, openTickets: 3 },
      },
    ],
  });

  console.log("✅ Created dashboard metrics");

  // ==========================================================================
  // 25. REPORTS
  // ==========================================================================
  await prisma.report.createMany({
    data: [
      {
        title: "March 2024 Monthly Revenue Report",
        type: "monthly_revenue",
        dateFrom: new Date("2024-03-01"),
        dateTo: new Date("2024-03-31"),
        format: "pdf",
        fileUrl: "https://storage.vigorfit.et/reports/revenue-march-2024.pdf",
        generatedById: managerUser.id,
        metadata: { totalRevenue: 37500, currency: "ETB" },
      },
      {
        title: "Q1 2024 Member Retention Report",
        type: "member_retention",
        dateFrom: new Date("2024-01-01"),
        dateTo: new Date("2024-03-31"),
        format: "pdf",
        generatedById: ceoUser.id,
        metadata: { retentionRate: 80, churnRate: 20 },
      },
    ],
  });

  console.log("✅ Created reports");

  // ==========================================================================
  // 26. NOTIFICATION TEMPLATES
  // ==========================================================================
  const tplMembershipExpiring = await prisma.notificationTemplate.create({
    data: {
      name: "membership_expiring_soon",
      subject: "Your Vigor Membership is Expiring Soon",
      body: "Hi {{firstName}}, your membership expires on {{expiryDate}}. Renew now to keep your momentum going! Visit the front desk or renew online.",
      channel: "EMAIL",
      variables: ["firstName", "expiryDate"],
      isActive: true,
    },
  });

  const tplWelcome = await prisma.notificationTemplate.create({
    data: {
      name: "new_member_welcome",
      subject: "Welcome to Vigor Fitness! 🎉",
      body: "Hi {{firstName}}, welcome to Vigor Fitness! Your membership is now active. Your first assessment is scheduled — see you soon!",
      channel: "IN_APP",
      variables: ["firstName"],
      isActive: true,
    },
  });

  const tplBookingReminder = await prisma.notificationTemplate.create({
    data: {
      name: "booking_reminder",
      subject: "Class Reminder: {{className}} Tomorrow",
      body: "Hi {{firstName}}, just a reminder that you have {{className}} tomorrow at {{startTime}} in {{location}}. See you there!",
      channel: "IN_APP",
      variables: ["firstName", "className", "startTime", "location"],
      isActive: true,
    },
  });

  console.log("✅ Created notification templates");

  // ==========================================================================
  // 27. AUTOMATION RULES
  // ==========================================================================
  await prisma.automationRule.createMany({
    data: [
      {
        name: "Membership Expiring Soon Alert",
        triggerEvent: "MEMBERSHIP_EXPIRING_SOON",
        templateId: tplMembershipExpiring.id,
        isActive: true,
        config: { daysBeforeExpiry: 7 },
      },
      {
        name: "Welcome New Members",
        triggerEvent: "NEW_MEMBER_WELCOME",
        templateId: tplWelcome.id,
        isActive: true,
        config: {},
      },
      {
        name: "Booking Reminder (Day Before)",
        triggerEvent: "BOOKING_REMINDER",
        templateId: tplBookingReminder.id,
        isActive: true,
        config: { hoursBefore: 24 },
      },
      {
        name: "Inactivity Follow-Up (7 Days)",
        triggerEvent: "MEMBER_INACTIVE_7_DAYS",
        isActive: true,
        config: { channel: "IN_APP" },
      },
      {
        name: "Equipment Maintenance Due Alert",
        triggerEvent: "EQUIPMENT_MAINTENANCE_DUE",
        isActive: true,
        config: { notifyRoles: ["MANAGER", "MAINTENANCE"] },
      },
    ],
  });

  console.log("✅ Created automation rules");

  // ==========================================================================
  // 28. NOTIFICATIONS
  // ==========================================================================
  await prisma.notification.createMany({
    data: [
      {
        userId: mu1.id,
        title: "Welcome to Vigor Fitness! 🎉",
        body: "Hi Biruk, welcome to Vigor Fitness! Your membership is now active. Your first assessment is scheduled — see you soon!",
        channel: "IN_APP",
        status: "READ",
        readAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 10),
        sentAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 15),
      },
      {
        userId: mu2.id,
        title: "Welcome to Vigor Fitness! 🎉",
        body: "Hi Meron, welcome to Vigor Fitness! Your membership is now active.",
        channel: "IN_APP",
        status: "READ",
        readAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 8),
        sentAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 10),
      },
      {
        userId: mu5.id,
        title: "Your Vigor Membership Has Expired",
        body: "Hi Tesfaye, your membership expired on " + past30Days.toDateString() + ". Renew today and get back on track!",
        channel: "EMAIL",
        status: "SENT",
        sentAt: past30Days,
      },
      {
        userId: mu4.id,
        title: "Class Reminder: Pilates Core Tomorrow",
        body: "Hi Lidya, just a reminder that you have Pilates Core tomorrow at 10:00 in Studio B.",
        channel: "IN_APP",
        status: "SENT",
        sentAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1),
      },
      {
        userId: managerUser.id,
        title: "Urgent: Cable Machine Out of Service",
        body: "The cable machine in Weights Area is out of service. A maintenance ticket has been filed.",
        channel: "IN_APP",
        status: "READ",
        readAt: new Date(),
        sentAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1),
      },
    ],
  });

  console.log("✅ Created notifications");

  // ==========================================================================
  // 29. AUDIT LOGS
  // ==========================================================================
  await prisma.auditLog.createMany({
    data: [
      {
        userId: managerUser.id,
        action: "CREATE",
        entity: "MembershipPlan",
        entityId: basicPlan.id,
        newValue: { name: "Basic Monthly", price: 800 },
        ipAddress: "192.168.1.10",
      },
      {
        userId: frontDesk1.id,
        action: "CREATE",
        entity: "Booking",
        newValue: { memberId: member1.id, classId: classMorningHIIT.id, status: "CONFIRMED" },
        ipAddress: "192.168.1.15",
      },
      {
        userId: maintenanceUser.id,
        action: "UPDATE",
        entity: "MaintenanceTicket",
        entityId: ticket4.id,
        oldValue: { status: "IN_PROGRESS" },
        newValue: { status: "RESOLVED", resolutionNote: "Tightened loose fan blade." },
        ipAddress: "192.168.1.20",
      },
      {
        userId: managerUser.id,
        action: "UPDATE",
        entity: "Membership",
        newValue: { memberId: member4.id, status: "FROZEN", frozenAt: new Date("2024-03-20") },
        ipAddress: "192.168.1.10",
      },
      {
        userId: ceoUser.id,
        action: "CREATE",
        entity: "Document",
        entityId: doc3.id,
        newValue: { title: "Equipment Purchase Contract — Life Fitness 2022" },
        ipAddress: "192.168.1.5",
      },
    ],
  });

  console.log("✅ Created audit logs");

  // ==========================================================================
  // SUMMARY
  // ==========================================================================
  console.log("\n🎉 Seed complete! Summary:");
  console.log("  • 4 Membership Plans");
  console.log("  • 13 Users (1 CEO, 1 Manager, 2 Front Desk, 1 Maintenance, 2 Trainers, 5 Members)");
  console.log("  • 2 Trainer Profiles + 6 Schedule Blocks");
  console.log("  • 5 Member Profiles + Memberships, Assessments, Progress Logs");
  console.log("  • 5 Class Schedules + 2 PT Sessions + 7 Bookings");
  console.log("  • 6 Check-Ins + 3 Guest Passes");
  console.log("  • 6 Equipment Items + Maintenance Schedules + 4 Tickets + 4 Logs");
  console.log("  • 7 Inventory Items");
  console.log("  • 5 Operational Tasks + 8 Staff Shifts");
  console.log("  • 3 Documents + 4 Access Grants");
  console.log("  • 6 Dashboard Metrics + 2 Reports");
  console.log("  • 3 Notification Templates + 5 Automation Rules + 5 Notifications");
  console.log("  • 5 Audit Logs");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error("❌ Seed failed:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
