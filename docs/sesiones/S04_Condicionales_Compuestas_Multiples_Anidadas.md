# S4 - Condicionales compuestas, múltiples y anidadas
Semana 4: 28/03/2027 - 03/04/2027 · HAA: 2.5 h

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Cuando un problema tiene varias rutas de decisión, una sola condición no basta: hay que elegir entre dos caminos excluyentes, recorrer rangos o hacer que una decisión dependa de otra, y comprobar cada ruta con casos de entrada representativos. Hoy completas las estructuras condicionales de la Unidad I y decides cuándo conviene cada una.

### 1.2 Índice

1. Condicional compuesta (`si-no`).
2. Condicional múltiple y `switch`.
3. Condicional anidada.
4. Elección de la estructura y verificación de cada ruta.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Implementar** soluciones con condicionales compuestas, múltiples y anidadas para atender escenarios con varias rutas de decisión, y verificar el resultado de cada ruta lógica con casos de entrada representativos.

### 1.4 Producto de sesión

Programas `Bisiesto`, `Evaluacion`, `DescuentoMarket` y `CategoriaProducto`, con una tabla de casos frontera ejecutada.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual — Aprendizaje Basado en Problemas (1.1) | Revisar tu portafolio de S3 y el caso de 1.6; enumerar las rutas de decisión de cada regla antes de programar. | Guía de la sesión 3 y esta guía. |
| Clase presencial — Desarrollo incremental y verificación manual (1.4), Desarrollo guiado por especificaciones (1.5) | Se especifican primero las rutas y sus casos de prueba; el docente escribe en vivo las soluciones y cada estudiante las replica, las modifica y comprueba cada camino. | Pasos 3.1 a 3.6 de esta guía. |
| Evaluación formativa — Proyectos (1.3), Desarrollo incremental y verificación manual (1.4) | Revisión de las rutas ejecutando casos representativos y frontera; la evidencia se incorpora al portafolio de la unidad. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

Estrategias metodológicas del sílabo VI aplicadas en esta sesión: **Aprendizaje Basado en Problemas (1.1)**, **Estudios de caso (1.2)**, **Proyectos (1.3)**, **Desarrollo incremental y verificación manual (1.4)** y **Desarrollo guiado por especificaciones (1.5)**.

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: la promoción que regalaba la tienda

Una tienda anunció 15% de descuento desde S/ 500. El programa de caja comparaba con `>` en lugar de `>=`, así que quien compraba exactamente S/ 500 no recibía el descuento y reclamaba. Otro día, una condición mal ordenada aplicaba el 10% a compras de S/ 800. En ambos casos el error estaba en la ruta o en el límite de la condición, no en el cálculo.

**Activación de conocimientos previos**

¿Qué diferencia hay entre «más de S/ 500» y «desde S/ 500»?

**Comprensión**

¿Qué compra tendrías que probar para descubrir el error del descuento de la tienda?

### 1.7 Ubicación en el curso

- Unidad: U1 - Estructuras secuenciales y condicionales.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Portafolio de Soluciones Algorítmicas: de la secuencia a la toma de decisiones.
- Avance del producto en esta sesión: condicionales compuestas, múltiples y anidadas, con verificación de cada ruta.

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
    class N4 today;
```

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 2. Varias rutas de decisión**

```mermaid
flowchart TB
    D{"¿Se cumple la condición?"} -->|Sí| A["Bloque verdadero"]
    D -->|No| B["Bloque falso"]
    A --> F["Continúa el programa"]
    B --> F
