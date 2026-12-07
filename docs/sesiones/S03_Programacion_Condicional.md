# S1 - Programación condicional

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Un programa que siempre hace lo mismo sirve de poco: la vida real exige decidir. ¿Cuánto descuento corresponde a esta compra? ¿Hay stock suficiente? ¿La nota aprueba? Hoy enseñas a tu programa a decidir, y a no equivocarse justo en los límites.

### 1.2 Índice

1. Operadores relacionales y lógicos.
2. Expresiones booleanas.
3. Condicionales simples, compuestas, múltiples y anidadas.
4. Validación de datos.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Implementar** decisiones y validaciones para distintos escenarios de un problema, y verificarlas con valores frontera.

### 1.4 Producto de sesión

Programas `Booleanas`, `ParImpar`, `Bisiesto`, `Evaluacion`, `DescuentoMarket` y `CategoriaProducto` con una tabla de casos frontera ejecutada.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Revisar tu portafolio de S2 y el caso de 1.6. Repasar los operadores aritméticos. | Guía de la sesión 2 y esta guía. |
| Clase presencial | El docente escribe en vivo las decisiones del `market`; cada estudiante las replica, las modifica y las prueba con valores frontera. | Pasos 3.1 a 3.7 de esta guía. |
| Evaluación formativa | Revisión de los programas ejecutando. La evidencia se completa fuera del aula. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: la promoción que regalaba la tienda

Una tienda anunció 15% de descuento desde S/ 500. El programa de caja comparaba con `>` en lugar de `>=`, así que quien compraba exactamente S/ 500 no recibía el descuento y reclamaba. Otro día, una condición mal ordenada aplicaba el 10% a compras de S/ 800. En ambos casos el error estaba en el límite de la condición, no en el cálculo.

**Preguntas de análisis**

**Activación de conocimientos previos**

1. ¿Qué diferencia hay entre `>` y `>=`?
2. ¿Qué crees que ocurre si el cliente ingresa una nota de 25 en un sistema que va de 0 a 20?

**Comprensión**

1. ¿Por qué los valores frontera son los más importantes de probar?
2. ¿Cuándo conviene `switch` y cuándo una cadena de `if`?

### 1.7 Ubicación en el curso

- Unidad: U1 - Estructuras secuenciales y condicionales.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Portafolio de Soluciones Algorítmicas: de la secuencia a la toma de decisiones.
- Avance del producto en esta sesión: decisiones, validaciones y casos frontera.

**Figura 1. Roadmap del producto de la unidad**

```mermaid
flowchart TB
    N1["S1: Introducción"]
    N2["S2: Secuencial"]
    N3["S3: Condicional"]
    N4["S4: Funciones y pruebas"]
    N5["S5: Evaluación U1"]
    N1 --> N2 --> N3 --> N4 --> N5
    classDef today fill:#ffe08a,stroke:#9a6b00,stroke-width:2px,color:#111;
    class N3 today;
```

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 2. Decisión simple, compuesta y múltiple**

```mermaid
flowchart TB
    D{"¿Se cumple la condición?"} -->|Sí| A["Bloque verdadero"]
    D -->|No| B["Bloque falso"]
    A --> F["Continúa el programa"]
    B --> F
```

Lectura del diagrama: hasta ahora tu programa seguía un solo camino. Una **condición** divide el camino en dos: si es verdadera se ejecuta un bloque; si es falsa, otro. Después los dos caminos se vuelven a unir.

### 2.2 Operadores relacionales y lógicos

Un **operador relacional** compara dos valores y produce un `boolean` (`true` o `false`). Un **operador lógico** combina condiciones. Una **expresión booleana** es cualquier expresión cuyo resultado es verdadero o falso.

**Tabla 2. Operadores relacionales y lógicos**

| Operador | Significado | Ejemplo |
|---|---|---|
| `==` `!=` | Igual, distinto | `edad == 18` |
| `>` `<` `>=` `<=` | Mayor, menor, mayor o igual, menor o igual | `nota >= 13` |
| `&&` | Y: se cumplen las dos | `edad >= 18 && tieneDni` |
| `||` | O: se cumple al menos una | `edad < 18 || ingresos >= 1000` |
| `!` | No: invierte el valor | `!tieneDni` |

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

### 2.3 Estructuras condicionales

Una **estructura condicional** ejecuta un bloque según una condición. Java ofrece cuatro formas.

**Tabla 4. Estructuras condicionales de Java**

| Estructura | Úsala cuando | Forma |
|---|---|---|
| `if` simple | Hay una acción que solo ocurre si se cumple la condición | `if (c) { ... }` |
| `if` / `else` (compuesta) | Hay dos caminos excluyentes | `if (c) { ... } else { ... }` |
| `if` / `else if` / `else` (múltiple) | Hay varios rangos o casos, y solo uno aplica | `if (c1) ... else if (c2) ... else ...` |
| `if` anidado | Una decisión depende de otra | `if (c1) { if (c2) ... }` |
| `switch` | Se compara una sola variable con valores exactos | `switch (x) { case 1: ... break; }` |
| Operador ternario | Se asigna uno de dos valores según una condición | `x = c ? a : b;` |

