# S3 - Programación condicional
Semana 3: 21/03/2027 - 27/03/2027 · HAA: 2.5 h

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Un programa que siempre hace lo mismo sirve de poco: la vida real exige validar datos y decidir. ¿La nota está en el rango permitido? ¿El monto es positivo? Hoy enseñas a tu programa a evaluar expresiones booleanas y a tomar decisiones de una sola alternativa con condicionales simples, comprobando casos válidos, inválidos y de borde.

### 1.2 Índice

1. Operadores relacionales y lógicos.
2. Expresiones booleanas.
3. Condicional simple (`si`): decisiones de una sola alternativa.
4. Validación de datos y casos de prueba.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Implementar** soluciones con condicionales simples (`si`) para validar datos y resolver decisiones de una sola alternativa, comprobando casos válidos, inválidos y de borde.

> El sílabo 2027-1 nombra `si` / `si-no` en la semana 3. En esta guía se trabaja `si` (decisión de una sola alternativa); la ruta alternativa `si-no` (condicional compuesta) se desarrolla en la [S4](S04_Condicionales_Compuestas_Multiples_Anidadas.md), dentro de las condicionales compuestas, múltiples y anidadas.

### 1.4 Producto de sesión

Programas `Booleanas`, `ParImpar` y `ValidarNota`, con una tabla de casos válidos, inválidos y de borde ejecutada.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual — Aprendizaje Basado en Problemas (1.1) | Revisar tu portafolio de S2 y el caso de 1.6; anotar qué condiciones debe cumplir un dato antes de calcular. | Guía de la sesión 2 y esta guía. |
| Clase presencial — Desarrollo incremental y verificación manual (1.4), Desarrollo guiado por especificaciones (1.5) | Se define primero la regla de decisión y los casos que la prueban; el docente escribe en vivo las condiciones y cada estudiante las replica y las ejecuta. | Pasos 3.1 a 3.5 de esta guía. |
| Evaluación formativa — Desarrollo incremental y verificación manual (1.4) | Revisión de los programas ejecutando casos válidos, inválidos y de borde. La evidencia se completa fuera del aula. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

Estrategias metodológicas del sílabo VI aplicadas en esta sesión: **Aprendizaje Basado en Problemas (1.1)**, **Estudios de caso (1.2)**, **Desarrollo incremental y verificación manual (1.4)** y **Desarrollo guiado por especificaciones (1.5)**.

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: el total negativo

Una tienda validaba que el monto de la compra fuera positivo antes de calcular el IGV. El programa preguntaba `if (monto > 0)`, pero el cajero probó solo compras grandes: un día digitó `-5` y el programa calculó un IGV negativo y un total sin sentido. No faltaba código: faltaba probar un caso inválido y el valor frontera `0`.

**Activación de conocimientos previos**

¿Qué diferencia hay entre «mayor que cero» y «mayor o igual que cero»?

**Comprensión**

¿Qué tres tipos de caso deberías probar siempre para verificar una condición?

### 1.7 Ubicación en el curso

- Unidad: U1 - Estructuras secuenciales y condicionales.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Portafolio de Soluciones Algorítmicas: de la secuencia a la toma de decisiones.
- Avance del producto en esta sesión: expresiones booleanas, validación de datos y condicionales simples.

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
    class N3 today;
```

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 2. Decisión de una sola alternativa**

```mermaid
flowchart TB
    D{"¿Se cumple la condición?"} -->|Sí| A["Ejecuta el bloque"]
    D -->|No| B["No ejecuta el bloque"]
    A --> F["Continúa el programa"]
    B --> F
