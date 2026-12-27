import { AppPage, appMetadata } from "@/components/apps/app-page";

export const revalidate = 86400; // 24h
export const metadata = appMetadata("ghostlidar", "it");

export default function Page() {
  return <AppPage id="ghostlidar" locale="it" />;
}
