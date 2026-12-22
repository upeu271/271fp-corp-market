# Guía del Proyecto Sello de Fundamentos de Programación

## 1. Propósito

El Proyecto Sello integra las sesiones de **Fundamentos de Programación** alrededor de un solo producto construido de manera progresiva: una aplicación de consola (CLI) que resuelve un problema real y acotado.

### Resultado de aprendizaje del curso (sílabo 2027-1, sección IV)

Al finalizar el curso, el estudiante desarrolla una aplicación de consola para un problema real y acotado, aplicando lógica computacional, estructuras de control, subprogramas, estructuras de datos y persistencia básica mediante archivos, y presenta y sustenta la solución en equipo con una defensa individual de su aporte.

### Competencias relacionadas

| Código | Competencia | Relación con el proyecto |
|---|---|---|
| CE023-N1 | Programación (Ingeniería de Software), nivel 1 | El equipo construye la aplicación con lógica, estructuras de control, subprogramas y estructuras de datos; la defensa individual (20% dentro de la rúbrica de cada producto) califica CE023. |
| Servicio y Misión | Competencia general, nivel 1.1 (sílabo, sección III) | Se evalúa **individualmente en S16** con **rúbrica específica (10%)**: beneficiario real, impacto, responsabilidad social y coherencia entre conocimiento, actitud y conducta. **NO se vuelve a ponderar dentro de las rúbricas de producto.** |

## 2. El Proyecto

**Solución CLI funcional para un problema real y acotado.** Producto construido a partir de dos portafolios progresivos y consolidado en una aplicación CLI con menú repetitivo, validaciones, operaciones de gestión en memoria, búsqueda, ordenamiento, procesamiento de datos, carga inicial y reemplazo completo de datos mediante archivo. La consolidación de arreglos y la selección justificada de estructuras dinámicas lineales y no lineales deben responder al problema y no a su incorporación artificial. La solución se desarrolla en equipo y se sustenta con una demostración grupal y una defensa individual.

En clase se usa `market`, una aplicación de consola para gestionar el inventario de una tienda de barrio (registrar, listar por precio, buscar, vender, deshacer un registro, reportar y conservar los datos entre ejecuciones). Es el **ejemplo guía**: cada equipo construye su propia solución para un problema distinto, acotado a una microempresa, una actividad productiva, el entorno universitario o una comunidad.

No se considera Proyecto Sello:

- Una copia del ejemplo `market` sin adaptar el problema, los datos ni las reglas.
- Una solución que requiere base de datos, interfaz gráfica o servicios externos.
- Un producto con incorporación artificial de estructuras o que el equipo no pueda defender técnicamente con aporte individual verificable.

## 3. Evolución del Proyecto

| Unidad | Temas principales | Evolución del proyecto |
|---|---|---|
| Unidad 1 | Introducción a la programación, programación secuencial y programación condicional (simples, compuestas, múltiples y anidadas). | Portafolio de Soluciones Algorítmicas: de la secuencia a la toma de decisiones. |
| Unidad 2 | Estructuras repetitivas definidas y condicionales, ciclos anidados y procesamiento acumulativo, operaciones con arreglos, funciones y procedimientos, recursividad. | Portafolio de Soluciones Modulares y Procesamiento Iterativo de Datos. |
| Unidad 3 | Estructuras de datos dinámicas lineales y no lineales; integración de una solución CLI y evaluación de la Unidad III. | Proyecto Integrador Final: solución CLI funcional para un problema real y acotado. |

### Alineamiento por sesiones

| Sesiones | Contenido central | Avance del proyecto |
|---|---|---|
| S1-S4 | Algoritmos, pseudocódigo, modelo Entrada-Proceso-Salida, operadores, condicionales simples, compuestas, múltiples y anidadas. | Portafolio de la Unidad I: tres niveles de soluciones. |
| S5 | Evaluación de la Unidad I. | Portafolio de la Unidad I sustentado. |
| S6-S11 | Repetitivas definidas y condicionales, menús, ciclos anidados, búsqueda, ordenamiento, operaciones con arreglos, funciones y procedimientos, recursividad. | Portafolio de la Unidad II con la solución CLI del nivel avanzado y persistencia básica. |
| S12 | Evaluación de la Unidad II. | Portafolio de la Unidad II sustentado. |
| S13 | Estructuras dinámicas lineales: listas, colas y pilas; hito del brief técnico. | Problema real y beneficiarios delimitados; estructura dinámica lineal justificada. |
| S14 | Estructuras dinámicas no lineales: árboles y grafos (práctica guiada). | Evidencia de comprensión y decisión de integración solo si aporta valor. |
| S15 | Integración de una solución CLI y Evaluación de la Unidad III. | Producto final, verificación manual, demostración grupal y defensa individual. |
| S16 | Continuación de la evaluación de la Unidad III y ECG Servicio y Misión. | Pendientes, entrega final actualizada y evaluación individual de la competencia general. |

## 4. Cronograma

| Hito | Momento | Producto esperado |
|---|---|---|
| S5 | Producto U1 | [Portafolio de Soluciones Algorítmicas](u1-producto.md): de la secuencia a la toma de decisiones. |
| S12 | Producto U2 | [Portafolio de Soluciones Modulares y Procesamiento Iterativo de Datos](u2-producto.md). |
| S13 | [Brief técnico](brief.md) | Problema real y acotado, beneficiarios y alcance declarados por el equipo. |
| S15 | Producto final | Proyecto Integrador Final: solución CLI funcional para un problema real y acotado. |
| S16 | Cierre individual | Pendientes de evaluación U3, versión final y **ECG Servicio y Misión (individual, 10%, rúbrica específica)**. |

## 5. Repositorio académico y topics

El repositorio del estudiante nace del repositorio del curso con **Use this template** y se nombra `271fp-<campus>-<proyecto>`.

```text
campus-<campus>
semestre-2027-1
linea-software
tipo-ps
fp
seccion-g<N>
grupo-<numero>-<nombre-proyecto>
```

Estándar oficial: [topics para repositorios académicos](https://upeuoficial.github.io/planb/anexos/estandar-topics-repositorios/).

## 6. Producto y evaluación por unidad

**Tabla 1. Producto y evaluación por unidad**

| Unidad | Producto | Evaluación | ES / EP |
|---|---|---|---|
| Unidad 1 | [`u1-producto.md`](u1-producto.md) | [S5](../sesiones/S05_Evaluacion_Unidad_1.md) | ES 5% / EP 20% |
| Unidad 2 | [`u2-producto.md`](u2-producto.md) | [S12](../sesiones/S12_Evaluacion_Unidad_2.md) | ES 5% / EP 25% |
| Unidad 3 (Producto Final) | [`u3-producto.md`](u3-producto.md) | [S15](../sesiones/S15_Integracion_Solucion_CLI.md) y [S16](../sesiones/S16_Continuacion_Evaluacion.md) | ES 10% / EP 25% |

Cada producto incorpora una **defensa individual del 20% dentro de su rúbrica**, que califica CE023. La **ECG Servicio y Misión** se evalúa **individualmente en la [S16](../sesiones/S16_Continuacion_Evaluacion.md) con rúbrica específica (10%)** y **no** se vuelve a ponderar dentro de las rúbricas de producto. Consulta la [matriz de competencias](matriz-competencias.md).

## 7. Resultado Esperado

Al finalizar el curso, el estudiante desarrolla una aplicación de consola para un problema real y acotado, aplicando lógica computacional, estructuras de control, subprogramas, estructuras de datos y persistencia básica mediante archivos, y presenta y sustenta la solución en equipo con una defensa individual de su aporte.
