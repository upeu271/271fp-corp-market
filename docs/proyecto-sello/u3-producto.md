# Fundamentos de Programación - Producto de Unidad 3 (Producto Final)

**Plantilla-ejemplo del producto.** La estructura es exigible; el contenido de `market` (inventario de una tienda de barrio) es el ejemplo, y cada estudiante lo reemplaza por el de su problema ([brief](brief.md)).

## Producto

**Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.**

Aplicación CLI para atender una necesidad acotada de una microempresa, actividad productiva, entorno universitario o comunidad. Consolida los aprendizajes de las unidades anteriores, presenta resultados por consola e incorpora persistencia básica por reemplazo completo del archivo, sin exigir bases de datos, exportaciones ni la incorporación artificial de todas las estructuras estudiadas.

## 1. Componentes del producto

**Tabla 1. Componentes mínimos**

| Componente | Rol | Sesión |
|---|---|---|
| Especificación | Documento `ESPECIFICACION.md`: problema, beneficiarios, alcance y criterios de aceptación. | S15 |
| Estructuras estáticas | Arreglos paralelos o multidimensionales con uso justificado. | S12 |
| Estructura dinámica lineal | Lista, pila o cola integrada y justificada. | S13 |
| Práctica de árboles y grafos | Ejemplo guiado, con decisión de integrarlo o no al producto. | S14 |
| Flujo principal | Menú, validaciones, gestión en memoria, búsqueda, ordenamiento, procesamiento, carga y guardado completo. | S6-S10, S15 |
| Pruebas y documentación | Pruebas en verde, README y especificación alineados con el producto. | S15, S16 |

**Figura 1. Producto de la unidad completo**

```mermaid
flowchart TB
    N0["Especificación del problema"]
    N1["Estructuras estáticas y dinámicas"]
    N2["Flujo principal integrado"]
    N3["Solución CLI sustentada"]
    N0 --> N1 --> N2 --> N3
```

El producto final **no exige** bases de datos, exportaciones ni la incorporación artificial de todas las estructuras estudiadas: cada estructura se elige porque el problema la necesita.

## 2. Rúbrica de evaluación

**Tabla 2. Rúbrica de evaluación**

| Criterio | Peso | CE / Nivel | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Calificación obtenida |
|---|---:|---|---|---|---|---|---:|
| 1. Delimitación de un problema real, identificación de beneficiarios y coherencia de la solución propuesta. | 20% | CE023-N1 | Problema acotado, beneficiarios identificados y solución coherente, con especificación escrita. | Problema y beneficiarios claros con una especificación incompleta. | Problema difuso o solución poco coherente con él. | No delimita el problema. | |
| 2. Funcionamiento del flujo principal: menú, validaciones, operaciones de gestión en memoria, búsqueda, ordenamiento, procesamiento de datos, carga inicial y guardado completo del estado. | 20% | CE023-N1 | El flujo completo funciona: menú, validaciones, gestión, búsqueda, ordenamiento, procesamiento, carga y guardado. | Funciona con una operación defectuosa. | Funciona solo en algunas operaciones. | No hay un flujo funcional. | |
| 3. Uso justificado de arreglos multidimensionales o paralelos y de al menos una estructura dinámica lineal. | 20% | CE023-N1 | Cada estructura se justifica por el problema; hay al menos una dinámica lineal. | Estructuras correctas con justificación parcial. | Estructuras elegidas sin explicar el motivo. | No usa las estructuras pedidas. | |
| 4. Evidencia de comprensión de árboles y grafos mediante una práctica guiada; su integración al producto solo se exige cuando aporte valor al caso. | 20% | CE023-N1 | Práctica guiada ejecutada y explicada, con decisión justificada de integrar o no. | Práctica correcta con explicación parcial. | Práctica incompleta o sin decisión. | No presenta la práctica. | |
| 5. Demostración técnica sometida a entradas inválidas y casos límite, además de una sustentación breve del impacto de la solución. | 20% | CE023-N1 + CG | Demostración con entradas inválidas y casos límite sin fallas; sustenta el impacto con claridad y autoría demostrada. | Demostración correcta; sustentación con detalles menores de claridad. | Demostración parcial o sustentación con dificultad. | No demuestra ni sustenta. | |

Nota final = suma de (`Peso` / 100 × `Puntos de la calificación obtenida`) = ____ / 20.

**Tabla 3. Subaspectos de la sustentación**

| Subaspecto | Qué observa |
|---|---|
| 1. Aporte individual | El estudiante demuestra lo que construyó. |
| 2. Comunicación y orden | Claridad, estructura, tiempo y lenguaje técnico. |
| 3. Presentación personal y actitud | Puntualidad, vestimenta adecuada, actitud profesional, honestidad y coherencia con los valores institucionales. |
| 4. Repositorio y estándares | Topics académicos, organización y commits ([guía](index.md)). |
| 5. MkDocs o equivalente | Documentación publicada, navegable y alineada. |
| 6. Pitch o demo ejecutiva | Introducción breve del producto y su avance. |

## 3. Trazabilidad

Los criterios 1 a 5 son cita literal de los criterios de evaluación del producto de la Unidad III del sílabo. El criterio 5 integra la demostración técnica y la sustentación breve, por lo que califica a la vez la competencia técnica (CE023) y la competencia general (Servicio y Misión). El producto final se evalúa en la [S15](../sesiones/S15_Integracion_Solucion_CLI.md) y, para quienes lo requieran, en la [S16](../sesiones/S16_Continuacion_Evaluacion.md).
