import { forma3d } from "./forma3d";
import { ghostlidar } from "./ghostlidar";
import type { AppId, AppInfo } from "./types";

export * from "./types";
export const apps: Record<AppId, AppInfo> = { ghostlidar, forma3d };
export const isLive = (a: AppInfo) => Boolean(a.stores.apple || a.stores.google);
