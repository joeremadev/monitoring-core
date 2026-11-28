/**
 * Reglas compartidas del panel de monitoreo.
 *
 * Este paquete no consulta nada: solo decide, a partir de números que cada app
 * ya midió, el porcentaje, el estado y la etiqueta que se muestra. Las apps
 * (MR Planning, MR Homes, Marius Petipa) mantienen sus propias consultas y su
 * UI; lo que se comparte es el criterio, para que un cambio de umbral o de
 * nombre se haga una sola vez.
 */

/** Porcentaje a partir del cual el estado es "atención". */
export const WARNING_PERCENT = 50;

/** Porcentaje a partir del cual el estado es "crítico". */
export const CRITICAL_PERCENT = 75;

/** Horas sin un backup verificado a partir de las cuales la tarjeta es crítica. */
export const BACKUP_MAX_AGE_HOURS = 36;

/** Horas sin un backup verificado a partir de las cuales la tarjeta avisa. */
export const BACKUP_WARNING_AGE_HOURS = 24;

/**
 * Nombres canónicos de los servicios. Si una app muestra un servicio nuevo,
 * el nombre va acá, no en la app.
 */
export const SERVICE_LABELS = Object.freeze({
  database: "Supabase",
  r2: "Cloudflare R2",
  resend: "Resend",
  backups: "Backups",
  maps: "Google Maps",
});

/**
 * Porcentaje de uso acotado a 0..100 y redondeado. Devuelve 0 si el límite no
 * es positivo o si algún valor no es finito, para que una barra nunca reciba
 * NaN.
 */
export function percentageOf(usage, limit) {
  if (!Number.isFinite(usage) || !Number.isFinite(limit) || limit <= 0) {
    return 0;
  }

  const percentage = Math.round((Math.max(usage, 0) / limit) * 100);
  return Math.min(100, Math.max(0, percentage));
}

/** Semáforo por porcentaje de uso. */
export function statusForPercentage(pct) {
  if (pct >= CRITICAL_PERCENT) return "critical";
  if (pct >= WARNING_PERCENT) return "warning";
  return "ok";
}

/** Detalle estándar de una tarjeta: "1,234 de 50,000 filas". */
export function formatDetail(usage, limit, unit, locale = "es-MX") {
  const formatter = new Intl.NumberFormat(locale);
  return `${formatter.format(usage)} de ${formatter.format(limit)} ${unit}`;
}

/**
 * Estado de la tarjeta de backups.
 *
 * "skipped" significa que la copia se subió pero nunca se restauró para
 * probarla, así que avisa en vez de pasar como normal.
 */
export function backupStatus(runStatus, ageHours) {
  if (runStatus === "failed") return "critical";
  if (runStatus === "skipped") return "warning";
  if (ageHours >= BACKUP_MAX_AGE_HOURS) return "critical";
  if (ageHours >= BACKUP_WARNING_AGE_HOURS) return "warning";
  return "ok";
}