```

Lectura del diagrama: hasta ahora tu programa seguía un solo camino. Una **condición** puede activar un bloque adicional: si es verdadera se ejecuta; si es falsa, el programa continúa sin ejecutarlo. Después, el flujo sigue por la siguiente instrucción.

### 2.2 Operadores relacionales y lógicos

Un **operador relacional** compara dos valores y produce un `boolean` (`true` o `false`). Un **operador lógico** combina condiciones. Una **expresión booleana** es cualquier expresión cuyo resultado es verdadero o falso.

**Tabla 2. Operadores relacionales y lógicos**

| Operador | Significado | Ejemplo |
|---|---|---|
| `==` `!=` | Igual, distinto | `edad == 18` |
| `>` `<` `>=` `<=` | Mayor, menor, mayor o igual, menor o igual | `nota >= 13` |
| `&&` | Y: se cumplen las dos | `nota >= 13 && nota <= 20` |
| `||` | O: se cumple al menos una | `nota < 0 || nota > 20` |
| `!` | No: invierte el valor | `!activo` |

**Tabla 3. Tablas de verdad**

| A | B | A `&&` B | A `||` B |
|---|---|---|---|
| `true` | `true` | `true` | `true` |
| `true` | `false` | `false` | `true` |
| `false` | `true` | `false` | `true` |
| `false` | `false` | `false` | `false` |

**`Booleanas.java`**

```java
public class Booleanas {
    public static void main(String[] args) {
        int edad = 20;
        double ingresos = 1500;
        boolean tieneDni = true;

        System.out.println("edad >= 18              : " + (edad >= 18));
        System.out.println("edad == 17              : " + (edad == 17));
        System.out.println("edad != 20              : " + (edad != 20));
        System.out.println("mayor Y con DNI         : " + (edad >= 18 && tieneDni));
        System.out.println("menor O ingresos altos  : " + (edad < 18 || ingresos >= 1000));
        System.out.println("NO tiene DNI            : " + (!tieneDni));
    }
}
```

Salida esperada:

```text
edad >= 18              : true
edad == 17              : false
edad != 20              : false
mayor Y con DNI         : true
menor O ingresos altos  : true
NO tiene DNI            : false
```

**Error frecuente:** usar `=` en lugar de `==` para comparar. `=` asigna y `==` compara.

### 2.3 Condicional simple (`si`)

Una **condicional simple** ejecuta un bloque **solo si** la condición es verdadera; si es falsa, no ejecuta ese bloque y el programa continúa. Sirve para decisiones de una sola alternativa y para informar cuando un dato no es válido.

**Tabla 4. Condicional simple en Java y en pseudocódigo**

| Lenguaje | Forma | Cuándo la usas |
|---|---|---|
| Java | `if (condicion) { ... }` | Hay una acción que solo ocurre si se cumple la condición |
| Pseudocódigo | `SI condicion ENTONCES ... FIN SI` | Misma decisión, antes de traducirla a código |

Reglas que evitan errores: usa siempre llaves `{ }`, escribe la condición entre paréntesis y comprueba que su resultado sea `boolean`.

### 2.4 Validar datos antes de usarlos

Una **validación** comprueba que un dato sirve antes de calcular con él: un precio negativo o una nota de 25 no deben llegar al cálculo. Con una condicional simple puedes informar el error y comprobar después tres tipos de caso: **válido**, **inválido** y **de borde** (justo en el límite de la condición).

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** programación guiada de expresiones booleanas, decisiones simples y validaciones (Producto de la sesión en 1.4).

**Propósito de la actividad:** convertir reglas de una sola alternativa en condiciones correctas y comprobarlas con casos válidos, inválidos y de borde.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: una necesidad, poco código y una prueba. Si te atrasas, copia de la guía lo que te falta y continúa con el grupo.

**Actividades para realizar:**

- **3.1** Evaluar expresiones booleanas.
- **3.2** Resolver una decisión de una sola alternativa.
- **3.3** Validar datos antes de usarlos.
- **3.4** Diseñar casos válidos, inválidos y de borde.
- **3.5** Documentar y subir el avance.

### 3.1 Evaluar expresiones booleanas

**Necesidad:** predecir el valor de una condición antes de usarla. Ejecuta `Booleanas.java` (2.2): anota qué crees que imprimirá cada línea y luego compara. Cambia `edad` a `17` y repite.

**Producto del paso:** tus predicciones y las diferencias con lo que mostró el programa.

### 3.2 Resolver una decisión de una sola alternativa

**Necesidad:** el programa informa una propiedad del dato solo cuando se cumple la condición, sin usar más de una ruta encadenada.

**`ParImpar.java`**

```java
import java.util.Scanner;

public class ParImpar {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Número entero: ");
        int numero = sc.nextInt();