```

Lectura del diagrama: en S3 una condición solo activaba un bloque o lo omitía. Ahora cada decisión puede llevar a **dos caminos excluyentes**, o encadenarse para atender **varios rangos** o **decisiones que dependen de otras**. Al final, todas las rutas se vuelven a unir y el programa continúa.

### 2.2 Condicional compuesta (`si-no`)

La **condicional compuesta** (`if` / `else`) elige entre dos caminos excluyentes: se ejecuta uno u otro, nunca los dos. Retoma los operadores relacionales y lógicos y las expresiones booleanas de S3.

**Tabla 2. Estructuras condicionales de Java**

| Estructura | Úsala cuando | Forma |
|---|---|---|
| `if` simple (S3) | Hay una acción que solo ocurre si se cumple la condición | `if (c) { ... }` |
| `if` / `else` (compuesta) | Hay dos caminos excluyentes | `if (c) { ... } else { ... }` |
| `if` / `else if` / `else` (múltiple) | Hay varios rangos o casos, y solo uno aplica | `if (c1) ... else if (c2) ... else ...` |
| `if` anidado | Una decisión depende de otra | `if (c1) { if (c2) ... }` |
| `switch` | Se compara una sola variable con valores exactos | `switch (x) { case 1: ... break; }` |
| Operador ternario | Se asigna uno de dos valores según una condición | `x = c ? a : b;` |

**`Bisiesto.java`**

```java
import java.util.Scanner;

public class Bisiesto {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Año: ");
        int anio = sc.nextInt();

        // Es bisiesto si es divisible por 4 y no por 100, salvo que lo sea por 400
        boolean esBisiesto = (anio % 4 == 0 && anio % 100 != 0) || anio % 400 == 0;

        if (esBisiesto) {
            System.out.println(anio + " es bisiesto");
        } else {
            System.out.println(anio + " no es bisiesto");
        }
    }
}
```

Pruébalo con `2024` (bisiesto), `2023`, `1900` (divisible por 100 y no por 400: no es bisiesto) y `2000`.

Salida esperada:

```text
Año: 1900
1900 no es bisiesto
```

### 2.3 Condicional múltiple

La **condicional múltiple** (`if` / `else if` / `else`) atiende varios rangos o casos, de modo que solo se ejecuta la primera ruta cuya condición sea verdadera. Por eso los rangos se ordenan de mayor a menor y la validación va primero.

**`Evaluacion.java`**

```java
import java.util.Scanner;

public class Evaluacion {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Nota (0 a 20): ");
        int nota = sc.nextInt();

        String resultado;
        if (nota < 0 || nota > 20) {
            resultado = "Nota inválida";
        } else if (nota >= 18) {
            resultado = "Excelente";
        } else if (nota >= 15) {
            resultado = "Bueno";
        } else if (nota >= 13) {
            resultado = "Suficiente";
        } else {
            resultado = "Insuficiente";
        }

        System.out.println("Resultado: " + resultado);
    }
}
```

Salida esperada:

```text
Nota (0 a 20): 16
Resultado: Bueno
```

**Error frecuente:** poner `nota >= 13` antes de `nota >= 18`: toda nota alta caería en "Suficiente" y los rangos siguientes nunca se evaluarían.

### 2.4 Condicional anidada

Una **condicional anidada** coloca una decisión dentro de otra: la decisión interna solo se evalúa cuando se cumple la condición externa. Es útil cuando una validación debe proteger a las decisiones posteriores.

**`DescuentoMarket.java`**

```java
import java.util.Locale;
import java.util.Scanner;

