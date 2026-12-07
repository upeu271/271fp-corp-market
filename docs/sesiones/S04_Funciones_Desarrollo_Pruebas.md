# S1 - Funciones y desarrollo guiado por pruebas

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Un programa de cien líneas en un solo bloque es difícil de leer, de probar y de corregir. Los programas reales se dividen en funciones pequeñas con un nombre claro, y se comprueban con pruebas que se pueden repetir en segundos. Hoy aprendes a organizar tu código y a desarrollarlo con pruebas escritas primero.

### 1.2 Índice

1. Funciones, procedimientos y parámetros.
2. Retornos y ámbito.
3. Cohesión y refactorización.
4. Desarrollo guiado por pruebas.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Organizar** soluciones en subprogramas y **aplicar** el ciclo prueba, implementación y refactorización sobre su lógica.

### 1.4 Producto de sesión

Programas `Funciones`, `Market`, `Principal`, `Pruebas`, `Calendario` y `MarketTest`, con las salidas roja, parcial y verde del ciclo de pruebas.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Revisar tu portafolio de S3. Tener a mano las soluciones condicionales. | Guía de la sesión 3 y esta guía. |
| Clase presencial | El docente escribe en vivo el ciclo rojo-verde-refactor; cada estudiante lo replica con sus propias soluciones. | Pasos 3.1 a 3.6 de esta guía. |
| Evaluación formativa | Revisión de las pruebas ejecutando. La evidencia se completa fuera del aula. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: el arreglo que rompió otra cosa

Una tienda corrigió el cálculo del descuento para los clientes frecuentes y, sin querer, dejó de aplicar el IGV a las compras grandes. Nadie lo notó hasta el cierre del mes. Un equipo con pruebas automáticas habría visto fallar la prueba del IGV al ejecutar el conjunto después del cambio.

**Preguntas de análisis**

**Activación de conocimientos previos**

1. ¿Qué haces cuando un programa que ya funcionaba deja de funcionar tras un cambio?
2. ¿Qué ventaja tiene dividir un problema grande en partes pequeñas?

**Comprensión**

1. ¿Por qué se escribe primero la prueba y no la función?
2. ¿Cuál es la diferencia entre mejorar el código y cambiar lo que hace?

### 1.7 Ubicación en el curso

- Unidad: U1 - Estructuras secuenciales y condicionales.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Portafolio de Soluciones Algorítmicas: de la secuencia a la toma de decisiones.
- Avance del producto en esta sesión: funciones cohesivas con pruebas automáticas.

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
    class N4 today;
```

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 2. Ciclo rojo, verde y refactorización**

```mermaid
flowchart TB
    R["1. Rojo: escribe una prueba que falla"] --> V["2. Verde: escribe el código mínimo para pasarla"]
    V --> F["3. Refactoriza: mejora el código sin cambiar su resultado"]
    F --> R
```

Lectura del diagrama: en el **desarrollo guiado por pruebas** (TDD, *Test-Driven Development*) escribes primero la prueba, ves que falla (rojo), escribes lo mínimo para que pase (verde) y luego ordenas el código con la seguridad de que las pruebas te avisarán si lo rompes.

### 2.2 Funciones y procedimientos

Un **método** es un bloque de código con nombre que realiza una tarea. Un **procedimiento** no devuelve valor (`void`); una **función** calcula y devuelve un valor con `return`. En Java todos los métodos viven dentro de una clase. Dividir el programa en métodos permite reutilizar, probar y leer cada parte por separado.

**Tabla 2. Partes de un método en Java**

| Parte | Ejemplo | Qué significa |
|---|---|---|
| Ámbito | `public` / `private` | Quién puede usar el método: cualquiera o solo la misma clase |
| `static` | `static` | Pertenece a la clase; se llama sin crear objetos (como `main`) |
| Tipo de retorno | `double` / `void` | Qué devuelve; `void` si no devuelve nada |
| Nombre | `calcularIgv` | Verbo que dice qué hace |
| Parámetros | `(double monto)` | Datos que recibe |
| Cuerpo | `{ return monto * 0.18; }` | Lo que hace |

**Tabla 3. Procedimiento y función**

| | Procedimiento | Función |
|---|---|---|
| Devuelve valor | No (`void`) | Sí (`return`) |
| Se usa | Como una instrucción | Dentro de una expresión |
| Ejemplo | `imprimirTitulo();` | `double igv = calcularIgv(250);` |

**`Funciones.java`**

```java
import java.util.Locale;

public class Funciones {

