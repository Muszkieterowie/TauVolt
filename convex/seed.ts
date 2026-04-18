import { mutation } from "./_generated/server";

async function clearTable(ctx: any, tableName: any) {
  const rows = await ctx.db.query(tableName).collect();
  await Promise.all(rows.map((row: { _id: string }) => ctx.db.delete(row._id)));
}

export const seedDemoData = mutation({
  args: {},
  handler: async (ctx) => {
    const tables = [
      "waitlistEntries",
      "securitySettings",
      "linkedFinancialNodes",
      "notificationPreferences",
      "analyticsSummaries",
      "insightReports",
      "distributions",
      "portfolioTransactions",
      "portfolioSnapshots",
      "portfolioHoldings",
      "investmentReservations",
      "assetTechnicalSpecs",
      "assetRoadmapMilestones",
      "assetPerformanceSnapshots",
      "assetMetrics",
      "assets",
      "userProfiles",
      "users",
    ] as const;

    for (const tableName of tables) {
      await clearTable(ctx, tableName);
    }

    const userId = await ctx.db.insert("users", {
      email: "alexander.vance@tauvolt.app",
      displayName: "Alexander Vance",
      avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
      authIdentityId: "seed-demo-user",
      accountStatus: "active",
    });

    await ctx.db.insert("userProfiles", {
      userId,
      legalName: "Alexander Vance",
      publicProfile: true,
      onboardingStatus: "completed",
      residencyCountry: "Poland",
      riskProfile: "balanced-growth",
      completedSteps: ["profile", "identity", "risk", "funding"],
    });

    const heliosId = await ctx.db.insert("assets", {
      title: "Helios II Solar Plaza",
      slug: "helios-ii-solar-plaza",
      summary: "High-efficiency solar generation in Andalusia with strong yield visibility.",
      description:
        "Expanding high-efficiency photovoltaic capacity in the Andalusian desert, driving sustainable yield for the European energy grid.",
      energyType: "solar",
      lifecycleStatus: "operational",
      sustainabilityRating: "AAA",
      locationLabel: "Andalusia, Spain",
      country: "Spain",
      region: "Andalusia",
      latitude: 37.38,
      longitude: -5.98,
      heroImageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276",
      galleryImageUrls: [
        "https://images.unsplash.com/photo-1509391366360-2e959784a276",
      ],
      minInvestment: 15000,
      capacityMw: 450,
      targetRoiPct: 12.4,
      projectedApyPct: 8.42,
      investmentAvailabilityPct: 18.5,
      availableSharesPct: 18.5,
      estimatedYearlyPayout: 1860,
      ratingLabel: "AAA",
      featured: true,
      waitlistOpen: false,
    });

    const boreasId = await ctx.db.insert("assets", {
      title: "Boreas Wind Farm",
      slug: "boreas-wind-farm",
      summary: "North Sea offshore wind exposure focused on stable infrastructure returns.",
      description: "A mature offshore wind farm with institutional-grade monitoring.",
      energyType: "wind",
      lifecycleStatus: "funding",
      sustainabilityRating: "AA+",
      locationLabel: "North Sea, UK",
      country: "United Kingdom",
      region: "North Sea",
      latitude: 57.0,
      longitude: 1.2,
      heroImageUrl: "https://images.unsplash.com/photo-1466611653911-95081537e5b7",
      galleryImageUrls: [
        "https://images.unsplash.com/photo-1466611653911-95081537e5b7",
      ],
      minInvestment: 25000,
      capacityMw: 300,
      targetRoiPct: 9.8,
      projectedApyPct: 7.1,
      investmentAvailabilityPct: 41,
      availableSharesPct: 41,
      estimatedYearlyPayout: 1250,
      ratingLabel: "AA+",
      featured: true,
      waitlistOpen: false,
    });

    const gridScaleId = await ctx.db.insert("assets", {
      title: "GridScale Battery",
      slug: "gridscale-battery",
      summary: "Grid-balancing battery infrastructure positioned for storage demand growth.",
      description: "Utility-scale battery storage serving peak load balancing in Texas.",
      energyType: "storage",
      lifecycleStatus: "funding",
      sustainabilityRating: "B+",
      locationLabel: "Texas, USA",
      country: "USA",
      region: "Texas",
      heroImageUrl: "https://images.unsplash.com/photo-1565610222536-ef125c59da2d",
      galleryImageUrls: [
        "https://images.unsplash.com/photo-1565610222536-ef125c59da2d",
      ],
      minInvestment: 10000,
      capacityMw: 120,
      targetRoiPct: 14.1,
      projectedApyPct: 9.2,
      investmentAvailabilityPct: 62,
      availableSharesPct: 62,
      estimatedYearlyPayout: 1420,
      ratingLabel: "B+",
      featured: true,
      waitlistOpen: false,
    });

    const oceanId = await ctx.db.insert("assets", {
      title: "Ocean Kinetic",
      slug: "ocean-kinetic",
      summary: "Upcoming tidal pool release with waitlist access.",
      description: "Priority-access tidal energy pool opening in Q3 2024.",
      energyType: "tidal",
      lifecycleStatus: "coming_soon",
      sustainabilityRating: "AA",
      locationLabel: "Atlantic Coast, Portugal",
      country: "Portugal",
      region: "Atlantic Coast",
      heroImageUrl: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
      galleryImageUrls: [
        "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
      ],
      minInvestment: 5000,
      capacityMw: 95,
      targetRoiPct: 11.2,
      projectedApyPct: 7.8,
      investmentAvailabilityPct: 100,
      availableSharesPct: 100,
      estimatedYearlyPayout: 0,
      ratingLabel: "AA",
      featured: true,
      waitlistOpen: true,
    });

    await ctx.db.insert("assetMetrics", {
      assetId: heliosId,
      currentPowerOutputMw: 42.8,
      dailyYieldMwh: 312.4,
      annualCo2OffsetTons: 14200,
      homesPowered: 115000,
      fundingProgressPct: 81.5,
      availableSharesPct: 18.5,
      estimatedYearlyPayout: 1860,
      marketTrendTitle: "Solar values in Andalusia rose 8% in Q4.",
      marketTrendSummary: "Grid upgrades improved net yield and pricing confidence.",
      liveBadgeStatus: "operational",
      updatedAt: Date.now(),
    });

    const heliosSeries: Array<{ month: string; value: number }> = [
      { month: "JAN", value: 170 },
      { month: "FEB", value: 210 },
      { month: "MAR", value: 195 },
      { month: "APR", value: 248 },
      { month: "MAY", value: 265 },
      { month: "JUN", value: 301 },
      { month: "JUL", value: 328 },
      { month: "AUG", value: 287 },
      { month: "SEP", value: 226 },
    ];

    for (const [index, entry] of heliosSeries.entries()) {
      await ctx.db.insert("assetPerformanceSnapshots", {
        assetId: heliosId,
        period: "1Y",
        bucketLabel: entry.month,
        timestamp: Date.UTC(2024, index, 1),
        productionValue: entry.value,
        yieldValue: entry.value * 320,
        uptimePct: 98 - index * 0.2,
        benchmarkDeltaPct: 1.2,
      });
    }

    const shortTermSeries = [
      { period: "1W" as const, labels: ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"], base: 38 },
      { period: "1M" as const, labels: ["W1", "W2", "W3", "W4"], base: 210 },
      { period: "ALL" as const, labels: ["2021", "2022", "2023", "2024"], base: 890 },
    ];

    for (const series of shortTermSeries) {
      for (const [index, label] of series.labels.entries()) {
        const value = series.base + index * 14 + (series.period === "1W" ? index * 2 : index * 20);
        await ctx.db.insert("assetPerformanceSnapshots", {
          assetId: heliosId,
          period: series.period,
          bucketLabel: label,
          timestamp: Date.UTC(2024, index, index + 1),
          productionValue: value,
          yieldValue: value * 320,
          uptimePct: 96 + index * 0.4,
          benchmarkDeltaPct: 1 + index * 0.1,
        });
      }
    }

    await Promise.all([
      ctx.db.insert("assetRoadmapMilestones", {
        assetId: heliosId,
        phaseName: "Phase I: Land Acquisition",
        phaseStatus: "completed",
        completionPct: 100,
        targetDateLabel: "Completed Q1 2024",
        sortOrder: 1,
      }),
      ctx.db.insert("assetRoadmapMilestones", {
        assetId: heliosId,
        phaseName: "Phase II: Infrastructure Dev",
        phaseStatus: "in_progress",
        completionPct: 82,
        targetDateLabel: "In Progress",
        sortOrder: 2,
      }),
      ctx.db.insert("assetRoadmapMilestones", {
        assetId: heliosId,
        phaseName: "Phase III: Grid Connection",
        phaseStatus: "upcoming",
        completionPct: 0,
        targetDateLabel: "Estimated Q4 2024",
        sortOrder: 3,
      }),
      ctx.db.insert("assetTechnicalSpecs", {
        assetId: heliosId,
        specKey: "PV Panel Type",
        specValue: "Monocrystalline N-Type",
        sortOrder: 1,
      }),
      ctx.db.insert("assetTechnicalSpecs", {
        assetId: heliosId,
        specKey: "Inverter Efficiency",
        specValue: "98.4% Peak",
        sortOrder: 2,
      }),
      ctx.db.insert("assetTechnicalSpecs", {
        assetId: heliosId,
        specKey: "Grid Connection",
        specValue: "400kV Substation",
        sortOrder: 3,
      }),
      ctx.db.insert("assetTechnicalSpecs", {
        assetId: heliosId,
        specKey: "Land Area",
        specValue: "1,200 Hectares",
        sortOrder: 4,
      }),
    ]);

    await ctx.db.insert("investmentReservations", {
      userId,
      assetId: heliosId,
      requestedAmount: 20000,
      currency: "EUR",
      reservationStatus: "active",
      sourceChannel: "seed",
      createdAt: Date.now() - 1000 * 60 * 60 * 24,
      expiresAt: Date.now() + 1000 * 60 * 60 * 24 * 6,
    });

    await Promise.all([
      ctx.db.insert("portfolioHoldings", {
        userId,
        assetId: heliosId,
        investedPrincipal: 55000,
        currentValue: 64820,
        earningsToDate: 842.1,
        allocationPct: 42,
        holdingStatus: "active",
      }),
      ctx.db.insert("portfolioHoldings", {
        userId,
        assetId: boreasId,
        investedPrincipal: 42000,
        currentValue: 48710,
        earningsToDate: 1120.45,
        allocationPct: 35,
        holdingStatus: "active",
      }),
      ctx.db.insert("portfolioHoldings", {
        userId,
        assetId: gridScaleId,
        investedPrincipal: 31000,
        currentValue: 33720,
        earningsToDate: 560,
        allocationPct: 23,
        holdingStatus: "pending",
      }),
    ]);

    for (const [index, value] of [1021400, 1081200, 1058800, 1130200, 1181400, 1248390].entries()) {
      await ctx.db.insert("portfolioSnapshots", {
        userId,
        bucketDate: `2024-${String(index + 4).padStart(2, "0")}-01`,
        range: "1Y",
        netWorth: value,
        totalEarnings: 142029,
        carbonOffsetTons: 1420,
        sustainabilityScore: "AAA",
        allocationSummary: [
          { label: "Solar Photovoltaic", percentage: 42 },
          { label: "Wind Farms", percentage: 35 },
          { label: "Hydroelectric", percentage: 23 },
        ],
      });
    }

    await Promise.all([
      ctx.db.insert("portfolioTransactions", {
        userId,
        assetId: heliosId,
        transactionType: "distribution",
        displayLabel: "Helios Array Prime",
        energyType: "solar",
        amount: 842.1,
        transactionDate: Date.UTC(2024, 8, 18),
        transactionStatus: "processed",
      }),
      ctx.db.insert("portfolioTransactions", {
        userId,
        assetId: boreasId,
        transactionType: "distribution",
        displayLabel: "Aeolus North Wind",
        energyType: "wind",
        amount: 1120.45,
        transactionDate: Date.UTC(2024, 8, 12),
        transactionStatus: "processed",
      }),
      ctx.db.insert("portfolioTransactions", {
        userId,
        assetId: gridScaleId,
        transactionType: "distribution",
        displayLabel: "Cataract Falls Hydro",
        energyType: "hydro",
        amount: 560,
        transactionDate: Date.UTC(2024, 8, 5),
        transactionStatus: "pending",
      }),
      ctx.db.insert("distributions", {
        userId,
        assetId: heliosId,
        expectedPayoutDate: Date.UTC(2024, 9, 24),
        amount: 4280,
        distributionStatus: "scheduled",
      }),
    ]);

    await Promise.all([
      ctx.db.insert("insightReports", {
        slug: "projected-year-end-yield",
        title: "Projected Year-End Yield",
        category: "forecast",
        teaser: "Seasonal volatility and grid pricing point to stronger dividend payouts.",
        body: [
          {
            heading: "Yield Outlook",
            content:
              "Based on historical seasonal volatility and current grid pricing trends, we anticipate a 15.2% growth in dividend payouts.",
          },
        ],
        relatedAssetIds: [heliosId, boreasId],
        effectiveDate: Date.UTC(2024, 8, 1),
        reportType: "forecast",
        ctaLabel: "View Full Forecast",
        ctaUrl: "/reports/projected-year-end-yield",
      }),
      ctx.db.insert("insightReports", {
        slug: "market-insight-regulatory-shift",
        title: "Market Insight: Regulatory Shift",
        category: "regulation",
        teaser: "Tax incentives are boosting renewable installations while cutting grid-loss risk.",
        body: [
          {
            heading: "Tax Credit Increase",
            content: "New legislation boosts subsidy for wind installations over 1MW by 40%.",
          },
          {
            heading: "Grid Loss Reduction",
            content:
              "Infrastructure upgrades in the EU cluster are projected to reduce grid loss by 12%.",
          },
        ],
        relatedAssetIds: [heliosId, boreasId, gridScaleId],
        effectiveDate: Date.UTC(2024, 8, 15),
        reportType: "brief",
        ctaLabel: "Open Report",
        ctaUrl: "/reports/market-insight-regulatory-shift",
      }),
      ctx.db.insert("insightReports", {
        slug: "portfolio-impact-quarterly-update",
        title: "Portfolio Impact Quarterly Update",
        category: "impact",
        teaser: "Carbon offset performance and homes-powered milestones across the active asset mix.",
        body: [
          {
            heading: "Impact Momentum",
            content:
              "Portfolio-linked energy generation offset 1,420 tons of CO2 this quarter and increased homes-powered coverage across the active solar and wind mix.",
          },
        ],
        relatedAssetIds: [heliosId, boreasId, gridScaleId],
        effectiveDate: Date.UTC(2024, 8, 20),
        reportType: "report",
        ctaLabel: "Review Impact Report",
        ctaUrl: "/reports/portfolio-impact-quarterly-update",
      }),
      ctx.db.insert("insightReports", {
        slug: "marketplace-solar-demand-brief",
        title: "Marketplace Solar Demand Brief",
        category: "market",
        teaser: "Retail appetite remains strongest for solar assets with visible yield and clear ESG framing.",
        body: [
          {
            heading: "Demand Signal",
            content:
              "Featured solar assets continue to outperform other marketplace categories in click-through and reservation intent.",
          },
        ],
        relatedAssetIds: [heliosId],
        effectiveDate: Date.UTC(2024, 8, 22),
        reportType: "brief",
        ctaLabel: "Read Demand Brief",
        ctaUrl: "/reports/marketplace-solar-demand-brief",
      }),
    ]);

    await Promise.all([
      ctx.db.insert("analyticsSummaries", {
        scope: "portfolio",
        scopeId: userId,
        timeWindow: "1Y",
        headlineValue: "$1,284,092.40",
        growthPct: 12.4,
        mixBreakdown: [
          { label: "Solar Photovoltaic", percentage: 42, colorToken: "primary" },
          { label: "Wind Farms", percentage: 35, colorToken: "tertiary" },
          { label: "Hydroelectric", percentage: 23, colorToken: "accent" },
        ],
        forecastBlocks: [
          {
            title: "Next Dividend",
            value: "$4,280",
            detail: "Expected Oct 24, 2024",
          },
        ],
      }),
      ctx.db.insert("analyticsSummaries", {
        scope: "asset",
        scopeId: heliosId,
        timeWindow: "1M",
        headlineValue: "1.24 GWh",
        growthPct: 12.4,
        mixBreakdown: [
          { label: "Solar Photovoltaic", percentage: 62, colorToken: "primary" },
          { label: "Wind Turbines", percentage: 28, colorToken: "tertiary" },
          { label: "Storage/Grid", percentage: 10, colorToken: "muted" },
        ],
        forecastBlocks: [
          {
            title: "Projected Yield",
            value: "$1.42M",
            detail: "Projected year-end yield from portfolio reports.",
          },
        ],
      }),
    ]);

    await Promise.all([
      ctx.db.insert("notificationPreferences", {
        userId,
        yieldAlerts: true,
        volatilityPulse: false,
        impactReports: true,
        marketplaceAnnouncements: true,
      }),
      ctx.db.insert("linkedFinancialNodes", {
        userId,
        nodeType: "bank",
        providerName: "Global Reserve Institutional",
        maskedIdentifier: "Checking •••• 8821",
        status: "verified",
        isPrimary: false,
      }),
      ctx.db.insert("linkedFinancialNodes", {
        userId,
        nodeType: "wallet",
        providerName: "Volt Custody Wallet",
        maskedIdentifier: "0x71C...4e31",
        status: "verified",
        isPrimary: true,
      }),
      ctx.db.insert("securitySettings", {
        userId,
        twoFactorEnabled: true,
        passwordUpdatedAt: Date.now() - 1000 * 60 * 60 * 24 * 42,
        encryptionStatus: "active",
      }),
      ctx.db.insert("waitlistEntries", {
        userId,
        assetId: oceanId,
        source: "priority_access",
        createdAt: Date.now() - 1000 * 60 * 60 * 24 * 12,
      }),
    ]);

    return {
      ok: true,
      userId,
      assetIds: [heliosId, boreasId, gridScaleId, oceanId],
    };
  },
});