public class DescuentoMarket {
    public static void main(String[] args) {
        Locale.setDefault(Locale.US);
        Scanner sc = new Scanner(System.in);

        System.out.print("Monto de la compra (S/): ");
        double monto = sc.nextDouble();
        System.out.print("¿Cliente frecuente? (s/n): ");
        char frecuente = sc.next().toLowerCase().charAt(0);

        if (monto <= 0) {
            System.out.println("Error: el monto debe ser mayor que cero.");
        } else {
            double porcentaje;
            if (monto >= 500) {
                porcentaje = 15;
            } else if (monto >= 200) {
                porcentaje = 10;
            } else {
                porcentaje = 0;
            }
            if (frecuente == 's') {
                porcentaje += 5;
            }

            double descuento = monto * porcentaje / 100;
            System.out.printf("Descuento: %.0f%% = S/ %.2f%n", porcentaje, descuento);
            System.out.printf("A pagar  : S/ %.2f%n", monto - descuento);
        }
    }
}
```

Salida esperada:

```text
Monto de la compra (S/): 250
¿Cliente frecuente? (s/n): s
Descuento: 15% = S/ 37.50
A pagar  : S/ 212.50
```

Comprueba a mano: `250` está entre `200` y `500`, o sea `10%`; más `5%` por ser frecuente: `15%` de `250` es `37.50`.

**Error frecuente:** `char frecuente = sc.next();`. `next()` devuelve un `String`; para obtener un `char` usa `.charAt(0)`.

### 2.5 `switch` y operador ternario

Cuando se compara **una sola variable con valores exactos**, el `switch` resulta más claro que una cadena de `if`. El operador ternario (`condicion ? valorSi : valorNo`) es una forma compacta de asignar uno de dos valores.

**`CategoriaProducto.java`**

```java
import java.util.Scanner;

public class CategoriaProducto {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Código de categoría (P, O o L): ");
        char codigo = sc.next().toUpperCase().charAt(0);

        // switch clásico: cada caso termina con break
        String categoria;
        switch (codigo) {
            case 'P':
                categoria = "Periféricos";
                break;
            case 'O':
                categoria = "Oficina";
                break;
            case 'L':
                categoria = "Limpieza";
                break;
            default:
                categoria = "Sin categoría";
        }

        // switch moderno (Java 14 o superior): una expresión que devuelve un valor
        String iva = switch (codigo) {
            case 'P', 'O' -> "Gravado con IGV";
            case 'L' -> "Gravado con IGV";
            default -> "Verificar";
        };

        int stock = 0;
        String estado = stock > 0 ? "Disponible" : "Agotado";   // operador ternario

