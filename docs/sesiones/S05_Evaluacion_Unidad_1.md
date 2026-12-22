# S5 - Evaluación de la Unidad I
Semana 5: 04/04/2027 - 10/04/2027 · HAA: 2.5 h

## 1. Propósito de la evaluación

Esta sesión no enseña contenido nuevo: cierra la Unidad I de **Fundamentos de Programación**. El sílabo (sesión 5) define dos actividades:

1. Resolver el examen teórico-práctico individual de los temas de la Unidad I.
2. Presentar y sustentar el **Portafolio de Soluciones Algorítmicas: de la secuencia a la toma de decisiones**.

Al terminar, reflexionas sobre los logros y las dificultades que identificaste en la evaluación y la sustentación.

**Estrategias metodológicas del sílabo VI aplicadas:** **Proyectos (1.3)**, **Desarrollo incremental y verificación manual (1.4)** y **Desarrollo guiado por especificaciones (1.5)**, al comprobar la coherencia entre el problema, el algoritmo y los resultados del portafolio.

**Figura 1. Roadmap del producto de la unidad**

```mermaid
flowchart TB
    N1["S1: Introducción"]
    N2["S2: Secuencial"]
    N3["S3: Condicionales simples"]
    N4["S4: Condicionales compuestas, múltiples y anidadas"]
    N5["S5: Evaluación U1"]
    N1 --> N2 --> N3 --> N4 --> N5
    classDef today fill:#ffe08a,stroke:#9a6b00,stroke-width:2px,color:#111;
    class N5 today;
```

## 2. Producto evaluado

Del sílabo, el producto de la Unidad I es:

> Portafolio digital presentado como repositorio de código y acompañado de documentación breve, con problemas organizados en tres niveles: inicial, con soluciones secuenciales; intermedio, con condicionales simples y compuestas; y avanzado, con condicionales múltiples y anidadas. Las soluciones corresponden a operaciones únicas, sin utilizar todavía ciclos.

El producto completo vive en [`u1-producto.md`](../proyecto-sello/u1-producto.md).

### Lo que acumulaste sesión por sesión

**Tabla 1. De la sesión al producto evaluado**

| Sesión | Qué produjiste en tu proyecto | Dónde queda en el producto |
|---|---|---|
| S1 | Modelo Entrada-Proceso-Salida y pseudocódigo de `Perimetro` y `ValorInventario`, y los cuatro programas (`HolaMundo`, `Perimetro`, `FichaProducto`, `ValorInventario`). | Nivel inicial |
| S2 | Programas secuenciales con operadores, precedencia y conversiones (`OperadoresBasicos`, `Precedencia`, `Conversiones`, `CompraMarket`, `SaltoDeLinea`, `MinutosAHoras`). | Nivel inicial |
| S3 | Expresiones booleanas, validación y condicionales simples (`Booleanas`, `ParImpar`, `ValidarNota`), con casos válidos, inválidos y de borde. | Nivel intermedio |
| S4 | Condicional compuesta (`Bisiesto`) y condicionales múltiples y anidadas con `switch` (`Evaluacion`, `DescuentoMarket`, `CategoriaProducto`), con casos frontera. | Niveles intermedio y avanzado |

## 3. Evaluación teórico-práctica (S1-S4)

El examen teórico-práctico es **individual**; el docente puede tomarlo escrita, oral o mixta, con programas por completar o corregir.

**Tabla 2. Temario de la evaluación teórico-práctica**

| Sesión | Tema | Qué puede evaluar el docente |
|---|---|---|
| S1 | Introducción a la programación | Algoritmos, pseudocódigo, modelo Entrada-Proceso-Salida, variables y tipos de datos. |
| S2 | Programación secuencial | Operadores aritméticos y de asignación, expresiones aritméticas y precedencia, conversión de tipos, entrada y salida. |
| S3 | Programación condicional | Operadores relacionales y lógicos, expresiones booleanas, condicionales simples (`si` / `si-no`) y validación de datos. |
| S4 | Programación condicional | Condicionales compuestas, múltiples y anidadas, `switch`, elección de estructura y verificación de cada ruta lógica. |

