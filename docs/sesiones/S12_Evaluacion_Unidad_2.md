# S12 - Evaluación de la Unidad II

Semana 12: 23/05/2027 - 29/05/2027 · HAA: 2.5 h

## 1. Propósito de la evaluación

Esta sesión cierra la Unidad II de **Fundamentos de Programación**. El sílabo (sesión 12) define dos actividades:

1. Resolver el examen teórico-práctico individual de los temas de la Unidad II.
2. Presentar y sustentar el **Portafolio de Soluciones Modulares y Procesamiento Iterativo de Datos**.

Como actividad autónoma, reflexionas sobre los logros y dificultades identificados en la evaluación y registras acciones de mejora para aplicar en el proyecto integrador.

Las estrategias del apartado VI del sílabo (**Aprendizaje Basado en Problemas**, **Estudios de caso**, **Proyectos**, **Desarrollo incremental y verificación manual**, **Desarrollo guiado por especificaciones** y **Aprendizaje servicio**) sustentan la verificación del producto y la reflexión sobre el impacto y la responsabilidad social del aporte.

**Figura 1. Roadmap del producto de la unidad**

```mermaid
flowchart TB
    N6["S6: Repetitivas definidas"]
    N7["S7: Repetitivas condicionales y menús"]
    N8["S8: Ciclos anidados y procesamiento"]
    N9["S9: Operaciones con arreglos"]
    N10["S10: Funciones y procedimientos"]
    N11["S11: Recursividad"]
    N12["S12: Evaluación U2"]
    N6 --> N7 --> N8 --> N9 --> N10 --> N11 --> N12
    classDef today fill:#ffe08a,stroke:#9a6b00,stroke-width:2px,color:#111;
    class N12 today;
```

## 2. Producto evaluado

Del sílabo, el producto de la Unidad II es:

> Portafolio digital organizado en tres niveles: inicial, con estructuras repetitivas, centinelas y validaciones; intermedio, con operaciones y algoritmos sobre arreglos; y avanzado, con una solución CLI organizada mediante funciones, parámetros y retornos, que carga los datos al iniciar y permite guardar el estado completo de los arreglos. El nivel avanzado puede constituir la base del Proyecto Integrador Final.

El producto completo vive en [`u2-producto.md`](../proyecto-sello/u2-producto.md).

### Lo que acumulaste sesión por sesión

**Tabla 1. De la sesión al producto evaluado**

| Sesión | Qué produjiste en tu proyecto | Dónde queda en el producto |
|---|---|---|
| S6 | Repetitivas definidas, contadores y acumuladores aplicados a control de libros y banco de preguntas (`TablaMultiplicar`, `ContadoresAcumuladores`, `ControlLibros`, `BancoPreguntas`). | Nivel inicial |
| S7 | Repetitivas condicionales, centinelas, validación y menú repetitivo (`ContarDigitos`, `ValidacionEntrada`, `PromedioCentinela`, `MenuMarket`, `NumeroSecreto`). | Niveles inicial y avanzado |
| S8 | Ciclos anidados, totales, promedios, máximos, mínimos, búsqueda y ordenamiento (`Anidados`, `Estadisticas`, `Busqueda`, `Ordenamiento`, `VerificacionIterativa`, `CompararEnfoques`). | Nivel intermedio |
| S9 | Operaciones sobre arreglos con búsqueda, control de duplicados y capacidad (`TextoProducto`, `Inventario`, `InventarioDemo`, `InventarioTest`). | Nivel intermedio |
| S10 | Funciones y procedimientos cohesivos, análisis de complejidad, carga inicial y guardado completo (`Funciones`, `Market`, `Principal`, `DespuesRefactor`, `Complejidad`, `Duplicados`, `ArchivoCsv`, `MarketConArchivo`). | Nivel avanzado |
| S11 | Algoritmos recursivos y comparación con la iteración (`Recursividad`, `BusquedaRecursiva`, `CompararFibonacci`). | Evidencias de recursividad |

## 3. Evaluación teórico-práctica (S6-S11)

El examen es **individual**. El docente puede tomarlo escrita, oral o mixtamente, con programas por completar o corregir.

**Tabla 2. Temario de la evaluación teórico-práctica**

