# monitoring-core

Reglas compartidas del panel de monitoreo de los proyectos de Ministerios de
Reconciliación. **No consulta datos**: recibe números que cada app ya midió y
decide porcentaje, estado y etiqueta.

## Instalación

```bash
npm install github:joeremadev/monitoring-core
```

## Uso

```ts
import {
  SERVICE_LABELS,
  backupStatus,
  formatDetail,
  percentageOf,
  statusForPercentage,
} from "@joeremadev/monitoring-core";

const pct = percentageOf(rows, 50_000);
const status = statusForPercentage(pct);
const detail = formatDetail(rows, 50_000, "filas");

const backup = backupStatus(lastRun.status, ageHours);
```

## Qué vive acá y qué no

| Acá | En cada app |
| --- | --- |
| Umbrales (50 % / 75 %, 36 h de backup) | Las consultas a la base |
| Nombres canónicos de los servicios | Los componentes de UI |
| `percentageOf`, `statusForPercentage`, `formatDetail`, `backupStatus` | La autenticación y el render |

Cambiar un umbral o una etiqueta se hace en este repo y las tres apps lo toman
al actualizar la dependencia.

## Tests

```bash
npm test
```
