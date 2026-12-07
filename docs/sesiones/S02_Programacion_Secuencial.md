# S1 - Programación secuencial

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Muchos problemas de la vida diaria son una secuencia de cálculos: cobrar una compra, convertir unidades, repartir un monto. Para resolverlos con un programa necesitas leer datos, calcular con las reglas correctas y mostrar el resultado con el formato adecuado. Hoy lo haces con el `market`.

### 1.2 Índice

1. Operadores aritméticos y de asignación.
2. Expresiones aritméticas y precedencia.
3. Conversión de tipos.
4. Entrada y salida.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Implementar** programas secuenciales que leen datos, calculan con operadores y expresiones, convierten tipos y presentan resultados con formato.

### 1.4 Producto de sesión

Programas `OperadoresBasicos`, `Precedencia`, `Conversiones`, `CompraMarket`, `SaltoDeLinea` y `MinutosAHoras`, con casos de prueba verificados a mano y el brief técnico del proyecto.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Revisar tu portafolio de S1 y el caso de 1.6. Tener Java 21 funcionando. | Guía de la sesión 1 y esta guía. |
| Clase presencial | El docente escribe en vivo los primeros programas; cada estudiante los replica, los modifica y verifica sus resultados. | Pasos 3.1 a 3.6 de esta guía. |
| Evaluación formativa | Revisión de los programas ejecutando. La evidencia se completa fuera del aula. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: la caja que no cuadraba

Una bodega registraba cada compra en una calculadora y luego pasaba el total a un cuaderno. Al cerrar el día, la caja no cuadraba por unos céntimos: unas veces se olvidaba el descuento, otras el IGV se aplicaba sobre el monto equivocado. Un programa que siga siempre el mismo orden de cálculo evita ese error.

**Preguntas de análisis**

**Activación de conocimientos previos**

1. ¿Sobre qué monto se calcula el IGV: antes o después del descuento?
2. ¿Qué pasa si dividimos 17 entre 5 con números enteros?

**Comprensión**

1. ¿Por qué `(a + b + c) / 3` y `a + b + c / 3` dan resultados distintos?
2. ¿Cuándo conviene truncar y cuándo redondear un precio?

### 1.7 Ubicación en el curso

- Unidad: U1 - Estructuras secuenciales y condicionales.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Portafolio de Soluciones Algorítmicas: de la secuencia a la toma de decisiones.
- Avance del producto en esta sesión: cálculos con lectura de datos, conversiones y formato de salida.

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
    class N2 today;
```

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 2. Flujo de datos de un programa secuencial**

```mermaid
flowchart TB
    T["Teclado: el usuario escribe"] --> L["Scanner lee"]
    L --> V["Variables en memoria"]
    V --> O["Operadores y expresiones calculan"]
    O --> F["printf da formato"]
    F --> C["Consola: el usuario ve el resultado"]
