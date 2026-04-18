import { redirect } from "next/navigation";
import { EmptyState } from "../../components/empty-state";
import { SiteShell } from "../../components/site-shell";
import {
  createFinancialNode,
  getSettingsPageData,
  updateNotificationPreferences,
  updateProfile,
} from "../../lib/convex";

export const dynamic = "force-dynamic";

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const status = await searchParams;
  const data = await getSettingsPageData().catch(() => null);

  if (!data?.profile || !data.notifications) {
    return (
      <SiteShell active="settings" title="Settings" subtitle="Account configuration">
        <EmptyState
          title="Settings are unavailable"
          description="The account configuration query needs either authenticated access or the local demo fallback user."
        />
      </SiteShell>
    );
  }

  async function saveProfile(formData: FormData) {
    "use server";
    await updateProfile({
      legalName: String(formData.get("legalName") ?? ""),
      residencyCountry: String(formData.get("residencyCountry") ?? ""),
      riskProfile: String(formData.get("riskProfile") ?? ""),
      publicProfile: formData.get("publicProfile") === "on",
    });
    redirect("/settings?saved=profile");
  }

  async function savePreferences(formData: FormData) {
    "use server";
    await updateNotificationPreferences({
      yieldAlerts: formData.get("yieldAlerts") === "on",
      volatilityPulse: formData.get("volatilityPulse") === "on",
      impactReports: formData.get("impactReports") === "on",
      marketplaceAnnouncements: formData.get("marketplaceAnnouncements") === "on",
    });
    redirect("/settings?saved=notifications");
  }

  async function addFinancialNode(formData: FormData) {
    "use server";
    await createFinancialNode({
      nodeType: String(formData.get("nodeType")) as "bank" | "wallet",
      providerName: String(formData.get("providerName") ?? ""),
      maskedIdentifier: String(formData.get("maskedIdentifier") ?? ""),
    });
    redirect("/settings?saved=node");
  }

  return (
    <SiteShell active="settings" title="Settings" subtitle="Account configuration">
      {status.saved ? <p className="feedback success">Saved {status.saved} changes.</p> : null}

      <section className="grid grid--two">
        <form action={saveProfile} className="panel form-panel">
          <h2>Identity matrix</h2>
          <label>
            Legal name
            <input name="legalName" defaultValue={data.profile.legalName} />
          </label>
          <label>
            Residency country
            <input name="residencyCountry" defaultValue={data.profile.residencyCountry ?? ""} />
          </label>
          <label>
            Risk profile
            <input name="riskProfile" defaultValue={data.profile.riskProfile ?? ""} />
          </label>
          <label className="checkbox-inline">
            <input type="checkbox" name="publicProfile" defaultChecked={data.profile.publicProfile} />
            Public profile
          </label>
          <button className="button button--primary" type="submit">
            Save profile
          </button>
        </form>

        <article className="panel">
          <h2>Security protocols</h2>
          <div className="settings-stack">
            <div>
              <span>Two-factor auth</span>
              <strong>{data.security?.twoFactorEnabled ? "Enabled" : "Disabled"}</strong>
            </div>
            <div>
              <span>Encryption</span>
              <strong>{data.security?.encryptionStatus ?? "Unknown"}</strong>
            </div>
          </div>
        </article>
      </section>

      <section className="grid grid--two">
        <form action={savePreferences} className="panel form-panel">
          <h2>Communication matrix</h2>
          <label className="checkbox-inline">
            <input type="checkbox" name="yieldAlerts" defaultChecked={data.notifications.yieldAlerts} />
            Yield performance alerts
          </label>
          <label className="checkbox-inline">
            <input type="checkbox" name="volatilityPulse" defaultChecked={data.notifications.volatilityPulse} />
            Market volatility pulse
          </label>
          <label className="checkbox-inline">
            <input type="checkbox" name="impactReports" defaultChecked={data.notifications.impactReports} />
            Impact milestone reports
          </label>
          <label className="checkbox-inline">
            <input
              type="checkbox"
              name="marketplaceAnnouncements"
              defaultChecked={data.notifications.marketplaceAnnouncements}
            />
            Marketplace announcements
          </label>
          <button className="button button--primary" type="submit">
            Save preferences
          </button>
        </form>

        <form action={addFinancialNode} className="panel form-panel">
          <h2>Add financial node</h2>
          <label>
            Node type
            <select name="nodeType" defaultValue="bank">
              <option value="bank">Bank</option>
              <option value="wallet">Wallet</option>
            </select>
          </label>
          <label>
            Provider
            <input name="providerName" placeholder="Volt Reserve Bank" />
          </label>
          <label>
            Masked identifier
            <input name="maskedIdentifier" placeholder="Checking •••• 8821" />
          </label>
          <button className="button button--secondary" type="submit">
            Add placeholder node
          </button>
        </form>
      </section>

      <section className="panel">
        <h2>Financial nodes</h2>
        <div className="table-shell">
          <table>
            <thead>
              <tr>
                <th>Provider</th>
                <th>Type</th>
                <th>Status</th>
                <th>Identifier</th>
                <th>Primary</th>
              </tr>
            </thead>
            <tbody>
              {data.financialNodes.map((node) => (
                <tr key={node._id}>
                  <td>{node.providerName}</td>
                  <td>{node.nodeType}</td>
                  <td>{node.status}</td>
                  <td>{node.maskedIdentifier}</td>
                  <td>{node.isPrimary ? "Yes" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </SiteShell>
  );
}