        System.out.println("Categoría: " + categoria);
        System.out.println("Tributo   : " + iva);
        System.out.println("Estado    : " + estado);
    }
}
```

Salida esperada:

```text
Código de categoría (P, O o L): o
Categoría: Oficina
Tributo   : Gravado con IGV
Estado    : Agotado
```

Reglas que evitan errores: usa siempre llaves `{ }`, ordena los rangos de modo que cada `else if` descarte los anteriores, y en el `switch` clásico cierra cada caso con `break` (si lo olvidas, la ejecución «cae» al caso siguiente).

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** programación guiada de decisiones del `market`: clasificar, validar y descontar (Producto de la sesión en 1.4).

**Propósito de la actividad:** elegir la condicional compuesta, múltiple o anidada según el escenario y verificar el resultado de cada ruta lógica.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: una necesidad, poco código y una prueba para cada ruta. Si te atrasas, copia de la guía lo que te falta y continúa con el grupo.

**Actividades para realizar:**

- **3.1** Decidir entre dos caminos.
- **3.2** Elegir entre varios rangos.
- **3.3** Validar y decidir con condiciones anidadas.
- **3.4** Usar `switch` y el operador ternario.
- **3.5** Diseñar casos de prueba con valores frontera.
- **3.6** Documentar y subir el avance.

### 3.1 Decidir entre dos caminos

**Necesidad:** resolver una condición compuesta con dos rutas excluyentes. Ejecuta `Bisiesto.java` (2.2) con `2024`, `2023`, `1900` y `2000`, y anota qué ruta se toma en cada caso.

**Producto del paso:** los cuatro casos ejecutados, en especial `1900` y `2000`.

### 3.2 Elegir entre varios rangos

Ejecuta `Evaluacion.java` (2.3) y comprueba cada rango con `20`, `18`, `17`, `13`, `12`, `0` y `25`.

**Producto del paso:** el programa probado en todos los rangos y en el caso inválido.

### 3.3 Validar y decidir con condiciones anidadas

Ejecuta `DescuentoMarket.java` (2.4) con `250` y `s`, con `250` y `n`, con `500`, con `199.99` y con `-5`. Verifica que la validación externa proteja las decisiones internas.

**Producto del paso:** el programa probado en cada ruta de decisión.

### 3.4 Usar `switch` y el operador ternario

Ejecuta `CategoriaProducto.java` (2.5) con `P`, `l` y un código inexistente como `X`.

**Producto del paso:** el programa probado con un código válido en minúsculas y uno inválido.

### 3.5 Diseñar casos de prueba con valores frontera

Un programa condicional falla casi siempre **en el límite** de una condición. Antes de dar por bueno un programa, prueba los valores justo antes, justo en y justo después de cada límite.

**Tabla 3. Casos de prueba de `Evaluacion` (valores frontera)**

| Entrada (`nota`) | Resultado esperado | Qué comprueba |
|---|---|---|
| `20` | Excelente | Límite superior del rango válido |
| `18` | Excelente | Primer valor de "Excelente" |
| `17` | Bueno | Último valor antes de "Excelente" |
| `13` | Suficiente | Primer valor que aprueba |
| `12` | Insuficiente | Último valor que no aprueba |
| `0` | Insuficiente | Límite inferior del rango válido |
| `-1` y `21` | Nota inválida | Fuera del rango |

**Producto del paso:** esta tabla ejecutada contra tu programa, con una marca de aprobado o fallido en cada fila.

**Reto para quien termina antes** (elige uno; no está resuelto en la guía):

1. Clasifica un triángulo como equilátero, isósceles o escaleno, verificando primero que los lados formen un triángulo.
2. Calcula el índice de masa corporal y clasifícalo.
3. Calcula la tarifa de un estacionamiento: S/ 3 por cada una de las dos primeras horas y S/ 2 por hora adicional.

### 3.6 Documentar y subir el avance

Guarda `Bisiesto` (condicional compuesta) en `portafolio/u1/nivel2-intermedio/` y `Evaluacion`, `DescuentoMarket` y `CategoriaProducto` (condicionales múltiples y anidadas) en `portafolio/u1/nivel3-avanzado/`. Actualiza el `README.md` y sube el avance:

```powershell
git add .
git commit -m "S4: condicionales compuestas, multiples y anidadas"
git tag s04
git push origin main --tags
```

**Producto del paso:** portafolio actualizado con la etiqueta `s04`.

**Evidencia de aprendizaje:** programas con condicionales compuestas, múltiples y anidadas, y una tabla de casos frontera ejecutada.

## 4. Crea: actividad autónoma

Tiempo: 2 h 30 min fuera del aula (HAA 2.5 h).

### 4.1 Actividad

**Practicar la elección de la estructura condicional adecuada (compuesta, múltiple o anidada) y verificar el resultado de cada ruta lógica con casos de entrada representativos.** Resuelve **cinco problemas** del banco siguiente y ubícalos en el nivel intermedio o avanzado según la estructura utilizada. Para cada uno entrega: modelo Entrada-Proceso-Salida, pseudocódigo, programa y tabla de casos de prueba con valores frontera.

**Tabla 4. Banco de problemas con varias rutas de decisión**

| N.º | Problema | Estructura sugerida |
|---|---|---|
| 1 | Aprobado o reprobado (nota de 0 a 20) | Condicional compuesta |
| 2 | División segura (el divisor no puede ser cero) | Condicional compuesta con validación |
| 3 | El mayor de dos números | Condicional compuesta |
| 4 | Clasificación por etapa de la vida (niño, adolescente, joven, adulto, adulto mayor) | Condicional múltiple |
| 5 | Calculadora básica con operador `+`, `-`, `*`, `/` | `switch` |
| 6 | Tipo de triángulo, validando que sea un triángulo | Condicional anidada |
| 7 | Tarifa de estacionamiento por horas | Condicional múltiple |
| 8 | Beca universitaria según promedio y situación | Condicional anidada |
| 9 | Días de un mes de un año dado | `switch` y condicional compuesta |
| 10 | Impuesto a la renta por tramos | Condicional múltiple |

Para cada problema comprueba cada ruta con casos representativos: al menos un caso normal, uno de borde y uno inválido (cuando aplique).

### 4.2 Propósito

Demostrar que puedes elegir la estructura condicional adecuada a cada escenario y verificar el resultado de cada ruta lógica sin acompañamiento.

El producto de la Unidad 1 se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del portafolio.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S04_ApellidoNombre.pdf
```

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas o salidas de consola con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Por qué elegiste una condicional compuesta, múltiple o anidada en uno de tus problemas? ¿Qué valor frontera verificó la ruta?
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
- Se entregan cinco problemas con modelo Entrada-Proceso-Salida, pseudocódigo, programa y tabla de casos de prueba.
- Se elige correctamente entre condicional compuesta, múltiple o anidada (y `switch` cuando corresponda).
- La validación de datos va antes del cálculo y cada ruta lógica se verifica con casos representativos y frontera.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Cuándo conviene una condicional compuesta y cuándo una múltiple?
2. ¿Por qué ordenaste los `else if` de esa manera?
3. ¿Qué valor frontera probaste y qué esperabas?
4. ¿Por qué anidaste una condición dentro de otra en ese problema?
5. Cambia en vivo un límite de tu condición y predice qué rutas cambian.