```

Lectura del diagrama: un programa secuencial recorre estas etapas de arriba hacia abajo, una sola vez y siempre en el mismo orden. Cada dato nace en el teclado, se guarda en una variable, se transforma con operadores y vuelve al usuario como resultado.

### 2.2 Operadores aritméticos y de asignación

Un **operador** es un símbolo que realiza una operación sobre uno o más datos. Los **aritméticos** calculan; los de **asignación** guardan el resultado en una variable.

**Tabla 2. Operadores aritméticos y de asignación**

| Operador | Significado | Ejemplo | Resultado con `a = 17`, `b = 5` |
|---|---|---|---|
| `+` `-` `*` | Suma, resta, producto | `a + b` | `22` |
| `/` | División (entera si ambos son `int`) | `a / b` | `3` |
| `%` | Residuo de la división | `a % b` | `2` |
| `=` | Asigna | `x = 5` | `x` vale `5` |
| `+=` `-=` `*=` | Opera y asigna | `x += 3` | `x = x + 3` |
| `++` `--` | Suma o resta uno | `x++` | `x = x + 1` |

Ejecútalo y revisa cada resultado:

**`OperadoresBasicos.java`**

```java
public class OperadoresBasicos {
    public static void main(String[] args) {
        int a = 17;
        int b = 5;

        System.out.println("suma             : " + (a + b));
        System.out.println("resta            : " + (a - b));
        System.out.println("producto         : " + (a * b));
        System.out.println("división entera  : " + (a / b));
        System.out.println("división real    : " + ((double) a / b));
        System.out.println("residuo          : " + (a % b));

        int stock = 10;
        stock += 5;    // stock = stock + 5
        stock -= 3;    // stock = stock - 3
        stock++;       // stock = stock + 1
        System.out.println("stock final      : " + stock);
    }
}
```

Salida esperada:

```text
suma             : 22
resta            : 12
producto         : 85
división entera  : 3
división real    : 3.4
residuo          : 2
stock final      : 13
```

**Error frecuente:** esperar `3.4` de `17 / 5`. Si los dos operandos son `int`, la división es entera y descarta los decimales; para obtener decimales, convierte uno de ellos a `double`.

### 2.3 Expresiones y precedencia

Una **expresión** combina valores, variables y operadores y produce un resultado. Cuando hay varios operadores, Java sigue un orden: la **precedencia**. Los paréntesis siempre mandan.

**Tabla 3. Precedencia de operadores (de mayor a menor)**

| Orden | Operadores |
|---|---|
| 1 | Paréntesis `( )` |
| 2 | `++` `--` |
| 3 | `*` `/` `%` |
| 4 | `+` `-` |
| 5 | `=` `+=` `-=` `*=` |

**`Precedencia.java`**

```java
public class Precedencia {
    public static void main(String[] args) {
        int sinParentesis = 2 + 3 * 4;      // primero *, luego +
        int conParentesis = (2 + 3) * 4;    // primero lo de los paréntesis

        double n1 = 14, n2 = 16, n3 = 12;
        double promedioMal = n1 + n2 + n3 / 3;       // solo n3 se divide
        double promedioBien = (n1 + n2 + n3) / 3;

        System.out.println("2 + 3 * 4       = " + sinParentesis);
        System.out.println("(2 + 3) * 4     = " + conParentesis);
        System.out.println("promedio mal    = " + promedioMal);
        System.out.println("promedio bien   = " + promedioBien);
    }
}
```

Salida esperada:

```text
2 + 3 * 4       = 14
(2 + 3) * 4     = 20
promedio mal    = 34.0
promedio bien   = 14.0
```

El promedio mal escrito suma `n1`, `n2` y **solo** divide `n3` entre 3. La regla práctica: si dudas de la precedencia, usa paréntesis.

### 2.4 Conversión de tipos

Una **conversión** cambia un dato de un tipo a otro. La **implícita** la hace Java cuando no se pierde información (de `int` a `double`). La **explícita** (*casting*) la pides tú y puede perder información (de `double` a `int`).

**Tabla 4. Conversión de tipos**

| Conversión | Sintaxis | Qué ocurre |
|---|---|---|
| `int` a `double` | automática | `7` pasa a `7.0` |
| `double` a `int` | `(int) 9.99` | Se trunca: `9` |
| Redondeo | `Math.round(9.99)` | `10` |
| Texto a `int` | `Integer.parseInt("42")` | `42` |
| Texto a `double` | `Double.parseDouble("3.5")` | `3.5` |
| Número a texto | `String.valueOf(42)` | `"42"` |

**`Conversiones.java`**

```java
public class Conversiones {
    public static void main(String[] args) {
        int entero = 7;
        double ampliado = entero;            // implícita: int cabe en double
        double precio = 9.99;
        int truncado = (int) precio;         // explícita: se pierde la parte decimal
        long redondeado = Math.round(precio);

        int cantidad = Integer.parseInt("42");
        double monto = Double.parseDouble("3.5");
        String texto = String.valueOf(cantidad) + " unidades";

        System.out.println("ampliado   = " + ampliado);
        System.out.println("truncado   = " + truncado);
        System.out.println("redondeado = " + redondeado);
        System.out.println("cantidad   = " + (cantidad + 1));
        System.out.println("monto      = " + (monto * 2));
        System.out.println("texto      = " + texto);
    }
}
```

Salida esperada:

```text
ampliado   = 7.0
truncado   = 9
redondeado = 10
cantidad   = 43
monto      = 7.0
texto      = 42 unidades
```

### 2.5 Entrada y salida

La **entrada** trae datos al programa y la **salida** los muestra. En consola se usa `Scanner` para leer del teclado y `System.out` para escribir.

**Tabla 5. Entrada y salida en consola**

| Instrucción | Para qué sirve |
|---|---|
| `sc.nextInt()` | Lee un entero |
| `sc.nextDouble()` | Lee un decimal |
| `sc.nextLine()` | Lee una línea de texto completa |
| `System.out.println(x)` | Escribe y salta de línea |
| `System.out.printf("%.2f%n", x)` | Escribe con formato: `%.2f` dos decimales, `%d` entero, `%s` texto, `%n` salto de línea |

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** programación guiada de cálculos del `market` con lectura de datos, operadores y conversiones (Producto de la sesión en 1.4).

**Propósito de la actividad:** dominar los operadores y la lectura de datos para resolver problemas secuenciales completos.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: una necesidad, poco código y una prueba. Cada paso indica su modo: **en vivo** (el docente escribe y tú escribes a la par) o **replica** (lo escribes tú, con la guía). Si te atrasas, copia de la guía lo que te falta y continúa con el grupo.

**Actividades para realizar:**

- **3.1** Probar operadores y precedencia.
- **3.2** Convertir tipos.
- **3.3** Leer datos del usuario y calcular una compra.
- **3.4** Evitar el error del salto de línea pendiente.
- **3.5** Resolver un problema del banco.
- **3.6** Documentar y subir el avance.

### 3.1 Probar operadores y precedencia

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** predecir el resultado de una expresión antes de ejecutarla. Antes de correr `OperadoresBasicos.java` y `Precedencia.java` (programas de 2.2 y 2.3), anota en tu cuaderno qué crees que imprimirá cada línea; luego compáralo con la salida.

**Producto del paso:** una lista con tus predicciones y las diferencias que encontraste.

### 3.2 Convertir tipos

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** transformar datos de un tipo a otro sin perder información por accidente. Ejecuta `Conversiones.java` (2.4) y cambia `precio` a `9.49`: ¿qué cambia en `redondeado`? ¿Y en `truncado`?

**Producto del paso:** una frase que explique la diferencia entre truncar y redondear con tus propios valores.

### 3.3 Leer datos del usuario y calcular una compra

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** el cajero del `market` escribe el producto, el precio y la cantidad, y el programa calcula el total con descuento e IGV (Impuesto General a las Ventas, 18%). Primero el modelo:

**Tabla 6. Modelo Entrada-Proceso-Salida de la compra**

| Parte | Contenido |
|---|---|
| Entrada | `producto`, `precio`, `cantidad` |
| Proceso | subtotal, descuento del 10%, IGV del 18% sobre lo descontado y total |
| Salida | Subtotal, descuento, IGV y total |

**`CompraMarket.java`**

```java
import java.util.Locale;
import java.util.Scanner;

