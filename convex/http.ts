import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { api } from "./_generated/api";

const http = httpRouter();

function json(data: unknown, init?: ResponseInit) {
  return new Response(JSON.stringify(data, null, 2), {
    status: init?.status ?? 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...init?.headers,
    },
  });
}

http.route({
  path: "/api/assets",
  method: "GET",
  handler: httpAction(async (ctx, request) => {
    const url = new URL(request.url);
    const q = url.searchParams.get("q") ?? undefined;
    const type = url.searchParams.get("type") ?? undefined;
    const country = url.searchParams.get("country") ?? undefined;
    const featuredParam = url.searchParams.get("featured");
    const featuredOnly =
      featuredParam === "1" || featuredParam === "true" ? true : undefined;

    const energyType = type as
      | "solar"
      | "wind"
      | "hydro"
      | "storage"
      | "geothermal"
      | "tidal"
      | undefined;

    const data = q
      ? await ctx.runQuery(api.assets.searchAssets, {
          query: q,
          filters: {
            energyType,
            featuredOnly,
          },
        })
      : (
          await ctx.runQuery(api.assets.listMarketplace, {
            filters: {
              energyType,
              country,
              featuredOnly,
            },
            pagination: {
              cursor: null,
              numItems: 24,
            },
          })
        ).page;

    return json({
      ok: true,
      count: data.length,
      data,
    });
  }),
});

http.route({
  pathPrefix: "/api/assets/",
  method: "GET",
  handler: httpAction(async (ctx, request) => {
    const url = new URL(request.url);
    const prefix = "/api/assets/";
    const slug = decodeURIComponent(url.pathname.slice(prefix.length));

    if (!slug) {
      return json({ ok: false, error: "Asset slug is required." }, { status: 400 });
    }

    const asset = await ctx.runQuery(api.assets.getAssetOverview, { slug });
    if (!asset) {
      return json({ ok: false, error: "Asset not found." }, { status: 404 });
    }

    return json({
      ok: true,
      data: asset,
    });
  }),
});

http.route({
  pathPrefix: "/api/reports/",
  method: "GET",
  handler: httpAction(async (ctx, request) => {
    const url = new URL(request.url);
    const prefix = "/api/reports/";
    const slug = decodeURIComponent(url.pathname.slice(prefix.length));

    if (!slug) {
      return json({ ok: false, error: "Report slug is required." }, { status: 400 });
    }

    const report = await ctx.runQuery(api.insights.getReport, { slug });
    if (!report) {
      return json({ ok: false, error: "Report not found." }, { status: 404 });
    }

    return json({
      ok: true,
      data: report,
    });
  }),
});

export default http;
