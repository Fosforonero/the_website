import { AppLegalPage, appLegalMetadata } from "@/components/apps/legal-page";

export const revalidate = 86400; // 24h
export const metadata = appLegalMetadata("ghostlidar", "support", "it");

export default function Page() {
  return <AppLegalPage id="ghostlidar" kind="support" locale="it" />;
}
