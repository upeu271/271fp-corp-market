# Fundamentos de Programación - Producto de Unidad 2

**Plantilla-ejemplo del producto.** La estructura es exigible; el contenido de `market` (inventario de una tienda de barrio) es el ejemplo, y cada estudiante lo reemplaza por el de su problema ([brief](brief.md)).

## Producto

**Portafolio de Soluciones Modulares y Procesamiento Iterativo de Datos.**

Portafolio digital organizado en tres niveles: inicial, con estructuras repetitivas, series, centinelas y validaciones; intermedio, con operaciones y algoritmos sobre arreglos; y avanzado, con una solución CLI organizada mediante funciones, parámetros y retornos, que carga los datos al iniciar y permite guardar el estado completo de los arreglos. El nivel avanzado puede constituir la base del Proyecto Integrador Final.

## 1. Componentes del producto

**Tabla 1. Componentes mínimos**

| Componente | Rol | Sesión |
|---|---|---|
| Nivel inicial | Estructuras repetitivas, series, centinelas y validaciones. | S6, S7 |
| Nivel intermedio | Operaciones y algoritmos sobre arreglos: búsqueda, ordenamiento, duplicados. | S8, S9 |
| Nivel avanzado | Solución CLI con menú, funciones, parámetros y retornos, que carga los datos al iniciar y guarda el estado completo. | S7, S10 |
| Evidencias de recursividad y complejidad | Un algoritmo recursivo guiado y el conteo de operaciones de una mejora. | S8, S10 |
| Documentación breve | README con el índice de problemas, la ejecución y las pruebas. | S6-S10 |

**Figura 1. Producto de la unidad completo**

```mermaid
flowchart TB
    N0["Nivel inicial: repetitivas y validaciones"]
    N1["Nivel intermedio: arreglos y algoritmos"]
    N2["Nivel avanzado: CLI con archivo"]
    N3["Portafolio U2 sustentado"]
    N0 --> N1 --> N2 --> N3
```

## 2. Rúbrica de evaluación

**Tabla 2. Rúbrica de evaluación**

| Criterio | Peso | CE / Nivel | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Calificación obtenida |
|---|---:|---|---|---|---|---|---:|
| 1. Control correcto de estructuras repetitivas definidas y condicionales, centinelas, validaciones y condiciones de parada, sin repeticiones infinitas. | 13% | CE023-N1 | Ciclos con centinela, validación y condición de parada; sin repeticiones infinitas. | Ciclos correctos con una condición de parada mejorable. | Ciclos con riesgo de repetición infinita en algún caso. | Los ciclos no cumplen su propósito. | |
| 2. Procesamiento con contadores, acumuladores, series, repeticiones anidadas, totales, promedios, máximos y mínimos. | 13% | CE023-N1 | Contadores, acumuladores, series, totales, promedios, máximos y mínimos correctos, también con ciclos anidados. | Procesamiento correcto con un caso sin cubrir. | Procesamiento con errores en promedios, máximos o mínimos. | No procesa los datos. | |
| 3. Operaciones de registro, consulta, actualización y eliminación sobre arreglos, con búsqueda, control de duplicados y un algoritmo básico de ordenamiento. | 13% | CE023-N1 | Registra, consulta, actualiza y elimina sobre arreglos con duplicados controlados, búsqueda y ordenamiento. | Operaciones correctas con un caso sin cubrir. | Operaciones parciales o sin control de duplicados. | No opera sobre arreglos. | |
| 4. Organización mediante funciones y procedimientos cohesivos, parámetros y retornos, evitando estado global innecesario. | 13% | CE023-N1 | Funciones cohesivas con parámetros y retornos, sin estado global innecesario. | Funciones correctas con alguna responsabilidad mezclada. | Funciones que dependen de variables globales. | No organiza en funciones. | |
| 5. Evidencias introductorias de recursividad, análisis de complejidad y mejora justificada de algoritmos, con código organizado y legible. | 14% | CE023-N1 | Evidencia de recursividad, conteo de operaciones y una mejora justificada con números. | Evidencias correctas con la justificación parcial. | Afirma mejoras sin medirlas. | No presenta evidencias. | |
| 6. Carga inicial y reemplazo completo de los datos mediante archivo, sin realizar CRUD directamente sobre este. | 14% | CE023-N1 | Carga al iniciar y reemplaza el archivo completo; maneja archivo inexistente y líneas dañadas. | Carga y guarda con un caso sin manejar. | Carga o guarda, pero no ambos. | No hay persistencia. | |
| 7. Sustentación | 20% | CG | Sustenta con claridad su aporte individual y responde con precisión. | Sustenta con solvencia, con detalles menores de claridad u orden. | Sustenta con dificultad; precisión insuficiente. | No sustenta ni demuestra su aporte individual. | |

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

Los criterios 1 a 6 son cita literal de los criterios de evaluación del producto de la Unidad 2 del sílabo. El criterio 7 se agrega porque el sílabo exige presentar y sustentar el producto (sesión 11); evalúa la competencia general, no CE023.
