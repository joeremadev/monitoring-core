export type MonitoringStatus = "ok" | "warning" | "critical";

export declare const WARNING_PERCENT: 50;
export declare const CRITICAL_PERCENT: 75;
export declare const BACKUP_MAX_AGE_HOURS: 36;
export declare const BACKUP_WARNING_AGE_HOURS: 24;

export declare const SERVICE_LABELS: Readonly<{
  database: "Supabase";
  r2: "Cloudflare R2";
  resend: "Resend";
  backups: "Backups";
  maps: "Google Maps";
}>;

export declare function percentageOf(usage: number, limit: number): number;

export declare function statusForPercentage(pct: number): MonitoringStatus;

export declare function formatDetail(
  usage: number,
  limit: number,
  unit: string,
  locale?: string
): string;

export declare function backupStatus(
  runStatus: string,
  ageHours: number
): MonitoringStatus;
