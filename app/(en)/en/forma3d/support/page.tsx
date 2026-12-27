import { AppLegalPage, appLegalMetadata } from "@/components/apps/legal-page";

export const revalidate = 86400; // 24h
export const metadata = appLegalMetadata("forma3d", "support", "en");

export default function Page() {
  return <AppLegalPage id="forma3d" kind="support" locale="en" />;
}