### 4.6 Rúbrica de evaluación

**Tabla 5. Rúbrica de evaluación de la sesión**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Condicionales compuestas y elección de estructura* | 25 | Elige la estructura adecuada (compuesta, múltiple, anidada o `switch`) y justifica la decisión. | Elección correcta con algún detalle mejorable. | Usa una sola estructura para todos los casos. | No aplica condicionales compuestas. | |
| 2. Condicionales múltiples y anidadas* | 25 | Ordena los rangos y anida las decisiones sin ambigüedad, protegiendo el cálculo con la validación. | Estructuras correctas con detalles menores. | Rangos mal ordenados o validación posterior al cálculo. | No usa múltiples ni anidadas. | |
| 3. Verificación de cada ruta lógica* | 25 | Prueba cada ruta con casos normales, de borde e inválidos, con resultados verificados. | Prueba las rutas principales, con cobertura parcial. | Prueba solo algunos casos o sin verificar resultados. | No verifica rutas. | |
| 4. Coherencia y progresión del portafolio* | 25 | Modelo, pseudocódigo, programa y resultados son coherentes, con progresión verificable al nivel avanzado. | Coherencia correcta con detalles menores de documentación. | Documentación incompleta o progresión poco clara. | No documenta ni muestra progresión. | |

\* Agregado manual (el criterio no es cita literal del sílabo).

Nota de la sesión = suma de (`Peso` / 100 × `Puntos del nivel obtenido`) = ____ / 20.

Esta rúbrica califica la **Evaluación de Sesiones (ES)** de S4, de carácter individual y con peso **5% en la semana 5** dentro de la Unidad I; **no es la nota final del curso** ni la rúbrica del producto de la unidad (EP, 20% en S5).

Para usar la rúbrica con IA, solicita:

```text
Evalúa el PDF usando la rúbrica de la sesión (A=20, B=15, C=10, D=5).
Justifica cada nivel y verifica el resultado de cada ruta lógica con los casos frontera.
Calcula la nota: suma de (Peso/100 × Puntos). Indica 2 fortalezas y 2 recomendaciones.
```

## 5. Cierre

Tiempo: 5 min.

**Resumen breve:** tus programas ahora atienden varias rutas de decisión con condicionales compuestas, múltiples y anidadas, y verificas cada ruta en los límites.

**Dinámica participativa:** en una ronda, cada estudiante dice qué estructura eligió para un problema con varias rutas y por qué.

**Metacognición:** ¿qué ruta lógica te costó más ordenar y cómo la verificaste?

**Proyección:** en S5 resolverás la evaluación teórico-práctica y presentarás y sustentarás el Portafolio de Soluciones Algorítmicas de la Unidad I.

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/