Reglas que evitan errores: usa siempre llaves `{ }`, ordena los rangos de modo que cada `else if` descarte los anteriores, y en el `switch` clásico cierra cada caso con `break` (si lo olvidas, la ejecución "cae" al caso siguiente).

### 2.4 Validar datos antes de usarlos

Una **validación** comprueba que un dato sirve antes de calcular con él. Es la primera decisión de casi todo programa: un precio negativo o una nota de 25 no deben llegar al cálculo. Por eso la validación va **primero** y, si falla, el programa informa el error y no continúa.

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** programación guiada de decisiones del `market`: clasificar, validar y descontar (Producto de la sesión en 1.4).

**Propósito de la actividad:** convertir reglas del negocio en condiciones que el programa evalúa correctamente, incluidos los casos límite.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: una necesidad, poco código y una prueba. Cada paso indica su modo: **en vivo** (el docente escribe y tú escribes a la par) o **replica** (lo escribes tú, con la guía). Si te atrasas, copia de la guía lo que te falta y continúa con el grupo.

**Actividades para realizar:**

- **3.1** Evaluar expresiones booleanas.
- **3.2** Decidir entre dos caminos.
- **3.3** Elegir entre varios rangos.
- **3.4** Validar y decidir con condiciones anidadas.
- **3.5** Usar `switch` y el operador ternario.
- **3.6** Diseñar casos de prueba con valores frontera.
- **3.7** Documentar y subir el avance.

### 3.1 Evaluar expresiones booleanas

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** predecir el valor de una condición antes de usarla. Ejecuta `Booleanas.java` (2.2): anota qué crees que imprimirá cada línea y luego compara. Cambia `edad` a `17` y repite.

**Producto del paso:** tus predicciones y las diferencias con lo que mostró el programa.