public class CompraMarket {
    public static void main(String[] args) {
        Locale.setDefault(Locale.US);
        Scanner sc = new Scanner(System.in);

        System.out.print("Producto: ");
        String producto = sc.nextLine();
        System.out.print("Precio unitario (S/): ");
        double precio = sc.nextDouble();
        System.out.print("Cantidad: ");
        int cantidad = sc.nextInt();

        final double DESCUENTO = 0.10;
        final double IGV = 0.18;

        double subtotal = precio * cantidad;
        double montoDescuento = subtotal * DESCUENTO;
        double baseImponible = subtotal - montoDescuento;
        double igv = baseImponible * IGV;
        double total = baseImponible + igv;

        System.out.println();
        System.out.printf("Producto  : %s%n", producto);
        System.out.printf("Subtotal  : S/ %.2f%n", subtotal);
        System.out.printf("Descuento : S/ %.2f%n", montoDescuento);
        System.out.printf("IGV (18%%) : S/ %.2f%n", igv);
        System.out.printf("TOTAL     : S/ %.2f%n", total);
    }
}
```

Salida esperada:

```text
Producto: Arroz 5 kg
Precio unitario (S/): 20.00
Cantidad: 3

Producto  : Arroz 5 kg
Subtotal  : S/ 60.00
Descuento : S/ 6.00
IGV (18%) : S/ 9.72
TOTAL     : S/ 63.72
```

Comprueba a mano: `20.00 × 3 = 60.00`; descuento `6.00`; base `54.00`; IGV `9.72`; total `63.72`.

**Producto del paso:** el desglose de una compra, con el total verificado a mano.

**Error frecuente:** `%` dentro de `printf` produce error de formato. Para escribir el símbolo de porcentaje usa `%%`, como en `IGV (18%%)`.

### 3.4 Evitar el error del salto de línea pendiente

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** leer un número y luego un texto sin perder el texto. `nextInt()` lee el número, pero deja pendiente el salto de línea que escribiste con la tecla Enter; el siguiente `nextLine()` lo recibe y devuelve un texto vacío.

**`SaltoDeLinea.java`**

```java
import java.util.Scanner;