> Nota: la fila S3 reproduce la redacción del sílabo 2027-1 (`si` / `si-no`). En las guías, `si` se imparte en S3 y la ruta alternativa `si-no` (condicional compuesta) en S4, junto con las condicionales múltiples y anidadas.

<!-- Cada pregunta se ancla en un ejercicio real del "3. Aplica". -->
Preguntas de referencia:

1. En `CompraMarket` (S2), ¿qué valor imprime el programa para 3 unidades a S/ 20.00 con descuento y por qué cambia el resultado si quitas los paréntesis de la expresión?
2. En `Conversiones` (S2), ¿qué diferencia hay entre dividir `7 / 2` y `7 / 2.0`, y por qué?
3. En `ValidarNota` (S3), ¿qué casos válidos, inválidos y de borde comprobaste y qué resultado esperabas en cada uno?
4. En `Bisiesto` (S4), ¿qué años son los casos frontera y qué resultado da cada uno?
5. En `Evaluacion` (S4), ¿por qué se valida `nota < 0 || nota > 20` antes de los rangos y cómo se comporta la condicional múltiple en `13`, `18`, `20` y `0`?
6. En `DescuentoMarket` (S4), ¿qué estructura condicional elegirías para las rutas de descuento y cómo verificas cada ruta con valores como `199.99`, `200`, `500` y `-5`?

## 4. Sustentación

La sustentación combina una **demostración grupal y una defensa individual** del aporte: el equipo demuestra el portafolio y cada estudiante defiende individualmente lo que construyó.

**Tabla 3. Distribución de tiempo**

| Momento | Tiempo | Propósito |
|---|---:|---|
| Presentación técnica (grupal) | 3 min | Explicar el portafolio, sus tres niveles y la progresión. |
| Demostración grupal | 4 min | Ejecutar en vivo un caso de éxito y un caso de error controlado. |
| Defensa individual | 3 min | Verificar dominio y autoría del aporte de cada estudiante. |

**Tabla 4. Entregables obligatorios**

| Entregable | Evidencia mínima | Criterio de aceptación |
|---|---|---|
| Producto de unidad | Repositorio con el código y la documentación breve del portafolio | Coherente con el sílabo y ejecutable por otra persona. |
| Casos de prueba | Modelos Entrada-Proceso-Salida, pseudocódigo y tablas de casos válidos, inválidos y de borde | Resultados verificados y coherentes con el algoritmo. |
| Demostración grupal y defensa individual | Ejecución en vivo y respuesta individual a preguntas técnicas | Cada estudiante demuestra su aporte y responde con claridad. |

Criterios mínimos de aceptación:

- El portafolio tiene los tres niveles y cada solución se ejecuta.
- Se demuestra al menos un caso de error controlado en la demostración.
- Cada estudiante responde individualmente al menos una pregunta de la tabla del temario.

## 5. Rúbrica de evaluación y pesos

La rúbrica (criterios 1 a 5 cita literal del sílabo, más el criterio 6 de defensa individual del 20%) vive en [`u1-producto.md`](../proyecto-sello/u1-producto.md); no se duplica aquí.

**Pesos de la Unidad I (sílabo 2027-1, semana 5):**

- **Evaluación de Sesiones (ES):** 5%, individual (examen teórico-práctico y evaluaciones de sesiones S1-S4).
- **Evaluación del Producto (EP):** 20%, grupal con **defensa individual del 20% dentro de la rúbrica del producto**; esa defensa califica la competencia específica **CE023**, no la competencia general.
- La competencia general **Servicio y Misión (ECG)** se evalúa individualmente en la **semana 16** (10%) y **no se vuelve a ponderar** en las rúbricas de producto.
- **Escenarios de nota final:** si el promedio ponderado de EP es superior a 12.5, la nota final se calcula con la fórmula general de promedio ponderado; si es inferior a 12.5, la nota final corresponde directamente al promedio ponderado de EP.

## 6. Reflexión posterior

En 8 a 12 líneas: ¿qué logro te dio más seguridad en la Unidad I, qué dificultad apareció en la evaluación y qué cambiarás para la Unidad II?

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/
