# S11 - Evaluación de la Unidad II

## 1. Propósito de la evaluación

Esta sesión no enseña contenido nuevo: cierra la Unidad II de **Fundamentos de Programación**. El sílabo (sesión 11) define dos actividades:

1. Resolver el examen teórico-práctico de los temas de la Unidad II (sesiones S6-S10).
2. Presentar y sustentar el **Portafolio de Soluciones Modulares y Procesamiento Iterativo de Datos**.

Al terminar, reflexionas sobre los logros y las dificultades que identificaste en la evaluación y la sustentación.

## 2. Producto evaluado

Del sílabo, el producto de la Unidad II es:

> Portafolio digital organizado en tres niveles: inicial, con estructuras repetitivas, series, centinelas y validaciones; intermedio, con operaciones y algoritmos sobre arreglos; y avanzado, con una solución CLI organizada mediante funciones, parámetros y retornos, que carga los datos al iniciar y permite guardar el estado completo de los arreglos. El nivel avanzado puede constituir la base del Proyecto Integrador Final.

El producto completo vive en [`u2-producto.md`](../proyecto-sello/u2-producto.md).

### Lo que acumulaste sesión por sesión

**Tabla 1. De la sesión al producto evaluado**

| Sesión | Qué produjiste en tu proyecto | Dónde queda en el producto |
|---|---|---|
| S6 | Repeticiones definidas, contadores, acumuladores, series y el primer arreglo (`TablaMultiplicar`, `Series`, `RegistroProductos`). | Nivel inicial |
| S7 | Repeticiones condicionales, centinelas, validación y el menú repetitivo (`ValidacionEntrada`, `MenuMarket`). | Niveles inicial e intermedio |
| S8 | Ciclos anidados, estadísticas, búsqueda, ordenamiento y recursividad (`Estadisticas`, `Busqueda`, `Ordenamiento`, `Recursividad`). | Nivel intermedio |
| S9 | Operaciones sobre arreglos con control de duplicados y de capacidad (`Inventario`, `InventarioTest`). | Nivel intermedio |
| S10 | Refactorización, análisis de complejidad y carga y guardado completo de los datos (`Persistencia`, `MarketConArchivo`). | Nivel avanzado |

## 3. Evaluación teórico-práctica (S6-S10)

El docente puede tomarla escrita, oral o mixta, con programas por completar o corregir.

**Tabla 2. Temario de la evaluación teórico-práctica**

| Sesión | Tema | Qué puede evaluar el docente |
|---|---|---|
| S6 | Repetitivas definidas y arreglos | Ciclo `for`, contadores, acumuladores, series, recorrido de un arreglo. |
| S7 | Repetitivas condicionales y menús | `while`, `do-while`, centinelas, validación de entradas, menú repetitivo. |
| S8 | Ciclos anidados y recursividad | Totales, promedios, máximos y mínimos, búsqueda, ordenamiento, caso base y recursivo. |
| S9 | Operaciones con arreglos | Registro, consulta, actualización y eliminación, duplicados, capacidad. |
| S10 | Refactorización y persistencia | Cohesión, complejidad, guardado y carga completa de un archivo. |

<!-- Cada pregunta se ancla en un ejercicio real del "3. Aplica". -->
Preguntas de referencia:

1. En `ContadoresAcumuladores` (S6), ¿qué valor tiene cada variable al terminar el ciclo y cuál es la diferencia entre un contador y un acumulador?
2. En `PromedioCentinela` (S7), ¿qué ocurre si el primer dato es el centinela y cómo lo resolviste?
3. En `ValidacionEntrada` (S7), ¿qué condición evita el ciclo infinito ante una letra?
4. En `Busqueda` y `Ordenamiento` (S8), ¿cuántas comparaciones hace cada búsqueda con un dato ausente?
5. En `Recursividad` (S8), ¿cuál es el caso base y qué pasaría si lo quitaras?
6. En `InventarioTest` (S9), ¿por qué el duplicado se revisa antes que la capacidad?
7. En `PersistenciaTest` (S10), ¿qué pasa si el archivo tiene una línea dañada?

## 4. Sustentación

La sustentación es **individual**.

**Tabla 3. Distribución de tiempo por estudiante**

| Momento | Tiempo | Propósito |
|---|---:|---|
| Presentación técnica | 3 min | Explicar el producto, las decisiones y su evolución. |
| Demostración | 4 min | Ejecutar en vivo, con un caso de éxito y uno de error. |
| Preguntas individuales | 3 min | Verificar dominio y autoría. |

**Tabla 4. Entregables obligatorios**

| Entregable | Evidencia mínima | Criterio de aceptación |
|---|---|---|
| Producto de unidad | Repositorio con el código y la documentación breve del producto | Coherente con el sílabo y ejecutable por otra persona. |
| Pruebas | Código de pruebas y su ejecución | Las pruebas pasan y cubren casos válidos, de borde e inválidos. |
| Sustentación individual | Demostración y defensa | Autoría demostrada con el reloj del sistema y tu usuario visibles en las capturas. |

Criterios mínimos de aceptación:

- El nivel avanzado es una aplicación de consola con menú que carga los datos al iniciar y guarda el estado completo al salir.
- El archivo se reemplaza por completo; no se hace CRUD directamente sobre él.
- Cada estudiante responde individualmente al menos una pregunta de la tabla del temario.

## 5. Rúbrica de evaluación

La rúbrica (criterios cita literal del sílabo) vive en [`u2-producto.md`](../proyecto-sello/u2-producto.md); no se duplica aquí.

## 6. Reflexión posterior

En 8 a 12 líneas: ¿qué parte de tu aplicación de consola te costó más, qué hiciste para resolverla y qué reutilizarás en el Proyecto Integrador Final?
