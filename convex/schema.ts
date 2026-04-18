import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

const assetEnergyType = v.union(
  v.literal("solar"),
  v.literal("wind"),
  v.literal("hydro"),
  v.literal("storage"),
  v.literal("geothermal"),
  v.literal("tidal"),
);

const assetLifecycleStatus = v.union(
  v.literal("draft"),
  v.literal("coming_soon"),
  v.literal("funding"),
  v.literal("operational"),
  v.literal("maintenance"),
  v.literal("archived"),
);

const reservationStatus = v.union(
  v.literal("pending"),
  v.literal("active"),
  v.literal("cancelled"),
  v.literal("expired"),
  v.literal("converted"),
);

const holdingStatus = v.union(
  v.literal("active"),
  v.literal("pending"),
  v.literal("closed"),
);

const transactionStatus = v.union(
  v.literal("processed"),
  v.literal("pending"),
  v.literal("failed"),
);

const reportCategory = v.union(
  v.literal("market"),
  v.literal("impact"),
  v.literal("regulation"),
  v.literal("forecast"),
  v.literal("portfolio"),
);

const financialNodeType = v.union(v.literal("bank"), v.literal("wallet"));
const financialNodeStatus = v.union(
  v.literal("verified"),
  v.literal("pending"),
  v.literal("disabled"),
);

const chartRange = v.union(
  v.literal("1W"),
  v.literal("1M"),
  v.literal("1Y"),
  v.literal("ALL"),
);

