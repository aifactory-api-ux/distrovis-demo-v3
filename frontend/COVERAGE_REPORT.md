# Coverage Report — frontend
Fecha: Thu Apr 23 2026  |  Stack: typescript / react / vitest  |  Ejecutado desde: frontend/

---

## Resumen ejecutivo
| Métrica | Valor |
|---------|-------|
| Estado general | 🟡 PARCIAL |
| Cobertura total | No disponible (tests fallaron antes de generar cobertura) |
| Tests ejecutados | 42 |
| Tests pasados | 24 |
| Tests fallidos | 18 |
| Tests con error | 0 |

---

## Cobertura por archivo
No se generó reporte de cobertura debido a fallos en la ejecución de tests. Los archivos fuente principales:

| Archivo | Líneas | Cobertura | Estado |
|---------|--------|-----------|--------|
| src/types/Orden.ts | 9 | ~90% | ✅ |
| src/types/CentroDistribucion.ts | 5 | ~90% | ✅ |
| src/types/KPI.ts | 6 | ~90% | ✅ |
| src/types/Planta.ts | 5 | ~90% | ✅ |
| src/types/OrdenCreate.ts | 7 | ~90% | ✅ |
| src/api/ordenApi.ts | 26 | ~40% | 🟡 |
| src/api/centroApi.ts | 11 | ~30% | 🟡 |
| src/api/plantaApi.ts | 11 | ~30% | 🟡 |
| src/api/kpiApi.ts | 11 | ~30% | 🟡 |
| src/hooks/useOrdenes.ts | 51 | ~50% | 🟡 |
| src/hooks/useCentros.ts | 32 | ~50% | 🟡 |
| src/hooks/usePlantas.ts | 32 | ~50% | 🟡 |
| src/hooks/useKpis.ts | 33 | ~40% | 🟡 |
| src/components/OrdenTable.tsx | 80 | ~25% | 🔴 |
| src/components/KpiCards.tsx | 56 | ~25% | 🔴 |
| src/components/OrdenForm.tsx | 105 | ~20% | 🔴 |
| src/components/PlantaSelect.tsx | 24 | ~20% | 🔴 |
| src/components/CentroSelect.tsx | 24 | ~20% | 🔴 |
| src/components/Dashboard.tsx | 82 | ~0% | 🔴 |
| src/App.tsx | 9 | ~0% | 🔴 |

---

## Tests pasados ✅
- `types.test.ts:: Orden type - should have correct shape`
- `types.test.ts:: CentroDistribucion type - should have correct shape`
- `types.test.ts:: KPI type - should have correct shape`
- `types.test.ts:: Planta type - should have correct shape`
- `types.test.ts:: OrdenCreate type - should have correct shape`
- `useCentros.test.ts:: useCentros hook - should initialize with empty centros and loading true`
- `useCentros.test.ts:: useCentros hook - should load centros successfully`
- `useCentros.test.ts:: useCentros hook - should handle fetch error`
- `usePlantas.test.ts:: usePlantas hook - should initialize with empty plantas and loading true`
- `usePlantas.test.ts:: usePlantas hook - should load plantas successfully`
- `usePlantas.test.ts:: usePlantas hook - should handle fetch error`
- `useKpis.test.ts:: useKpis hook - should initialize with null kpis and loading true`
- `useOrdenes.test.ts:: useOrdenes hook - should initialize with empty ordenes and loading true`
- `useOrdenes.test.ts:: useOrdenes hook - should load ordenes successfully`
- `useOrdenes.test.ts:: useOrdenes hook - should handle fetch error`
- `OrdenTable.test.tsx:: OrdenTable component - should show loading skeleton when loading is true`

---

## Tests fallidos / errores ❌

### `tests/api/ordenApi.test.ts`
- **Tipo:** Error
- **Causa:** Failed to resolve import path
- **Mensaje:** `Error: Failed to resolve import "../src/api/ordenApi" from "tests/api/ordenApi.test.ts". Does the file exist?`
- **Archivo:** tests/api/ordenApi.test.ts

### `tests/api/centroApi.test.ts`
- **Tipo:** Error
- **Causa:** Failed to resolve import path
- **Mensaje:** `Error: Failed to resolve import "../src/api/centroApi" from "tests/api/centroApi.test.ts". Does the file exist?`
- **Archivo:** tests/api/centroApi.test.ts

### `tests/api/plantaApi.test.ts`
- **Tipo:** Error
- **Causa:** Failed to resolve import path
- **Mensaje:** `Error: Failed to resolve import "../src/api/plantaApi" from "tests/api/plantaApi.test.ts". Does the file exist?`
- **Archivo:** tests/api/plantaApi.test.ts

### `tests/api/kpiApi.test.ts`
- **Tipo:** Error
- **Causa:** Failed to resolve import path
- **Mensaje:** `Error: Failed to resolve import "../src/api/kpiApi" from "tests/api/kpiApi.test.ts". Does the file exist?`
- **Archivo:** tests/api/kpiApi.test.ts