| Sesión | Tema | Qué puede evaluar el docente |
|---|---|---|
| S6 | Repetitivas definidas | Ciclo `for`, contadores, acumuladores y modelo Entrada-Proceso-Salida. |
| S7 | Repetitivas condicionales y menús | `while`, `do-while`, centinelas, validación de entradas, menú repetitivo y condiciones de parada. |
| S8 | Ciclos anidados y procesamiento | Totales, promedios, máximos y mínimos, búsqueda, ordenamiento básico y comparación de enfoques iterativos. |
| S9 | Operaciones con arreglos | Registro, consulta, actualización y eliminación, duplicados, capacidad y casos límite. |
| S10 | Funciones y procedimientos y persistencia | Parámetros, retornos, ámbito, cohesión, complejidad y carga/guardado completo de un archivo. |
| S11 | Recursividad | Caso base, caso recursivo, pila de llamadas y comparación con la iteración. |

<!-- Cada pregunta se ancla en un ejercicio real del "3. Aplica". -->
Preguntas de referencia:

1. En `ContadoresAcumuladores` (S6), ¿qué valor tiene cada variable al terminar el ciclo y cuál es la diferencia entre un contador y un acumulador?
2. En `PromedioCentinela` (S7), ¿qué ocurre si el primer dato es el centinela y cómo lo resolviste?
3. En `ValidacionEntrada` (S7), ¿qué condición evita el ciclo infinito ante una letra?
4. En `Busqueda` y `Ordenamiento` (S8), ¿cuántas comparaciones hace cada búsqueda con un dato ausente?
5. En `Recursividad` (S11), ¿cuál es el caso base de `sumaDigitos` y qué pasaría si lo quitaras?
6. En `InventarioTest` (S9), ¿por qué el duplicado se revisa antes que la capacidad?
7. En `ArchivoCsv` (S10), ¿qué pasa si el archivo tiene una línea dañada y por qué se reemplaza completo?

## 4. Sustentación

La sustentación del producto grupal combina una **demostración grupal** y una **defensa individual** del aporte, con una ponderación del **20% dentro de la rúbrica del producto** que califica la competencia específica **CE023**.

**Pesos de la Unidad II (semana 12):** Evaluación de Sesiones (ES) = **5%**, individual; Evaluación del Producto (EP) = **25%**, grupal con defensa individual del 20% dentro de la rúbrica. La Evaluación de Competencias Generales (ECG, Servicio y Misión) es individual en la semana 16 (10%) y **no se pondera** en las rúbricas de producto.

**Tabla 3. Distribución de tiempo por estudiante**

| Momento | Tiempo | Propósito |
|---|---:|---|
| Demostración grupal | 4 min | Ejecutar el producto con un caso de éxito y uno de error. |
| Defensa individual | 5 min | Explicar el propio aporte, las decisiones técnicas y responder preguntas de dominio y autoría. |

**Tabla 4. Entregables obligatorios**

| Entregable | Evidencia mínima | Criterio de aceptación |
|---|---|---|
| Producto de unidad | Repositorio con el código y la documentación breve del producto | Coherente con el sílabo y ejecutable por otra persona. |
| Verificaciones | Código y salidas de consola de los casos representativos | Cubren casos válidos, de borde e inválidos. |
| Demostración grupal y defensa individual | Ejecución en vivo y respuesta individual a preguntas técnicas | Autoría y dominio demostrados por cada estudiante. |

Criterios mínimos de aceptación:

- El nivel avanzado es una aplicación de consola con menú que carga los datos al iniciar y guarda el estado completo al salir.
- El archivo se reemplaza por completo; no se hace CRUD directamente sobre él.
- Cada estudiante responde individualmente al menos una pregunta de la tabla del temario.

## 5. Rúbrica de evaluación

La rúbrica (criterios 1 a 6 cita literal del sílabo 2027-1 y criterio 7 de defensa individual del 20%, CE023-N1) vive en [`u2-producto.md`](../proyecto-sello/u2-producto.md); no se duplica aquí.

## 6. Reflexión posterior

En 8 a 12 líneas: ¿qué parte de tu aplicación de consola te costó más, qué hiciste para resolverla y qué reutilizarás en el Proyecto Integrador Final? Registra además **acciones de mejora** concretas para aplicar en el proyecto integrador, a partir de los logros y dificultades identificados en la evaluación y la sustentación.

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- De la Cueva Hernández, V. M., González Guerra, L. H., & Salinas Gurrión, E. G. (2024). *Estructuras de datos y algoritmos fundamentales*. Editorial Digital del Tecnológico de Monterrey.
- Lévano Rodríguez, D., & Cerdán León, F. E. (2025). *Fundamentos de programación con Java*. Universidad Peruana Unión.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/
- Oracle. (s. f.). *Package java.nio.file*. https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/package-summary.html
- Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2022). *Introduction to Algorithms* (4.ª ed.). The MIT Press.
- PSeInt: https://pseint.sourceforge.net/
