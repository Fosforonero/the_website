import { AppPage, appMetadata } from "@/components/apps/app-page";

export const revalidate = 86400; // 24h
export const metadata = appMetadata("forma3d", "en");

export default function Page() {
  return <AppPage id="forma3d" locale="en" />;
}