    // Procedimiento: hace algo y no devuelve nada (void)
    public static void imprimirTitulo() {
        System.out.println("=== MARKET ===");
    }

    // Función: recibe datos (parámetros) y devuelve un valor (return)
    public static double calcularIgv(double monto) {
        return monto * 0.18;
    }

    // private: solo se puede usar dentro de esta clase
    private static String formatear(double monto) {
        return String.format("S/ %.2f", monto);
    }

    public static void main(String[] args) {
        Locale.setDefault(Locale.US);
        imprimirTitulo();
        double igv = calcularIgv(250);
        System.out.println("IGV de 250: " + formatear(igv));
        System.out.println("IGV de 80 : " + formatear(calcularIgv(80)));
    }
}
```

Salida esperada:

```text
=== MARKET ===
IGV de 250: S/ 45.00
IGV de 80 : S/ 14.40
```

**Ámbito de las variables:** una variable declarada dentro de un método **solo existe ahí**. Para que un método use un dato de otro, se lo pasas como parámetro y recibes el resultado con `return`. Evita variables globales: hacen que el resultado dependa de algo que no se ve en la llamada.

### 2.3 Cohesión: una función, una tarea

Una función **cohesiva** hace una sola cosa y su nombre la describe. `porcentajeDescuento` calcula el porcentaje; `calcularTotal` usa ese porcentaje para calcular el total. Si una función lee datos, calcula y además imprime, será difícil probarla y reutilizarla: separa **leer**, **calcular** y **mostrar**.

### 2.4 Pruebas automáticas y TDD

Probar a mano es lento y se olvida. Una **prueba automática** es un pequeño programa que llama a tu función con un dato conocido y compara el resultado con el esperado. En este curso usarás una clase `Pruebas` sencilla, escrita por ti, que muestra `OK` o `FALLA` en cada caso. Un buen conjunto de pruebas incluye casos normales, casos límite y casos inválidos.

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** organización de las soluciones de S3 en funciones y desarrollo de sus reglas con pruebas escritas primero (Producto de la sesión en 1.4).

**Propósito de la actividad:** pasar de programas de un solo bloque a funciones pequeñas, cohesivas y probadas.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: una necesidad, poco código y una prueba. Cada paso indica su modo: **en vivo** (el docente escribe y tú escribes a la par) o **replica** (lo escribes tú, con la guía). Desde esta sesión tu proyecto tiene varios archivos `.java` en una misma carpeta; se compilan juntos con `javac`.

**Actividades para realizar:**

- **3.1** Reconocer funciones y procedimientos.
- **3.2** Refactorizar las condiciones de S3 en funciones.
- **3.3** Crear el ejecutor de pruebas.
- **3.4** Desarrollar una función guiada por pruebas.
- **3.5** Probar las reglas del `market` (replica).
- **3.6** Documentar y subir el avance.

### 3.1 Reconocer funciones y procedimientos

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** identificar cada parte de un método. Ejecuta `Funciones.java` (2.2) y completa la tabla de 2.2 con los métodos del programa: ámbito, tipo de retorno, nombre y parámetros.

**Producto del paso:** la tabla completada para `imprimirTitulo`, `calcularIgv` y `formatear`.

**Error frecuente:** `non-static method ... cannot be referenced from a static context`. Llamaste desde `main` (que es `static`) a un método sin `static`. Agrega `static` al método.

### 3.2 Refactorizar las condiciones de S3 en funciones

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** sacar de `DescuentoMarket` y `Evaluacion` las reglas a funciones que se puedan reutilizar y probar. **Refactorizar** es cambiar la estructura del código sin cambiar su comportamiento. Crea una clase `Market` con las reglas y una clase `Principal` que solo lee, llama y muestra.

**`Market.java`**

```java
public class Market {

    // Porcentaje de descuento según el monto y si el cliente es frecuente.
    public static double porcentajeDescuento(double monto, boolean frecuente) {
        if (monto <= 0) {
            return 0;
        }
        double porcentaje;
        if (monto >= 500) {
            porcentaje = 15;
        } else if (monto >= 200) {
            porcentaje = 10;
        } else {
            porcentaje = 0;
        }
        if (frecuente) {
            porcentaje += 5;
        }
        return porcentaje;
    }

    public static double calcularTotal(double monto, boolean frecuente) {
        return monto - monto * porcentajeDescuento(monto, frecuente) / 100;
    }

