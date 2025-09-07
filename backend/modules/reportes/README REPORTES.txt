# 📊 Módulo REPORTES

## 📌 Descripción

El módulo `reportes` genera salidas en distintos formatos (Excel, PDF, gráficos) basados en las lecturas de contadores. Su propósito es dar visibilidad total al administrador sobre el rendimiento de los fontaneros, el estado de los contadores y la evolución del consumo.

Este módulo permite análisis operativo, auditoría técnica y exportaciones para respaldo físico o presentación externa.

---

## 📁 Estructura del módulo


backend/modules/reportes/
├── reportes.routes.js # Rutas HTTP para exportaciones
├── reportes.controller.js # Lógica de generación de reportes
└── reportes.utils.js # Funciones auxiliares (formato, filtros)



---

## 📄 Tipos de reportes

| Tipo        | Descripción                                               | Formato    |
|-------------|-----------------------------------------------------------|------------|
| Lecturas    | Listado de lecturas por usuario, fecha o contador         | Excel, PDF |
| KPIs        | Promedios, errores detectados, tiempo por lectura         | HTML (gráficos) |
| Mapas       | Visualización de lecturas geolocalizadas                  | Mapa en frontend |
| Anomalías   | Lecturas con observaciones o estado especial              | Excel, PDF |
| Historial   | Trazabilidad completa de un contador o usuario            | PDF        |

---

## 🧩 Funcionalidades clave

- Generación de reportes filtrados (por fechas, usuario, zona, estado)
- Exportación directa a PDF o Excel
- Visualización dinámica con gráficas (`Chart.js`)
- Descarga por botón o programación futura (cronjobs)
- Integración con módulo de `lecturas` y `logs`

---

## 🧾 Ejemplo de rutas API

| Método | Ruta                        | Descripción                             |
|--------|-----------------------------|-----------------------------------------|
| GET    | `/api/reportes/lecturas`    | Genera un Excel con lecturas filtradas  |
| GET    | `/api/reportes/anomalias`   | PDF de lecturas con observaciones       |
| GET    | `/api/reportes/dashboard`   | Devuelve KPIs para panel admin          |

---

## 📂 Tecnologías utilizadas

- `xlsx` (SheetJS) → Exportar datos a Excel
- `jspdf` + `autotable` → Generar PDFs estilizados
- `Chart.js` → Mostrar KPIs y estadísticas visuales
- `Leaflet.js` → Mapa interactivo para geolocalización

---

## 📈 Ejemplos de KPIs generados

- Total de lecturas tomadas por fontanero
- Tiempo promedio por lectura
- Porcentaje de lecturas con anomalías
- Zonas con más consumo
- Contadores con valores atípicos

---

## 📌 Ejemplo de JSON de reporte

```json
{
  "desde": "2025-05-01",
  "hasta": "2025-05-10",
  "lecturas": 426,
  "anomalías": 18,
  "tiempo_promedio": "3.8 min",
  "usuarios": [
    { "nombre": "Marvin", "total": 112 },
    { "nombre": "Ana", "total": 91 }
  ]
}