public class SaltoDeLinea {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Cantidad: ");
        int cantidad = sc.nextInt();

        System.out.print("Producto (sin corregir): ");
        String mal = sc.nextLine();          // recibe lo que quedó de la línea anterior
        System.out.println("[" + mal + "]");

        System.out.print("Producto (corregido): ");
        String bien = sc.nextLine();         // ahora sí lee lo que escribe el usuario
        System.out.println("[" + bien + "]");
    }
}
```

Salida esperada:

```text
Cantidad: 3
Producto (sin corregir): []
Producto (corregido): [Teclado]
```

En el programa del paso 3.3 no hay problema porque primero se lee el texto. Cuando necesites leer un número y luego un texto, agrega un `sc.nextLine();` en medio para consumir el salto pendiente.

**Producto del paso:** el programa ejecutado mostrando `[]` y `[Teclado]`.

### 3.5 Resolver un problema del banco

**Modo: replica.** Lo escribes tú, con la guía; el docente acompaña.

**Problema:** convertir un total de minutos en horas y minutos (`130` minutos son `2` horas y `10` minutos). Escribe antes el modelo Entrada-Proceso-Salida: la entrada es `totalMinutos`; el proceso usa la división entera para las horas y el residuo para los minutos.

**`MinutosAHoras.java`**

```java
import java.util.Scanner;

public class MinutosAHoras {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Minutos: ");
        int totalMinutos = sc.nextInt();

        int horas = totalMinutos / 60;
        int minutos = totalMinutos % 60;