        if (numero % 2 == 0) {
            System.out.println(numero + " es par");
        }
        if (numero % 2 != 0) {
            System.out.println(numero + " es impar");
        }
    }
}
```

Salida esperada:

```text
Número entero: 7
7 es impar
```

**Producto del paso:** el programa probado con `7`, `0` y `-4`.

**Error frecuente:** `if (numero % 2 = 0)`. El operador de comparación es `==`.

### 3.3 Validar datos antes de usarlos

**Necesidad:** comprobar que una nota está entre `0` y `20` antes de emitir un resultado, e informar solo lo que corresponda según cada condición simple.

**`ValidarNota.java`**

```java
import java.util.Scanner;

public class ValidarNota {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Nota (0 a 20): ");
        int nota = sc.nextInt();

        // Validación: si la nota está fuera de rango, se informa el error
        if (nota < 0 || nota > 20) {
            System.out.println("Error: la nota debe estar entre 0 y 20.");
        }

        // Decisiones de una sola alternativa sobre valores válidos
        if (nota >= 13 && nota <= 20) {
            System.out.println("Aprobado");
        }
        if (nota >= 0 && nota < 13) {
            System.out.println("No aprobado");
        }
    }
}
```

Salida esperada con `13`:

```text
Nota (0 a 20): 13
Aprobado
```

Salida esperada con `25`:

```text
Nota (0 a 20): 25
Error: la nota debe estar entre 0 y 20.
```

**Producto del paso:** el programa ejecutado con una nota válida, una inválida y un valor frontera.

### 3.4 Diseñar casos válidos, inválidos y de borde

Un programa condicional falla casi siempre **en el límite** de una condición. Antes de darlo por bueno, prueba los valores justo antes, justo en y justo después de cada límite.

**Tabla 5. Casos de prueba de `ValidarNota`**

| Entrada (`nota`) | Resultado esperado | Tipo de caso |
|---|---|---|
| `20` | Aprobado | Válido, límite superior |
| `13` | Aprobado | Válido, frontera de aprobación |
| `12` | No aprobado | Válido, justo antes de la frontera |
| `0` | No aprobado | Válido, límite inferior |
| `-1` | Error: la nota debe estar entre 0 y 20. | Inválido |
| `21` | Error: la nota debe estar entre 0 y 20. | Inválido |

**Producto del paso:** esta tabla ejecutada contra tu programa, con una marca de aprobado o fallido en cada fila.

**Reto para quien termina antes** (elige uno; no está resuelto en la guía):

1. Valida que un precio sea mayor que cero usando una sola condición simple.
2. Informa si un número entero es múltiplo de 5 usando `%`.
3. Avisa cuando el stock de un producto sea menor que 5 unidades.

### 3.5 Documentar y subir el avance

Guarda los programas en `portafolio/u1/nivel2-intermedio/`, actualiza el `README.md` y sube el avance:

```powershell
git add .
git commit -m "S3: expresiones booleanas, condicionales simples y validaciones"
git tag s03
git push origin main --tags
```

**Producto del paso:** portafolio actualizado con la etiqueta `s03`.

**Evidencia de aprendizaje:** programas con expresiones booleanas y condicionales simples, validación de entradas y una tabla de casos válidos, inválidos y de borde ejecutada.

## 4. Crea: actividad autónoma

Tiempo: 2 h 30 min fuera del aula (HAA 2.5 h).

### 4.1 Actividad

**Resolver ejercicios con expresiones booleanas y condicionales simples, comprobando casos válidos, inválidos y de borde.** Agrega **cuatro problemas** del banco siguiente al nivel intermedio de tu portafolio usando solo la condicional simple (`if`). Para cada uno entrega: modelo Entrada-Proceso-Salida, pseudocódigo, programa y tabla de casos de prueba.

**Tabla 6. Banco de problemas con condicionales simples**

| N.º | Problema | Condición que debes evaluar |
|---|---|---|
| 1 | Aprobado (nota de 0 a 20) | `nota >= 13` |
| 2 | Mayoría de edad | `edad >= 18` |
| 3 | División segura | `divisor != 0` |
| 4 | Precio válido | `precio > 0` |
| 5 | Positivo, negativo o cero (tres `if` independientes) | `numero > 0`, `numero < 0`, `numero == 0` |
| 6 | Múltiplo de 5 | `numero % 5 == 0` |
| 7 | Aviso de stock mínimo | `stock < 5` |
| 8 | Año divisible por 4 | `anio % 4 == 0` |

Para cada problema incluye al menos un caso válido, un caso inválido (cuando aplique) y un valor frontera, y verifica el resultado esperado a mano.

### 4.2 Propósito

Demostrar que puedes construir expresiones booleanas y decisiones de una sola alternativa, y comprobarlas con casos válidos, inválidos y de borde sin acompañamiento.

El producto de la Unidad 1 se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del portafolio.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S03_ApellidoNombre.pdf
```

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas o salidas de consola con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Qué valor frontera cambió el resultado de una de tus condiciones? ¿Cómo lo descubriste?
```

**Anexo: Feedback de la sesión** (última hoja del PDF)

1. ¿Cuál es el aprendizaje más importante que te llevas de la clase de hoy?
2. ¿Qué punto de la clase te resultó más confuso o te dejó con dudas?
3. ¿Tienes alguna pregunta que te gustaría que sea respondida la siguiente clase?
4. Sobre tu nivel de comprensión: ¡Entendido! / Más o menos / Necesito ayuda.
5. ¿Cómo puedo ayudarte a comprender mejor el tema?
6. ¿Cómo te autoevaluarías? Muy comprometido/a / Comprometido/a / Poco comprometido/a.
7. Mi satisfacción con la clase fue... (del 1 al 10).

### 4.4 Criterios mínimos de aceptación

- El archivo respeta el nombre solicitado.
- Se entregan cuatro problemas con modelo Entrada-Proceso-Salida, pseudocódigo, programa y tabla de casos de prueba.
- Se usan operadores relacionales y lógicos y únicamente condicionales simples (`if`).
- Cada tabla de pruebas incluye casos válidos, inválidos (si aplica) y valores frontera con su resultado verificado.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Qué diferencia hay entre `==` y `=`?
2. ¿Qué producen `&&` y `||` en una expresión booleana?
3. ¿Qué valor frontera probaste y qué esperabas obtener?
4. ¿Por qué validaste antes de usar el dato?
5. Cambia en vivo un límite de tu condición y predice qué casos cambian.

### 4.6 Rúbrica de evaluación

**Tabla 7. Rúbrica de evaluación de la sesión**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Expresiones booleanas* | 25 | Usa correctamente operadores relacionales y lógicos, con `==` y `=` bien distinguidos. | Expresiones correctas con detalles menores. | Errores de lógica en algún límite o comparación. | Las expresiones son incorrectas. | |
| 2. Condicionales simples* | 25 | Aplica `if` para decisiones de una sola alternativa y validaciones, sin ambigüedad. | Condicionales correctas con detalles menores. | Condiciones incompletas o mal formuladas. | No usa condicionales simples. | |
| 3. Validación y casos de prueba* | 25 | Valida antes de usar los datos y prueba casos válidos, inválidos y de borde con resultados verificados. | Prueba casos con cobertura parcial. | Prueba solo casos válidos o sin verificar resultados. | No valida ni prueba. | |
| 4. Coherencia y documentación del portafolio* | 25 | Modelo, pseudocódigo, programa y resultados son coherentes, con progresión verificable desde el nivel inicial. | Coherencia correcta con detalles menores de documentación. | Documentación incompleta o resultados inconsistentes. | No documenta ni muestra coherencia. | |

\* Agregado manual (el criterio no es cita literal del sílabo).

Nota de la sesión = suma de (`Peso` / 100 × `Puntos del nivel obtenido`) = ____ / 20.

Esta rúbrica califica la **Evaluación de Sesiones (ES)** de S3, de carácter individual y con peso **5% en la semana 5** dentro de la Unidad I; **no es la nota final del curso** ni la rúbrica del producto de la unidad (EP, 20% en S5).

Para usar la rúbrica con IA, solicita:

```text
Evalúa el PDF usando la rúbrica de la sesión (A=20, B=15, C=10, D=5).
Justifica cada nivel y verifica los casos válidos, inválidos y de borde.
Calcula la nota: suma de (Peso/100 × Puntos). Indica 2 fortalezas y 2 recomendaciones.
```

## 5. Cierre

Tiempo: 5 min.

**Resumen breve:** tus programas ahora comparan, combinan condiciones, validan datos y se prueban en los límites.

**Dinámica participativa:** en una ronda, cada estudiante dice un valor frontera que probó y qué esperaba obtener.

**Metacognición:** ¿en qué límite cometiste un error y cómo lo corregiste?

**Proyección:** en S4 trabajarás condicionales compuestas, múltiples y anidadas para atender escenarios con varias rutas de decisión.

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/