    public static String evaluar(int nota) {
        if (nota < 0 || nota > 20) {
            return "Nota inválida";
        } else if (nota >= 18) {
            return "Excelente";
        } else if (nota >= 15) {
            return "Bueno";
        } else if (nota >= 13) {
            return "Suficiente";
        }
        return "Insuficiente";
    }
}
```

**`Principal.java`**

```java
import java.util.Locale;
import java.util.Scanner;

public class Principal {
    public static void main(String[] args) {
        Locale.setDefault(Locale.US);
        Scanner sc = new Scanner(System.in);

        System.out.print("Monto de la compra (S/): ");
        double monto = sc.nextDouble();
        System.out.print("¿Cliente frecuente? (s/n): ");
        boolean frecuente = sc.next().equalsIgnoreCase("s");

        if (monto <= 0) {
            System.out.println("Error: el monto debe ser mayor que cero.");
            return;
        }
        System.out.printf("Descuento: %.0f%%%n", Market.porcentajeDescuento(monto, frecuente));
        System.out.printf("A pagar  : S/ %.2f%n", Market.calcularTotal(monto, frecuente));
    }
}
```

Compila los dos archivos juntos y ejecuta:

```powershell
javac -d out Market.java Principal.java
java -cp out Principal
```

Salida esperada:

```text
Monto de la compra (S/): 250
¿Cliente frecuente? (s/n): s
Descuento: 15%
A pagar  : S/ 212.50
```

El resultado es el mismo que en S3: eso es refactorizar bien.

**Producto del paso:** el programa dividido en `Market` y `Principal`, con la misma salida que antes.

**Error frecuente:** `error: cannot find symbol ... class Market`. Compilaste `Principal.java` sin `Market.java`. Compila todos los archivos juntos o usa `javac -d out *.java`.

### 3.3 Crear el ejecutor de pruebas

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** comprobar resultados sin mirar la consola. `Pruebas` compara lo esperado con lo obtenido y cuenta los casos. `verificarDecimal` compara números con decimales con una tolerancia, porque `0.1 + 0.2` no es exactamente `0.3`.

**`Pruebas.java`**

```java
public class Pruebas {
    private static int total = 0;
    private static int fallidas = 0;

    public static void verificar(String caso, Object esperado, Object obtenido) {
        total++;
        if (esperado.equals(obtenido)) {
            System.out.println("OK    " + caso);
        } else {
            fallidas++;
            System.out.println("FALLA " + caso + " -> esperado " + esperado + " pero fue " + obtenido);
        }
    }

    public static void verificarDecimal(String caso, double esperado, double obtenido) {
        total++;
        if (Math.abs(esperado - obtenido) < 0.005) {
            System.out.println("OK    " + caso);
        } else {
            fallidas++;
            System.out.println("FALLA " + caso + " -> esperado " + esperado + " pero fue " + obtenido);
        }
    }