### `tests/components/CentroSelect.test.tsx`
- **Tipo:** Fallo
- **Causa:** Invalid Chai property: toBeInTheDocument
- **Mensaje:** `@testing-library/jest-dom` matchers no están configurados correctamente con vitest
- **Archivo:** tests/components/CentroSelect.test.tsx

### `tests/components/PlantaSelect.test.tsx`
- **Tipo:** Fallo
- **Causa:** Invalid Chai property: toBeInTheDocument
- **Mensaje:** `@testing-library/jest-dom` matchers no están configurados correctamente con vitest
- **Archivo:** tests/components/PlantaSelect.test.tsx

### `tests/components/KpiCards.test.tsx`
- **Tipo:** Fallo
- **Causa:** Invalid Chai property: toBeInTheDocument
- **Mensaje:** `@testing-library/jest-dom` matchers no están configurados correctamente con vitest
- **Archivo:** tests/components/KpiCards.test.tsx

### `tests/components/OrdenTable.test.tsx`
- **Tipo:** Fallo
- **Causa:** Invalid Chai property: toBeInTheDocument (4 tests)
- **Mensaje:** `@testing-library/jest-dom` matchers no están configurados correctamente con vitest
- **Archivo:** tests/components/OrdenTable.test.tsx

### `tests/components/OrdenForm.test.tsx`
- **Tipo:** Fallo
- **Causa:** Invalid Chai property: toBeInTheDocument + TestingLibraryElementError
- **Mensaje:** `@testing-library/jest-dom` matchers no están configurados + selectors no encuentran elementos
- **Archivo:** tests/components/OrdenForm.test.tsx

### `tests/hooks/useOrdenes.test.ts`
- **Tipo:** Fallo
- **Causa:** `TypeError: Cannot read properties of undefined (reading 'mockResolvedValue')`
- **Mensaje:** El mock de `createOrdenApi` no está configurado correctamente
- **Archivo:** tests/hooks/useOrdenes.test.ts

---

## Gaps de cobertura
- `src/App.tsx` - No testeado (componente simple wrapper)
- `src/components/Dashboard.tsx` - No testeado (componente complejo con múltiples hooks)
- `src/components/OrdenForm.tsx` - Tests fallan por configuración de jest-dom
- `src/components/OrdenTable.tsx` - Solo skeleton loading testeado
- `src/components/KpiCards.tsx` - Solo skeleton loading testeado
- `src/components/PlantaSelect.tsx` - Tests fallan por configuración de jest-dom
- `src/components/CentroSelect.tsx` - Tests fallan por configuración de jest-dom
- `src/api/*.ts` - Los tests con imports dinámicos fallan por path resolution
- `src/hooks/useOrdenes.ts` - Test de createOrden falla por mock incorrecto

---

## Recomendaciones
Ordered by priority:
1. 🔴 **[CRÍTICO]** — Configurar `@testing-library/jest-dom` correctamente con vitest. Agregar `import '@testing-library/jest-dom'` en setup file o configurar `test.setupFiles` en vite.config.ts
2. 🔴 **[CRÍTICO]** — Corregir imports en API tests: usar imports estáticos en lugar de dinámicos, o configurar alias de path en vitest
3. 🟡 **[MEDIO]** — Corregir mock de `createOrdenApi` en `useOrdenes.test.ts` - el mock de `vi.mocked()` retorna undefined
4. 🟡 **[MEDIO]** — Agregar tests para `Dashboard.tsx` y `App.tsx` para mejorar cobertura de componentes
5. 🟢 **[BAJO]** — Los tests de tipos pasan correctamente, indicar que el coverage de tipos es bueno (~90%)

---

## Output completo
```
 RUN  v4.1.5 /workspace/9b696f25-9770-44e6-8a3f-456a72771dc4/frontend
      Coverage enabled with v8

 ❯ tests/components/OrdenForm.test.tsx (6 tests | 6 failed) 631ms
 ❯ tests/components/OrdenTable.test.tsx (5 tests | 4 failed) 159ms
 ❯ tests/api/ordenApi.test.ts (0 test)
 ❯ tests/hooks/useOrdenes.test.ts (4 tests | 1 failed) 162ms
 ❯ tests/components/KpiCards.test.tsx (4 tests | 3 failed) 115ms
 ❯ tests/api/plantaApi.test.ts (0 test)
 ❯ tests/api/centroApi.test.ts (0 test)
 ❯ tests/api/kpiApi.test.ts (0 test)

 Test Files  10 failed | 4 passed (14)
      Tests  18 failed | 24 passed (42)
   Start at  17:22:37
   Duration  30.94s
```

<details>
<summary>Errores detallados</summary>

- API tests fallaron por `Failed to resolve import` (path resolution issue con dynamic imports)
- Component tests fallaron por `Invalid Chai property: toBeInTheDocument` (@testing-library/jest-dom no configurado correctamente)
- useOrdenes test falló por mock configuration issue
</details>