# S16 - Continuación de la Evaluación de la Unidad III

Semana 16: 20/06/2027 - 26/06/2027 · HAA: 2.5 h

**Figura 1. Roadmap del producto de la unidad**

```mermaid
flowchart TB
    N13["S13: Dinámicas lineales"]
    N14["S14: No lineales"]
    N15["S15: Integración y Evaluación U3"]
    N16["S16: Continuación evaluación"]
    N13 --> N14 --> N15 --> N16
    classDef today fill:#ffe08a,stroke:#9a6b00,stroke-width:2px,color:#111;
    class N16 today;
```

## 1. Propósito de la sesión

Según el sílabo 2027-1 (semana 16), esta sesión desarrolla:

- **Contenido:** Integración de fundamentos de programación: algoritmos, estructuras de control, arreglos, estructuras de datos y persistencia básica. Continuación de la evaluación de la Unidad III: realizar, según corresponda, la evaluación final individual o las presentaciones y sustentaciones pendientes mediante **demostración, preguntas técnicas y revisión de evidencias**.
- **Práctica:** Actualizar la entrega final y reflexionar sobre los logros y oportunidades de mejora del proceso formativo.
- **Autónoma:** Comprobación de los conceptos claves de la unidad 3.
- **Evaluación de Competencia General:** *Servicio y Misión*, **individual, 10%**, con **rúbrica específica separada** de las rúbricas de producto. **No se vuelve a ponderar dentro de las rúbricas de producto** (ES U3 10% y EP U3 25%, con defensa individual del 20% dentro de la rúbrica, califica CE023).

El producto y su rúbrica (criterios 1 a 5, cita literal del sílabo) son los de [`u3-producto.md`](../proyecto-sello/u3-producto.md). La ECG se evalúa con su propio instrumento, descrito en la sección 5.

## 2. Para estudiantes pendientes de sustentar o de rendir la evaluación final individual

Se completa la evaluación final individual de los temas de la Unidad III o la sustentación pendiente del Proyecto Integrador Final mediante **demostración, preguntas técnicas y revisión de evidencias**. La demostración grupal y la defensa individual del aporte mantienen el mismo rigor que en [S15](S15_Integracion_Solucion_CLI.md): flujo principal completo, verificación manual con entradas inválidas y casos límite, estructuras justificadas y persistencia por reemplazo completo del archivo. No hay una versión reducida de la exigencia.

## 3. Para estudiantes que ya sustentaron en S15

**Tabla 1. Cierre del producto final**

| Entregable | Qué revisar antes de la entrega final |
|---|---|
| Producto final | Observaciones del docente incorporadas, con evidencia actualizada. |
| Documentación | `README.md` y `ESPECIFICACION.md` alineados con lo que realmente hace el programa. |
| Repositorio | Sin archivos que no deben versionarse (`out/`, datos reales); verificado sobre el remoto. |
| Verificación manual | Casos válidos, inválidos y de borde comprobados en consola después de los últimos cambios (las pruebas automatizadas del ejemplo `market` son apoyo opcional). |

## 4. Reflexión final individual

De 12 a 20 líneas: aprendizajes (con evidencia), limitaciones (con el caso de verificación que las muestra), mejoras futuras y **impacto en el beneficiario real con reflexión sobre responsabilidad social**. Esta reflexión también sustenta la competencia general Servicio y Misión.

## 5. Evaluación de la Competencia General: Servicio y Misión

La competencia general del perfil de egreso evaluada en esta asignatura es **SERVICIO Y MISIÓN (nivel 1.1)**:

> Desarrolla su identidad como hijo de Dios y testifica los principios y valores bíblico-cristianos en todas las esferas de la vida, mostrando coherencia entre conocimiento, actitud y conducta, e inspirando a otros a través del liderazgo servicial.

Se evalúa **individualmente en S16 (10%)** mediante **rúbrica específica**, distinta e independiente de la rúbrica del Proyecto Integrador Final. La competencia *Liderazgo* se trabaja de forma transversal en el trabajo colaborativo, pero **no se pondera con un instrumento propio** en esta asignatura.

**Tabla 2. Cómo evidenciar Servicio y Misión (orientación individual)**

| Aspecto | Evidencia esperada |
|---|---|
| Beneficiario real | El problema y los beneficiarios del producto están identificados y validados ([brief técnico](../proyecto-sello/brief.md), `ESPECIFICACION.md`). |
| Impacto y responsabilidad social | El estudiante explica con evidencia qué necesidad atiende la solución, qué cambia para el beneficiario y cuáles son sus límites. |
| Coherencia conocimiento, actitud y conducta | Demuestra honestidad en la autoría de su aporte, rigor técnico y trato respetuoso en el trabajo en equipo y la defensa. |
| Liderazgo servicial (transversal) | Aporta al equipo de manera solidaria y facilita la comprensión de los demás; se observa en la colaboración, **sin instrumento de ponderación propio**. |

La ECG **no** forma parte de los criterios 1 a 5 de [`u3-producto.md`](../proyecto-sello/u3-producto.md) ni se suma a la defensa individual del producto (20%, CE023).

## 6. Cierre académico

Este curso recorrió el camino completo de un programador principiante: describiste un problema con un algoritmo, lo escribiste en Java, lo organizaste en funciones, lo verificaste manualmente con casos válidos, inválidos y de borde, lo hiciste trabajar con muchos datos mediante ciclos y arreglos, integraste una estructura dinámica lineal justificada, lo hiciste durar guardando su estado en un archivo y lo integraste en una solución de consola para un problema real. Lo que sigue en tu formación (programación orientada a objetos, bases de datos, aplicaciones web) se apoya en estos fundamentos: cada concepto nuevo será una forma más poderosa de ordenar lo que hoy ya sabes hacer a mano.

## Bibliografía

Fuentes del sílabo 2027-1 (sección IX):

- Reina Valera (1960). *La Santa Biblia*. Sociedades Bíblicas Unidas.
- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill. ISBN 978-607-15-1468-4.
- Lévano Rodríguez, D., & Cerdán León, F. E. (2025). *Fundamentos de programación con Java*. Universidad Peruana Unión. ISBN 978-612-304-792-4.