### 3.2 Decidir entre dos caminos

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** el programa responde distinto según el dato. Dos casos: par o impar con el operador `%`, y año bisiesto con una condición compuesta.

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
        } else {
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

**Producto del paso:** los dos programas con sus pruebas, incluidos `1900` y `2000`.

**Error frecuente:** `if (numero % 2 = 0)`. El operador de comparación es `==`.

### 3.3 Elegir entre varios rangos

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** convertir una nota de 0 a 20 en una evaluación cualitativa. Cada rango se prueba de mayor a menor, y el rango inválido se descarta primero.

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

**Producto del paso:** el programa probado con `20`, `18`, `17`, `13`, `12`, `0` y `25`.

**Error frecuente:** poner `nota >= 13` antes de `nota >= 18`: toda nota alta caería en "Suficiente" y los rangos siguientes nunca se evaluarían.

### 3.4 Validar y decidir con condiciones anidadas

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** el cajero del `market` calcula el descuento de una compra. Reglas: el monto debe ser mayor que cero; desde S/ 200 se descuenta el 10%, desde S/ 500 el 15%; los clientes frecuentes reciben 5% adicional. La validación va primero.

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

**Producto del paso:** el programa probado con `250` y `s`, con `250` y `n`, con `500`, con `199.99` y con `-5`.

**Error frecuente:** `char frecuente = sc.next();`. `next()` devuelve un `String`; para obtener un `char` usa `.charAt(0)`.

### 3.5 Usar `switch` y el operador ternario

**Modo: replica.** Lo escribes tú, con la guía; el docente acompaña.

**Necesidad:** traducir un código de categoría a su nombre. Como se compara una sola variable con valores exactos, el `switch` es más claro que una cadena de `if`.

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

**Producto del paso:** el programa probado con `P`, `l` y un código inexistente como `X`.

### 3.6 Diseñar casos de prueba con valores frontera

**Modo: en vivo.** El docente escribe y tú escribes a la par.

Un programa condicional falla casi siempre **en el límite** de una condición. Antes de dar por bueno un programa, prueba los valores justo antes, justo en y justo después de cada límite.

**Tabla 5. Casos de prueba de la función de evaluación (valores frontera)**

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

### 3.7 Documentar y subir el avance

Guarda los programas en `portafolio/u1/nivel2-intermedio/`, actualiza el `README.md` y sube el avance:

```powershell
git add .
git commit -m "S3: programacion condicional con validaciones"
git tag s03
git push origin main --tags
```

**Producto del paso:** portafolio actualizado con la etiqueta `s03`.

**Evidencia de aprendizaje:** programas con condicionales simples, compuestas, múltiples y anidadas, validación de entradas y una tabla de casos frontera ejecutada.

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

Agrega **cinco problemas condicionales** al nivel intermedio de tu portafolio: tres del banco siguiente y dos **de tu proyecto**. Para cada uno entrega: el modelo Entrada-Proceso-Salida, el pseudocódigo, el programa, y una tabla de casos de prueba con los valores frontera y su resultado.

**Tabla 6. Banco de problemas condicionales**

| N.º | Problema | Estructura que debes usar |
|---|---|---|
| 1 | Aprobado o reprobado (nota de 0 a 20) | `if` / `else` |
| 2 | Mayoría de edad según el país de origen | Condición compuesta (`&&`) |
| 3 | División segura (el divisor no puede ser cero) | `if` / `else` con validación |
| 4 | El mayor de tres números distintos | `if` anidado o compuesto |
| 5 | Clasificación por etapa de la vida (niño, adolescente, joven, adulto, adulto mayor) | `if` / `else if` |
| 6 | Calculadora básica con operador `+`, `-`, `*`, `/` | `switch` |
| 7 | Tipo de triángulo, validando que sea un triángulo | `if` anidado |
| 8 | Tarifa de estacionamiento por horas | `if` / `else if` |
| 9 | Beca universitaria según promedio y situación | `if` anidado |
| 10 | Días de un mes de un año dado | `switch` y `if` |
| 11 | Índice de masa corporal y su categoría | `if` / `else if` |
| 12 | Impuesto a la renta por tramos | `if` / `else if` |

Los dos problemas de tu proyecto deben aplicar **una regla del negocio** con al menos tres caminos distintos (por ejemplo, descuentos por tramos, estado del stock o categoría de un cliente).

### 4.2 Propósito

Demostrar que puedes traducir reglas de negocio a condiciones correctas y probarlas, incluidos los límites.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de ciclo del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S03_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas o salidas de consola con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Qué condición tuvo un error en el límite en alguno de tus programas? ¿Cómo lo descubriste?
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
- Se entregan cinco problemas con modelo, pseudocódigo, programa y tabla de casos de prueba.
- Se usan condicionales simples, compuestas, múltiples y anidadas.
- La validación de datos va antes del cálculo.
- Cada tabla de pruebas incluye valores frontera y su resultado.
- Dos de los problemas aplican reglas del proyecto del estudiante.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Qué diferencia hay entre `==` y `=`?
2. ¿Por qué ordenaste los `else if` de esa manera?
3. ¿Qué valor frontera probaste y qué esperabas?
4. ¿Por qué validaste antes de calcular?
5. Cambia en vivo un límite de tu condición y predice qué casos cambian.

### 4.6 Rúbrica de evaluación

**Tabla 7. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Condiciones y expresiones booleanas* | 25 | Las expresiones son correctas y coherentes con las reglas del problema. | Expresiones correctas con detalles menores. | Errores de lógica en algún límite. | Las condiciones son incorrectas. | |
| 2. Uso de estructuras condicionales* | 25 | Elige y usa correctamente condicionales simples, compuestas, múltiples y anidadas. | Usa las estructuras con alguna elección mejorable. | Usa una sola estructura para todo. | No usa condicionales. | |
| 3. Validación y casos frontera* | 25 | Valida antes de calcular y prueba los valores frontera con resultados verificados. | Valida y prueba, con casos frontera parciales. | Valida o prueba, pero no ambas. | No valida ni prueba. | |
| 4. Reglas del proyecto propio* | 25 | Dos problemas del proyecto con reglas claras y tres o más caminos. | Problemas del proyecto correctos con detalles menores. | Reglas simples o poco relacionadas con el proyecto. | No hay problemas del proyecto. | |

\* Agregado manual (el criterio no es cita literal del sílabo).

Nota final = suma de (`Peso` / 100 × `Puntos del nivel obtenido`) = ____ / 20.

Para usar la rúbrica con IA, solicita:

```text
Evalúa el PDF usando la rúbrica de la sesión (A=20, B=15, C=10, D=5).
Justifica cada nivel, verifica reloj y usuario visibles y coherencia con los commits.
Calcula la nota: suma de (Peso/100 × Puntos). Indica 2 fortalezas y 2 recomendaciones.
```

## 5. Cierre

Tiempo: 5 min.

**Resumen breve:** tus programas ahora deciden: comparan, combinan condiciones, validan datos y se prueban en los límites.

**Dinámica participativa:** en una ronda, cada estudiante dice un valor frontera que probó y qué esperaba obtener.

**Metacognición:** ¿en qué límite cometiste un error y cómo lo corregiste?

**Proyección:** en S4 organizarás estas decisiones en funciones y las probarás de forma automática.

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/
- Condori Coaquira, A. R. (2026). *Java Programming Basics 2: estructuras condicionales* [Diapositivas del curso]. Universidad Peruana Unión.

