# Fundamentos de Programación - Producto de Unidad 3 (Producto Final)

**Plantilla-ejemplo del producto.** La estructura es exigible; el contenido de `market` (inventario de una tienda de barrio) es el ejemplo, y cada equipo lo reemplaza por el de su problema ([brief](brief.md)).

## Producto

**Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.**

Aplicación CLI para atender una necesidad acotada de una microempresa, actividad productiva, entorno universitario o comunidad. Consolida los aprendizajes de las unidades anteriores, presenta resultados por consola e incorpora persistencia básica por reemplazo completo del archivo, sin exigir bases de datos, exportaciones ni la incorporación artificial de todas las estructuras estudiadas. La solución se desarrolla en equipo y se sustenta con una demostración grupal y una defensa individual.

## 1. Componentes del producto

**Tabla 1. Componentes mínimos**

| Componente | Rol | Sesión |
|---|---|---|
| Especificación | Documento `ESPECIFICACION.md`: problema, beneficiarios, alcance y criterios de aceptación; preparado desde el [brief técnico](brief.md) del equipo. | S15 (brief: S13) |
| Arreglos consolidados | Arreglos trabajados en la Unidad II, con uso justificado; no se exigen arreglos multidimensionales ni paralelos. | U2 (S6-S11) |
| Estructura dinámica lineal | Al menos una lista, pila o cola integrada y justificada; no se admite la incorporación artificial. | S13 |
| Práctica de árboles y grafos | Práctica guiada con evidencia de comprensión; integración opcional solo cuando aporte valor al caso. | S14 |
| Flujo principal | Menú, validaciones, gestión en memoria, búsqueda, ordenamiento, procesamiento, carga inicial y guardado completo. | S6-S11, S15 |
| Verificación manual y documentación | Verificación manual con casos válidos, inválidos y de borde; `README.md` y `ESPECIFICACION.md` alineados con el producto. | S15, S16 |

**Figura 1. Producto de la unidad completo**

```mermaid
flowchart TB
    N0["Especificación del problema"]
    N1["Estructuras: arreglos y dinámica lineal justificada"]
    N2["Flujo principal integrado"]
    N3["Solución CLI sustentada"]
    N0 --> N1 --> N2 --> N3
```

El producto final **no exige** bases de datos, exportaciones, pruebas automáticas obligatorias ni la incorporación artificial de todas las estructuras estudiadas: cada estructura se elige porque el problema la necesita. La integración de árboles y grafos es opcional y se evalúa mediante la práctica guiada.

## 2. Rúbrica de evaluación

**Tabla 2. Rúbrica de evaluación (criterios cita literal del sílabo 2027-1)**

| Criterio | Peso | CE / Nivel | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Calificación obtenida |
|---|---:|---|---|---|---|---|---:|
| 1) Delimitación de un problema real, identificación de beneficiarios y coherencia de la solución propuesta. | 20% | CE023-N1 | Problema acotado, beneficiarios identificados y solución coherente, con especificación escrita. | Problema y beneficiarios claros con una especificación incompleta. | Problema difuso o solución poco coherente con él. | No delimita el problema. | |
| 2) Funcionamiento del flujo principal: menú, validaciones, operaciones de gestión en memoria, búsqueda, ordenamiento, procesamiento de datos, carga inicial y guardado completo del estado. | 20% | CE023-N1 | El flujo completo funciona: menú, validaciones, gestión, búsqueda, ordenamiento, procesamiento, carga y guardado. | Funciona con una operación defectuosa. | Funciona solo en algunas operaciones. | No hay un flujo funcional. | |
| 3) Uso justificado de arreglos y de al menos una estructura dinámica lineal. Cuando el problema no requiera alguna de ellas en el flujo principal, se evidencia en un módulo del proyecto integrador y se justifica la decisión; no se admite la incorporación artificial. La integración de árboles y grafos es opcional y se evalúa mediante la práctica guiada. | 20% | CE023-N1 | Arreglos consolidados y al menos una dinámica lineal con justificación clara; sin incorporación artificial; práctica guiada de S14 evidenciada. | Estructuras correctas con justificación parcial. | Estructuras elegidas sin explicar el motivo o con incorporación artificial. | No usa las estructuras pedidas. | |
| 4) Evidencia de comprensión de árboles y grafos mediante una práctica guiada; su integración al producto solo se exige cuando aporte valor al caso. | 20% | CE023-N1 | Práctica guiada ejecutada y explicada, con decisión justificada de integrar o no. | Práctica correcta con explicación parcial. | Práctica incompleta o sin decisión. | No presenta la práctica. | |
| 5) Demostración técnica y defensa individual: entradas inválidas, casos límite, impacto de la solución y autoría. | 20% | CE023-N1 | Demostración con entradas inválidas y casos límite sin fallas; sustenta el impacto y la autoría con claridad. | Demostración correcta; sustentación con detalles menores de claridad. | Demostración parcial o sustentación con dificultad. | No demuestra ni sustenta. | |

Nota final = suma de (`Peso` / 100 × `Puntos de la calificación obtenida`) = ____ / 20.

**Defensa individual (20% dentro de la rúbrica):** la sustentación combina una demostración grupal y una defensa individual del aporte de cada integrante; esta defensa califica la competencia específica **CE023** y NO incluye la competencia general. La **ECG Servicio y Misión** se evalúa individualmente en la [S16](../sesiones/S16_Continuacion_Evaluacion.md) con **rúbrica específica** (10%) y **no se pondera aquí**.

**Tabla 3. Subaspectos de la sustentación**

| Subaspecto | Qué observa |
|---|---|
| 1. Aporte individual | El estudiante demuestra lo que construyó. |
| 2. Comunicación y orden | Claridad, estructura, tiempo y lenguaje técnico. |
| 3. Presentación personal y actitud | Puntualidad, vestimenta adecuada y actitud profesional. |
| 4. Repositorio y estándares | Topics académicos, organización y commits ([guía](index.md)). |
| 5. MkDocs o equivalente | Documentación publicada, navegable y alineada. |
| 6. Pitch o demo ejecutiva | Introducción breve del producto y su avance. |

## 3. Trazabilidad

Los criterios 1 a 5 de la Tabla 2 son **cita literal de los criterios de evaluación del producto de la Unidad III del sílabo 2027-1**. La defensa individual del 20% forma parte de la rúbrica de cada producto y **califica CE023**; la competencia general **Servicio y Misión** se evalúa **individualmente en la [S16](../sesiones/S16_Continuacion_Evaluacion.md) con rúbrica específica (10%)** y **no se vuelve a ponderar dentro de esta rúbrica de producto**. El producto final se evalúa en la [S15](../sesiones/S15_Integracion_Solucion_CLI.md) y, para quienes lo requieran, en la [S16](../sesiones/S16_Continuacion_Evaluacion.md).