    public static void resumen() {
        System.out.println((total - fallidas) + " de " + total + " pruebas correctas");
        if (fallidas > 0) {
            System.exit(1);
        }
    }
}
```

**Producto del paso:** `Pruebas.java` en la carpeta de tu proyecto.

### 3.4 Desarrollar una función guiada por pruebas

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** escribir `esBisiesto(int anio)` empezando por las pruebas. Sigue el ciclo en tres vueltas.

**Vuelta 1, rojo.** Escribe las pruebas y una función que solo compile:

**`CalendarioTest.java`**

```java
public class CalendarioTest {
    public static void main(String[] args) {
        Pruebas.verificar("2024 es bisiesto", true, Calendario.esBisiesto(2024));
        Pruebas.verificar("2023 no es bisiesto", false, Calendario.esBisiesto(2023));
        Pruebas.verificar("1900 no es bisiesto (divisible por 100)", false, Calendario.esBisiesto(1900));
        Pruebas.verificar("2000 es bisiesto (divisible por 400)", true, Calendario.esBisiesto(2000));
        Pruebas.resumen();
    }
}
```

**`Calendario.java`**

```java
public class Calendario {
    public static boolean esBisiesto(int anio) {
        return false;   // implementación mínima para que compile
    }
}
```

```powershell
javac -d out Pruebas.java Calendario.java CalendarioTest.java
java -cp out CalendarioTest
```

Salida esperada:

```text
FALLA 2024 es bisiesto -> esperado true pero fue false
OK    2023 no es bisiesto
OK    1900 no es bisiesto (divisible por 100)
FALLA 2000 es bisiesto (divisible por 400) -> esperado true pero fue false
2 de 4 pruebas correctas
```

Fallan dos pruebas: es lo esperado. Una prueba que nunca falla no demuestra nada.

**Vuelta 2, verde parcial.** Escribe lo mínimo que parece resolverlo: `return anio % 4 == 0;`. Vuelve a ejecutar.

Salida esperada:

```text
OK    2024 es bisiesto
OK    2023 no es bisiesto
FALLA 1900 no es bisiesto (divisible por 100) -> esperado false pero fue true
OK    2000 es bisiesto (divisible por 400)
3 de 4 pruebas correctas
```

Ahora pasa `2024`, pero la prueba de `1900` falla: la regla del siglo faltaba. Las pruebas encontraron un error que no se te había ocurrido.

**Vuelta 3, verde y refactorización.** Implementa la regla completa:

**`Calendario.java`**

```java
public class Calendario {
    public static boolean esBisiesto(int anio) {
        return (anio % 4 == 0 && anio % 100 != 0) || anio % 400 == 0;
    }
}
```

Salida esperada:

```text
OK    2024 es bisiesto
OK    2023 no es bisiesto
OK    1900 no es bisiesto (divisible por 100)
OK    2000 es bisiesto (divisible por 400)
4 de 4 pruebas correctas
```

**Tabla 4. Evolución de las pruebas durante el ciclo**

| Vuelta | Implementación | Pruebas correctas |
|---|---|---|
| 1 | `return false;` | 2 de 4 |
| 2 | `anio % 4 == 0` | 3 de 4 |
| 3 | Regla completa de bisiesto | 4 de 4 |

**Producto del paso:** las tres salidas (roja, casi verde y verde) en tu cuaderno o en capturas.

**Error frecuente:** escribir primero la función y después las pruebas "a medida" para que pasen. Así la prueba solo confirma lo que ya programaste. Escribe la prueba primero, desde el enunciado.

### 3.5 Probar las reglas del `market`

**Modo: replica.** Lo escribes tú, con la guía; el docente acompaña.

**Necesidad:** asegurar las reglas de `Market` con una batería de pruebas, incluidos los valores frontera de S3.

**`MarketTest.java`**

```java
public class MarketTest {
    public static void main(String[] args) {
        // porcentaje de descuento
        Pruebas.verificarDecimal("250 frecuente = 15%", 15, Market.porcentajeDescuento(250, true));
        Pruebas.verificarDecimal("250 no frecuente = 10%", 10, Market.porcentajeDescuento(250, false));
        Pruebas.verificarDecimal("500 justo = 15%", 15, Market.porcentajeDescuento(500, false));
        Pruebas.verificarDecimal("199.99 no frecuente = 0%", 0, Market.porcentajeDescuento(199.99, false));
        Pruebas.verificarDecimal("199.99 frecuente = 5%", 5, Market.porcentajeDescuento(199.99, true));
        Pruebas.verificarDecimal("monto 0 = 0%", 0, Market.porcentajeDescuento(0, true));
        Pruebas.verificarDecimal("monto negativo = 0%", 0, Market.porcentajeDescuento(-5, false));

        // total a pagar
        Pruebas.verificarDecimal("total de 250 frecuente", 212.50, Market.calcularTotal(250, true));

        // evaluación de notas
        Pruebas.verificar("20 es Excelente", "Excelente", Market.evaluar(20));
        Pruebas.verificar("18 es Excelente", "Excelente", Market.evaluar(18));
        Pruebas.verificar("17 es Bueno", "Bueno", Market.evaluar(17));
        Pruebas.verificar("13 es Suficiente", "Suficiente", Market.evaluar(13));
        Pruebas.verificar("12 es Insuficiente", "Insuficiente", Market.evaluar(12));
        Pruebas.verificar("-1 es inválida", "Nota inválida", Market.evaluar(-1));
        Pruebas.verificar("21 es inválida", "Nota inválida", Market.evaluar(21));

        Pruebas.resumen();
    }
}
```

```powershell
javac -d out Pruebas.java Market.java MarketTest.java
java -cp out MarketTest
```

Salida esperada:

```text
OK    250 frecuente = 15%
OK    250 no frecuente = 10%
   ...   