export default defineSchema({
  users: defineTable({
    email: v.string(),
    displayName: v.string(),
    avatarUrl: v.optional(v.string()),
    authIdentityId: v.optional(v.string()),
    accountStatus: v.union(v.literal("active"), v.literal("pending")),
  })
    .index("by_email", ["email"])
    .index("by_auth_identity_id", ["authIdentityId"]),

  userProfiles: defineTable({
    userId: v.id("users"),
    legalName: v.string(),
    publicProfile: v.boolean(),
    onboardingStatus: v.union(
      v.literal("not_started"),
      v.literal("in_progress"),
      v.literal("completed"),
    ),
    residencyCountry: v.optional(v.string()),
    riskProfile: v.optional(v.string()),
    completedSteps: v.array(v.string()),
  }).index("by_user", ["userId"]),

  assets: defineTable({
    title: v.string(),
    slug: v.string(),
    summary: v.string(),
    description: v.string(),
    energyType: assetEnergyType,
    lifecycleStatus: assetLifecycleStatus,
    sustainabilityRating: v.string(),
    locationLabel: v.string(),
    country: v.string(),
    region: v.string(),
    latitude: v.optional(v.number()),
    longitude: v.optional(v.number()),
    heroImageUrl: v.optional(v.string()),
    galleryImageUrls: v.array(v.string()),
    minInvestment: v.number(),
    capacityMw: v.number(),
    targetRoiPct: v.number(),
    projectedApyPct: v.optional(v.number()),
    investmentAvailabilityPct: v.number(),
    availableSharesPct: v.optional(v.number()),
    estimatedYearlyPayout: v.optional(v.number()),
    ratingLabel: v.optional(v.string()),
    featured: v.boolean(),
    waitlistOpen: v.boolean(),
  })
    .index("by_slug", ["slug"])
    .index("by_energy_type", ["energyType"])
    .index("by_lifecycle_status", ["lifecycleStatus"])
    .searchIndex("search_title_summary", {
      searchField: "title",
      filterFields: ["energyType", "lifecycleStatus", "country", "featured"],
    }),

  assetMetrics: defineTable({
    assetId: v.id("assets"),
    currentPowerOutputMw: v.optional(v.number()),
    dailyYieldMwh: v.optional(v.number()),
    annualCo2OffsetTons: v.optional(v.number()),
    homesPowered: v.optional(v.number()),
    fundingProgressPct: v.optional(v.number()),
    availableSharesPct: v.optional(v.number()),
    estimatedYearlyPayout: v.optional(v.number()),
    marketTrendTitle: v.optional(v.string()),
    marketTrendSummary: v.optional(v.string()),
    liveBadgeStatus: v.optional(v.string()),
    updatedAt: v.number(),
  }).index("by_asset", ["assetId"]),

  assetPerformanceSnapshots: defineTable({
    assetId: v.id("assets"),
    period: chartRange,
    bucketLabel: v.string(),
    timestamp: v.number(),
    productionValue: v.optional(v.number()),
    yieldValue: v.optional(v.number()),
    uptimePct: v.optional(v.number()),
    benchmarkDeltaPct: v.optional(v.number()),
  })
    .index("by_asset_period", ["assetId", "period"])
    .index("by_asset_timestamp", ["assetId", "timestamp"]),

  assetRoadmapMilestones: defineTable({
    assetId: v.id("assets"),
    phaseName: v.string(),
    phaseStatus: v.union(
      v.literal("completed"),
      v.literal("in_progress"),
      v.literal("upcoming"),
    ),
    completionPct: v.optional(v.number()),
    targetDateLabel: v.string(),
    sortOrder: v.number(),
  }).index("by_asset", ["assetId"]),

  assetTechnicalSpecs: defineTable({
    assetId: v.id("assets"),
    specKey: v.string(),
    specValue: v.string(),
    sortOrder: v.number(),
  }).index("by_asset", ["assetId"]),

  investmentReservations: defineTable({
    userId: v.id("users"),
    assetId: v.id("assets"),
    requestedAmount: v.number(),
    currency: v.string(),
    reservationStatus,
    sourceChannel: v.string(),
    createdAt: v.number(),
    expiresAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_asset", ["assetId"])
    .index("by_user_status", ["userId", "reservationStatus"]),

  portfolioHoldings: defineTable({
    userId: v.id("users"),
    assetId: v.id("assets"),
    investedPrincipal: v.number(),
    currentValue: v.number(),
    earningsToDate: v.number(),
    allocationPct: v.number(),
    holdingStatus,
  })
    .index("by_user", ["userId"])
    .index("by_user_asset", ["userId", "assetId"]),

  portfolioSnapshots: defineTable({
    userId: v.id("users"),
    bucketDate: v.string(),
    range: chartRange,
    netWorth: v.number(),
    totalEarnings: v.number(),
    carbonOffsetTons: v.number(),
    sustainabilityScore: v.string(),
    allocationSummary: v.array(
      v.object({
        label: v.string(),
        percentage: v.number(),
      }),
    ),
  })
    .index("by_user", ["userId"])
    .index("by_user_range", ["userId", "range"]),

  portfolioTransactions: defineTable({
    userId: v.id("users"),
    assetId: v.optional(v.id("assets")),
    transactionType: v.union(
      v.literal("distribution"),
      v.literal("reservation"),
      v.literal("investment"),
      v.literal("rebalance"),
    ),
    displayLabel: v.string(),
    energyType: v.optional(assetEnergyType),
    amount: v.number(),
    transactionDate: v.number(),
    transactionStatus,
  }).index("by_user_date", ["userId", "transactionDate"]),

  distributions: defineTable({
    userId: v.id("users"),
    assetId: v.id("assets"),
    expectedPayoutDate: v.number(),
    amount: v.number(),
    distributionStatus: v.union(
      v.literal("scheduled"),
      v.literal("processed"),
      v.literal("delayed"),
    ),
  }).index("by_user", ["userId"]),

  insightReports: defineTable({
    slug: v.string(),
    title: v.string(),
    category: reportCategory,
    teaser: v.string(),
    body: v.array(
      v.object({
        heading: v.string(),
        content: v.string(),
      }),
    ),
    relatedAssetIds: v.array(v.id("assets")),
    effectiveDate: v.number(),
    reportType: v.union(v.literal("report"), v.literal("forecast"), v.literal("brief")),
    ctaLabel: v.optional(v.string()),
    ctaUrl: v.optional(v.string()),
  })
    .index("by_slug", ["slug"])
    .index("by_category", ["category"]),

  analyticsSummaries: defineTable({
    scope: v.union(
      v.literal("user"),
      v.literal("portfolio"),
      v.literal("asset"),
      v.literal("marketplace"),
    ),
    scopeId: v.optional(v.string()),
    timeWindow: chartRange,
    headlineValue: v.string(),
    growthPct: v.optional(v.number()),
    mixBreakdown: v.array(
      v.object({
        label: v.string(),
        percentage: v.number(),
        colorToken: v.optional(v.string()),
      }),
    ),
    forecastBlocks: v.array(
      v.object({
        title: v.string(),
        value: v.string(),
        detail: v.string(),
      }),
    ),
  }).index("by_scope_window", ["scope", "timeWindow"]),

  notificationPreferences: defineTable({
    userId: v.id("users"),
    yieldAlerts: v.boolean(),
    volatilityPulse: v.boolean(),
    impactReports: v.boolean(),
    marketplaceAnnouncements: v.boolean(),
  }).index("by_user", ["userId"]),

  linkedFinancialNodes: defineTable({
    userId: v.id("users"),
    nodeType: financialNodeType,
    providerName: v.string(),
    maskedIdentifier: v.string(),
    status: financialNodeStatus,
    isPrimary: v.boolean(),
  }).index("by_user", ["userId"]),

  securitySettings: defineTable({
    userId: v.id("users"),
    twoFactorEnabled: v.boolean(),
    passwordUpdatedAt: v.optional(v.number()),
    encryptionStatus: v.union(v.literal("active"), v.literal("inactive")),
  }).index("by_user", ["userId"]),

  waitlistEntries: defineTable({
    userId: v.optional(v.id("users")),
    email: v.optional(v.string()),
    assetId: v.optional(v.id("assets")),
    source: v.string(),
    createdAt: v.number(),
  }).index("by_asset", ["assetId"]),
});