        System.out.println(totalMinutos + " minutos = " + horas + " horas y " + minutos + " minutos");
    }
}
```

Salida esperada:

```text
Minutos: 130
130 minutos = 2 horas y 10 minutos
```

**Producto del paso:** el programa y su prueba con `130`, con otra prueba que elijas tú (por ejemplo `45` o `600`).

**Reto para quien termina antes** (elige uno; no está resuelto en la guía):

1. Convierte segundos al formato `HH:MM:SS`.
2. Dado un número de tres dígitos, calcula la suma de sus dígitos usando solo `/` y `%`.
3. Calcula las raíces de una ecuación cuadrática cuando el discriminante es positivo.

### 3.6 Documentar y subir el avance

Guarda los programas en `portafolio/u1/nivel1-inicial/`, actualiza el `README.md` y sube el avance:

```powershell
git add .
git commit -m "S2: programacion secuencial con calculos y lectura de datos"
git tag s02
git push origin main --tags
```

**Producto del paso:** portafolio actualizado con la etiqueta `s02`.

**Evidencia de aprendizaje:** programas de operadores, precedencia, conversiones, la compra del `market` y el problema del banco, cada uno con su caso de prueba verificado a mano.

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

Agrega **cinco problemas secuenciales** al nivel inicial de tu portafolio: tres del banco siguiente y dos **de tu proyecto**. Para cada uno entrega el modelo Entrada-Proceso-Salida, el programa y una captura con un caso de prueba calculado a mano.

**Tabla 7. Banco de problemas secuenciales (práctica calificada)**

| N.º | Problema | Entrada | Salida |
|---|---|---|---|
| 1 | Precio final con descuento | Precio y porcentaje | Precio con descuento |
| 2 | Salario semanal | Salario por hora | Salario semanal |
| 3 | Suma de los dígitos de un número de tres cifras | Número de 100 a 999 | Suma de sus dígitos |
| 4 | Inversión de un número de tres cifras | Número de 100 a 999 | Número invertido |
| 5 | Segundos a `HH:MM:SS` | Segundos | Hora en formato `HH:MM:SS` |
| 6 | Ecuación cuadrática | `a`, `b`, `c` | Las dos raíces reales |
| 7 | Hipotenusa | Dos catetos | Hipotenusa con dos decimales |
| 8 | Suma de los primeros `n` naturales | `n` | `n(n+1)/2` |

Escribe el **brief técnico** de tu proyecto (hito de S2): nombre, problema, usuarios, datos que manejará y qué cálculos secuenciales necesitará.

### 4.2 Propósito

Demostrar que puedes resolver problemas secuenciales completos sin acompañamiento y plantear el problema de tu proyecto.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de ciclo del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S02_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas o salidas de consola con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Qué error de cálculo te pasó por precedencia o por tipos? ¿Cómo lo detectaste?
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
- Se entregan cinco programas con su modelo Entrada-Proceso-Salida y una captura.
- Cada programa compila y su resultado coincide con el cálculo a mano.
- Se usan conversiones de tipo y formato de salida con `printf`.
- Dos de los problemas son del proyecto del estudiante.
- El brief técnico declara nombre, problema, usuarios y datos.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Qué diferencia hay entre `/` con enteros y con decimales?
2. ¿Por qué usaste paréntesis en esa expresión?
3. ¿Qué hace `%` y en qué problema lo usaste?
4. ¿Qué hace `nextLine()` después de `nextInt()` y cómo lo resolviste?
5. Cambia en vivo un dato de entrada y predice el resultado.

### 4.6 Rúbrica de evaluación

**Tabla 8. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Modelo y algoritmo de cada problema* | 25 | Cada problema tiene su modelo Entrada-Proceso-Salida correcto y coherente con el programa. | Modelos correctos con detalles menores. | Modelos incompletos o inconsistentes. | No hay modelos. | |
| 2. Cálculos con operadores y conversiones* | 25 | Resultados correctos, con precedencia y conversiones bien usadas y verificados a mano. | Resultados correctos con una prueba parcial. | Errores de precedencia o de tipo en algún cálculo. | Los resultados son incorrectos. | |
| 3. Entrada y salida con formato* | 25 | Lee los datos sin errores y presenta los resultados con el formato pedido. | Entrada y salida correctas con detalles menores. | Falla la lectura o el formato en algún caso. | No lee datos ni da formato. | |
| 4. Proyecto propio y brief técnico* | 25 | Dos problemas del proyecto bien planteados y un brief claro y acotado. | Problemas y brief correctos con detalles menores. | Brief genérico o problemas poco relacionados. | No presenta brief. | |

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

**Resumen breve:** programaste cálculos completos con lectura de datos, conversiones y formato, y verificaste cada resultado a mano.

**Dinámica participativa:** en una ronda, cada estudiante dice qué error de tipo o de precedencia cometió hoy.

**Metacognición:** ¿cómo supiste que un resultado era incorrecto?

**Proyección:** en S3 tus programas empezarán a tomar decisiones según los datos.

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/