OK    21 es inválida
15 de 15 pruebas correctas
```

**Producto del paso:** las 15 pruebas correctas.

**Para comprobar que las pruebas protegen:** cambia `monto >= 500` por `monto > 500` en `Market.java` y vuelve a ejecutar. Debe fallar `500 justo = 15%`. Revierte el cambio.

**Reto para quien termina antes** (elige uno; no está resuelto en la guía):

1. Agrega `clasificarEdad(int edad)` con sus pruebas escritas primero.
2. Agrega `tarifaEstacionamiento(int horas)` y pruébala con 1, 2, 3 y 10 horas.
3. Agrega una función `esTrianguloValido(double a, double b, double c)` con sus pruebas.

### 3.6 Documentar y subir el avance

Guarda los archivos en `portafolio/u1/nivel3-avanzado/`, con un `README.md` que explique cómo compilar y ejecutar las pruebas.

```powershell
git add .
git commit -m "S4: funciones y desarrollo guiado por pruebas"
git tag s04
git push origin main --tags
```

**Producto del paso:** portafolio actualizado con la etiqueta `s04`.

**Evidencia de aprendizaje:** programa refactorizado en funciones, salidas roja, parcial y verde del ciclo de `esBisiesto`, y las 15 pruebas de `Market` ejecutadas.

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

Lleva **tres soluciones condicionales de tu portafolio al nivel avanzado**: reescríbelas con funciones cohesivas y agrégales pruebas escritas primero. Para cada una entrega el código, el archivo de pruebas, y la salida de la ejecución antes (rojo) y después (verde).

**Tabla 5. Soluciones de S3 para convertir en funciones**

| N.º | Solución | Funciones sugeridas |
|---|---|---|
| 1 | Descuento de compra | `porcentajeDescuento`, `calcularTotal` |
| 2 | Evaluación de notas | `evaluar` |
| 3 | Clasificación por edades | `clasificarEdad` |
| 4 | Tarifa de estacionamiento | `tarifaEstacionamiento` |
| 5 | Una regla de tu proyecto | La que definas |

Cada archivo de pruebas debe cubrir al menos **un caso normal, uno de borde y uno inválido** por función. Al final, incluye una función **de tu proyecto** con sus pruebas.

### 4.2 Propósito

Demostrar que puedes organizar y proteger tus soluciones con funciones y pruebas escritas primero, sobre tu propio proyecto.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de ciclo del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S04_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas o salidas de consola con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Qué error encontró una prueba que tú no habías previsto? ¿Cómo cambió tu función?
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
- Tres soluciones del portafolio están reescritas con funciones cohesivas y parámetros claros.
- Cada función tiene pruebas con un caso normal, uno de borde y uno inválido.
- Se muestran las ejecuciones en rojo y en verde.
- Las funciones no usan variables globales innecesarias.
- Una de las funciones pertenece al proyecto del estudiante.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Qué diferencia hay entre un procedimiento y una función?
2. ¿Por qué esa función solo hace una tarea?
3. ¿Qué falló primero en el ciclo rojo y qué lo corrigió?
4. ¿Qué te garantiza la prueba cuando refactorizas?
5. Cambia en vivo una regla de tu función y muestra qué prueba falla.

### 4.6 Rúbrica de evaluación

**Tabla 6. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Funciones cohesivas* | 25 | Cada función hace una sola tarea, con nombre, parámetros y retorno claros. | Funciones correctas con alguna tarea mezclada. | Funciones que mezclan leer, calcular y mostrar. | No hay funciones. | |
| 2. Pruebas escritas primero* | 25 | Pruebas con casos normales, de borde e inválidos, escritas antes de la implementación y con evidencia en rojo. | Pruebas completas, con evidencia parcial del ciclo. | Pruebas que solo cubren casos normales. | No hay pruebas. | |
| 3. Refactorización sin cambiar el comportamiento* | 25 | La solución refactorizada produce los mismos resultados, comprobado con las pruebas. | Resultados iguales, con una comprobación parcial. | Cambia algún resultado sin advertirlo. | No refactoriza. | |
| 4. Proyecto propio* | 25 | Una función del proyecto bien definida, con sus pruebas. | Función y pruebas con detalles menores. | Función poco relacionada con el proyecto. | No hay función del proyecto. | |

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

**Resumen breve:** organizaste tus soluciones en funciones, las protegiste con pruebas escritas primero y viste cómo las pruebas detectan errores que no habías previsto.

**Dinámica participativa:** en una ronda, cada estudiante dice qué prueba le falló primero y por qué.

**Metacognición:** ¿cómo cambió tu forma de escribir código al pensar primero en las pruebas?

**Proyección:** en S5 presentarás y sustentarás tu portafolio de la Unidad I.

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/
- Beck, K. (2003). *Test-driven development: By example*. Addison-Wesley.
- Condori Coaquira, A. R. (2026). *Java Programming Basics 6: funciones, procedimientos y métodos* [Diapositivas del curso]. Universidad Peruana Unión.

