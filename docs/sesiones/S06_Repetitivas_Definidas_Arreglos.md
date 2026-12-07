# S1 - Estructuras repetitivas definidas y arreglos unidimensionales

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Registrar un producto es sencillo; registrar cien productos escribiendo cien veces el mismo código es imposible. Los ciclos permiten que el programa repita por nosotros, y los arreglos permiten guardar muchos datos juntos. Con estas dos herramientas, tu `market` deja de manejar un solo producto.

### 1.2 Índice

1. Estructuras repetitivas definidas.
2. Contadores, acumuladores y series.
3. Arreglos unidimensionales.
4. Recorridos controlados y registro de datos.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Registrar y listar** datos en un arreglo unidimensional mediante recorridos controlados, con contadores y acumuladores.

### 1.4 Producto de sesión

Programas `TablaMultiplicar`, `ContadoresAcumuladores`, `Series`, `ArreglosBasico` y `RegistroProductos`, con el registro de productos en arreglos paralelos.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Revisar el portafolio de la Unidad I. Repetir a mano la suma de `1` a `5` y anotar los pasos. | Guía de la sesión 5 y esta guía. |
| Clase presencial | El docente escribe en vivo los ciclos y el registro en arreglos; cada estudiante los replica y los adapta a su proyecto. | Pasos 3.1 a 3.6 de esta guía. |
| Evaluación formativa | Revisión de los programas ejecutando. La evidencia se completa fuera del aula. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: el inventario que se escribía a mano

Una bodega registraba sus productos copiando cada uno en un cuaderno, y luego pasaba el total a una calculadora. Con cincuenta productos, el inventario del fin de mes tardaba un día. Un programa que guarda los productos en un arreglo y recorre todos los elementos para sumar el valor lo hace en un instante y sin errores de copia.

**Preguntas de análisis**

**Activación de conocimientos previos**

1. ¿Qué pasa si debes sumar cien números escribiendo `a + b + c + ...` a mano?
2. ¿Cómo guardarías el nombre, precio y stock de veinte productos?

**Comprensión**

1. ¿Cuál es la diferencia entre un contador y un acumulador?
2. ¿Por qué un índice fuera de rango produce un error?

### 1.7 Ubicación en el curso

- Unidad: U2 - Estructuras repetitivas y operaciones algorítmicas.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Portafolio de Soluciones Modulares y Procesamiento Iterativo de Datos.
- Avance del producto en esta sesión: ciclos controlados y registro de datos en arreglos.

**Figura 1. Roadmap del producto de la unidad**

```mermaid
flowchart TB
    N6["S6: Repetitivas y arreglos"]
    N7["S7: Centinelas y menús"]
    N8["S8: Anidados y recursividad"]
    N9["S9: Operaciones con arreglos"]
    N10["S10: Refactorización y archivos"]
    N11["S11: Evaluación U2"]
    N6 --> N7 --> N8 --> N9 --> N10 --> N11
    classDef today fill:#ffe08a,stroke:#9a6b00,stroke-width:2px,color:#111;
    class N6 today;
```

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 2. Cómo funciona un ciclo `for`**

```mermaid
flowchart TB
    I["Inicio: int i = 1"] --> C{"¿i <= 10?"}
    C -->|Sí| B["Cuerpo del ciclo"]
    B --> P["Paso: i++"]
    P --> C
    C -->|No| F["Fin del ciclo"]
```

Lectura del diagrama: un ciclo `for` tiene tres partes: **inicio** (se ejecuta una vez), **condición** (se evalúa antes de cada vuelta) y **paso** (se ejecuta al final de cada vuelta). Mientras la condición sea verdadera, se repite el cuerpo.

### 2.2 Estructuras repetitivas

Una **estructura repetitiva** (ciclo o bucle) ejecuta un bloque varias veces. Se llama **definida** cuando se sabe cuántas veces se repetirá, por ejemplo "10 veces" o "tantas como elementos tiene el arreglo". Java ofrece tres: `for`, `while` y `do-while`; hoy trabajas con `for` y con `while` cuando la cantidad de vueltas es conocida.

**Tabla 2. Cuándo usar cada estructura repetitiva**

| Estructura | Úsala cuando | Se evalúa la condición |
|---|---|---|
| `for` | Sabes cuántas veces repetirás | Antes de cada vuelta |
| `while` | No sabes cuántas veces, y puede no ejecutarse ninguna | Antes de cada vuelta |
| `do-while` | No sabes cuántas veces y debe ejecutarse al menos una | Después de cada vuelta |

`break` detiene el ciclo y `continue` salta a la siguiente vuelta.

**`TablaMultiplicar.java`**

```java
import java.util.Scanner;

public class TablaMultiplicar {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Número: ");
        int n = sc.nextInt();

        for (int i = 1; i <= 10; i++) {
            System.out.println(n + " x " + i + " = " + (n * i));
        }
    }
}
```

Salida esperada:

```text
Número: 7
Número: 7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
...
```

**Error frecuente:** un ciclo infinito. Ocurre cuando la condición nunca se vuelve falsa, por ejemplo si en un `while` olvidas avanzar la variable. Detén el programa con `Ctrl+C`.

### 2.3 Contadores, acumuladores y series

Un **contador** es una variable que aumenta de uno en uno cada vez que ocurre algo. Un **acumulador** es una variable que va sumando (o multiplicando) valores. Una **serie** es una sucesión de términos que sigue una regla, como Fibonacci o el factorial.

**Tabla 3. Contador y acumulador**

| | Contador | Acumulador |
|---|---|---|
| Inicia en | `0` | `0` (suma) o `1` (producto) |
| Se actualiza con | `contador++` | `suma += valor` |
| Responde | ¿Cuántos? | ¿Cuánto en total? |

**`ContadoresAcumuladores.java`**

```java
import java.util.Scanner;

public class ContadoresAcumuladores {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Límite N: ");
        int n = sc.nextInt();

        int suma = 0;      // acumulador: va sumando
        int pares = 0;     // contador: va contando
        for (int i = 1; i <= n; i++) {
            suma += i;
            if (i % 2 == 0) {
                pares++;
            }
        }
        double promedio = (double) suma / n;

        System.out.println("Suma de 1 a " + n + " : " + suma);
        System.out.println("Cantidad de pares : " + pares);
        System.out.println("Promedio          : " + promedio);

        // La misma suma con while: hay que inicializar y avanzar la variable a mano
        int j = 1;
        int suma2 = 0;
        while (j <= n) {
            suma2 += j;
            j++;
        }
        System.out.println("Suma con while    : " + suma2);
    }
}
```

Salida esperada:

```text
Límite N: 10
Suma de 1 a 10 : 55
Cantidad de pares : 5
Promedio          : 5.5
Suma con while    : 55
```

### 2.4 Arreglos unidimensionales

Un **arreglo** es una estructura que guarda una cantidad **fija** de elementos del **mismo tipo**, en posiciones numeradas desde `0`. Se accede a cada elemento con su **índice**: `precios[0]` es el primero y `precios[precios.length - 1]` el último. El tamaño no cambia después de crearlo.

**Tabla 4. Operaciones básicas con arreglos**

| Operación | Código |
|---|---|
| Crear vacío | `double[] precios = new double[5];` |
| Crear con valores | `double[] precios = {180.50, 45.00, 8.90};` |
| Leer un elemento | `precios[2]` |
| Modificar | `precios[1] = 47.50;` |
| Cantidad de elementos | `precios.length` |
| Recorrer | `for (int i = 0; i < precios.length; i++)` |

**`ArreglosBasico.java`**

```java
public class ArreglosBasico {
    public static void main(String[] args) {
        double[] precios = {180.50, 45.00, 8.90, 22.50, 12.00};
        System.out.println("Cantidad de elementos: " + precios.length);
        System.out.println("Primer precio: " + precios[0]);
        System.out.println("Último precio: " + precios[precios.length - 1]);

        double total = 0;
        double mayor = precios[0];
        for (int i = 0; i < precios.length; i++) {      // recorrido por índice
            total += precios[i];
            if (precios[i] > mayor) {
                mayor = precios[i];
            }
        }
        System.out.println("Total   : " + total);
        System.out.println("Promedio: " + (total / precios.length));
        System.out.println("Mayor   : " + mayor);

        precios[1] = 47.50;                              // modificar una posición
        System.out.print("Precios  :");
        for (double p : precios) {                       // recorrido for-each (solo lectura)
            System.out.print(" " + p);
        }
        System.out.println();
    }
}
```

Salida esperada:

```text
Cantidad de elementos: 5
Primer precio: 180.5
Último precio: 12.0
Total   : 268.9
Promedio: 53.779999999999994
Mayor   : 180.5
Precios  : 180.5 47.5 8.9 22.5 12.0
```

**Error frecuente:** `ArrayIndexOutOfBoundsException`. Usaste un índice fuera de `0` a `length - 1`; por ejemplo `i <= precios.length` en la condición del ciclo. Usa `<`.

### 2.5 Arreglos paralelos para un registro

Cuando cada producto tiene varios datos (nombre, precio, stock), se pueden guardar en **arreglos paralelos**: la posición `i` de cada arreglo pertenece al mismo producto. Es la estructura más simple para empezar y la usarás en el `market`: `nombres[i]`, `precios[i]` y `stocks[i]` describen al producto `i`.

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** programación guiada de ciclos y arreglos para registrar y listar los productos del `market` (Producto de la sesión en 1.4).

**Propósito de la actividad:** dominar los ciclos controlados por cantidad y registrar y listar datos en arreglos.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: una necesidad, poco código y una prueba. Cada paso indica su modo: **en vivo** (el docente escribe y tú escribes a la par) o **replica** (lo escribes tú, con la guía). Si te atrasas, copia de la guía lo que te falta y continúa con el grupo.

**Actividades para realizar:**

- **3.1** Repetir con `for`.
- **3.2** Contar y acumular.
- **3.3** Generar series.
- **3.4** Recorrer un arreglo.
- **3.5** Registrar y listar productos en arreglos.
- **3.6** Documentar y subir el avance.

### 3.1 Repetir con `for`

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** mostrar la tabla de multiplicar de un número sin escribir diez líneas. Ejecuta `TablaMultiplicar.java` (2.2) y modifícalo para que la tabla vaya del `1` al `12`, y para que muestre solo los resultados pares con `continue`.

**Producto del paso:** el programa modificado y su ejecución con `7`.

### 3.2 Contar y acumular

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** sumar los números de `1` a `N`, contar cuántos son pares y calcular el promedio. Ejecuta `ContadoresAcumuladores.java` (2.3) con `10` y con `100`. Comprueba con la fórmula `N(N+1)/2`: para `100` debe dar `5050`.

**Producto del paso:** los resultados para `10` y `100`, y la comprobación con la fórmula.

**Error frecuente:** el promedio sale `5` en vez de `5.5`. Divides dos `int`. Convierte uno a `double`: `(double) suma / n`.

### 3.3 Generar series

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** producir una sucesión de términos con una regla. Cada término de Fibonacci es la suma de los dos anteriores; el factorial multiplica `1 × 2 × ... × n`; la serie alternada multiplica el signo por `-1` en cada vuelta.

**`Series.java`**

```java
import java.util.Scanner;

public class Series {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Términos de Fibonacci: ");
        int n = sc.nextInt();

        long anterior = 0;
        long actual = 1;
        System.out.print("Fibonacci:");
        for (int i = 1; i <= n; i++) {
            System.out.print(" " + anterior);
            long siguiente = anterior + actual;
            anterior = actual;
            actual = siguiente;
        }
        System.out.println();

        long factorial = 1;
        for (int i = 2; i <= 5; i++) {
            factorial *= i;
        }
        System.out.println("5! = " + factorial);

        System.out.print("Alternada:");
        int signo = 1;
        for (int i = 1; i <= 6; i++) {
            System.out.print(" " + (i * signo));
            signo *= -1;
        }
        System.out.println();
    }
}
```

Salida esperada:

```text
Términos de Fibonacci: 10
Fibonacci: 0 1 1 2 3 5 8 13 21 34
5! = 120
Alternada: 1 -2 3 -4 5 -6
```

**Producto del paso:** la serie con `10` términos y la ejecución con `15`.

**Error frecuente:** el factorial de un número grande sale negativo o incorrecto. `int` se desborda (supera su rango máximo); usa `long`, y aun así `21!` ya no cabe.

### 3.4 Recorrer un arreglo

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** calcular el total, el promedio y el precio mayor de una lista de precios. Primero el algoritmo: se toma el primer elemento como mayor provisional y se compara con los demás. Ejecuta `ArreglosBasico.java` (2.4). Cambia un precio, agrega uno y comprueba que `length` cambia.

**Producto del paso:** el total, promedio y mayor con tus propios precios, verificados a mano.

### 3.5 Registrar y listar productos en arreglos

**Modo: replica.** Lo escribes tú, con la guía; el docente acompaña.

**Necesidad:** guardar los productos del `market` que ingresa el usuario y mostrarlos en una tabla con el valor del inventario. Se usan tres arreglos paralelos con una capacidad fija. Para evitar los problemas de `nextInt()` con `nextLine()` (S2), todo se lee con `nextLine()` y se convierte con `parseInt` o `parseDouble`.

**`RegistroProductos.java`**

```java
import java.util.Locale;
import java.util.Scanner;

public class RegistroProductos {
    public static void main(String[] args) {
        Locale.setDefault(Locale.US);
        Scanner sc = new Scanner(System.in);

        final int CAPACIDAD = 5;
        String[] nombres = new String[CAPACIDAD];
        double[] precios = new double[CAPACIDAD];
        int[] stocks = new int[CAPACIDAD];

        System.out.print("¿Cuántos productos registrarás (1 a " + CAPACIDAD + ")? ");
        int cantidad = Integer.parseInt(sc.nextLine().trim());
        if (cantidad < 1 || cantidad > CAPACIDAD) {
            System.out.println("Cantidad fuera de rango.");
            return;
        }

        for (int i = 0; i < cantidad; i++) {
            System.out.println("Producto " + (i + 1));
            System.out.print("  Nombre: ");
            nombres[i] = sc.nextLine().trim();
            System.out.print("  Precio: ");
            precios[i] = Double.parseDouble(sc.nextLine().trim());
            System.out.print("  Stock : ");
            stocks[i] = Integer.parseInt(sc.nextLine().trim());
        }

        System.out.println();
        System.out.printf("%-4s %-15s %8s %6s%n", "N.º", "Producto", "Precio", "Stock");
        double valorTotal = 0;
        for (int i = 0; i < cantidad; i++) {
            System.out.printf("%-4d %-15s %8.2f %6d%n", i + 1, nombres[i], precios[i], stocks[i]);
            valorTotal += precios[i] * stocks[i];
        }
        System.out.printf("Valor del inventario: S/ %.2f%n", valorTotal);
    }
}
```

Salida esperada:

```text
¿Cuántos productos registrarás (1 a 5)? 3
Producto 1
  Nombre: Arroz 5 kg
  Precio: 22.50
  Stock : 20
  ...

N.º  Producto          Precio  Stock
1    Arroz 5 kg         22.50     20
2    Leche               3.80     12
3    Azúcar              3.20     30
Valor del inventario: S/ 591.60
```

Comprueba a mano: `22.50 × 20 = 450.00`, `3.80 × 12 = 45.60`, `3.20 × 30 = 96.00`; suma `591.60`.

**Producto del paso:** el registro de tres productos y su valor de inventario verificado.

**Error frecuente:** `ArrayIndexOutOfBoundsException` al registrar más productos que la capacidad. El programa valida `cantidad` contra `CAPACIDAD` antes de guardar.

**Reto para quien termina antes** (elige uno; no está resuelto en la guía):

1. Muestra el producto más caro y el de menor stock.
2. Cuenta cuántos productos tienen stock menor a 15.
3. Muestra el número de dígitos de un número y su inverso, usando solo ciclos.

### 3.6 Documentar y subir el avance

Guarda los programas en `portafolio/u2/nivel1-inicial/`, actualiza el `README.md` y sube el avance:

```powershell
git add .
git commit -m "S6: ciclos definidos, contadores, acumuladores y arreglos"
git tag s06
git push origin main --tags
```

**Producto del paso:** portafolio actualizado con la etiqueta `s06`.

**Evidencia de aprendizaje:** tabla de multiplicar, contadores y acumuladores, series, recorrido de un arreglo y registro de productos con su valor de inventario.

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

Agrega al nivel inicial de la Unidad II de tu portafolio **cuatro problemas repetitivos** del banco siguiente y **dos problemas con arreglos**, de los cuales uno debe ser **de tu proyecto**. Cada uno con su modelo, programa y captura con un caso verificado a mano.

**Tabla 5. Banco de problemas repetitivos**

| N.º | Problema | Idea clave |
|---|---|---|
| 1 | Suma de los primeros `N` números (con `for` y con `while`) | Acumulador |
| 2 | Factorial de un número | Producto acumulado |
| 3 | Serie de Fibonacci con `N` términos | Dos variables que se desplazan |
| 4 | Suma de los dígitos de un número | `%` y `/` dentro de un `while` |
| 5 | Inversor de dígitos y número capicúa | `%` y `/` |
| 6 | Mayor y menor de `N` números leídos | Variables de comparación |
| 7 | Triángulo de asteriscos | Ciclo interno según la fila |
| 8 | Contador de vocales de una frase | Recorrer un texto |

**Tabla 6. Banco de problemas con arreglos**

| N.º | Problema | Idea clave |
|---|---|---|
| A | Promedio de las notas de cinco estudiantes | Arreglo de `double` |
| B | Invertir un arreglo en otro | Dos índices |
| C | Contar positivos, negativos y ceros | Tres contadores |
| D | Registrar y listar los datos de tu proyecto | Arreglos paralelos y capacidad fija |

### 4.2 Propósito

Demostrar que puedes repetir procesos y guardar datos en arreglos sin acompañamiento, sobre un problema de tu proyecto.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de ciclo del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S06_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas o salidas de consola con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Qué diferencia hay entre recorrer un arreglo con `for` por índice y con `for-each`? ¿Cuándo usarías cada uno?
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
- Se entregan seis problemas con su modelo, programa y captura.
- Los ciclos tienen condición de parada correcta, sin repeticiones infinitas.
- Se usan contadores y acumuladores inicializados correctamente.
- Los arreglos se recorren sin salirse de su rango.
- Un problema trabaja con los datos del proyecto del estudiante.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Cómo sabes que tu ciclo termina?
2. ¿Qué inicializaste antes del ciclo y por qué?
3. ¿Qué índice es el primero y cuál el último de tu arreglo?
4. ¿Por qué usaste arreglos paralelos para el registro?
5. Cambia en vivo la capacidad y explica qué debes validar.

### 4.6 Rúbrica de evaluación

**Tabla 7. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Ciclos y condiciones de parada* | 25 | Todos los ciclos terminan, con inicio, condición y paso correctos. | Ciclos correctos con una condición mejorable. | Un ciclo termina por casualidad o repite de más. | Hay ciclos infinitos. | |
| 2. Contadores, acumuladores y series* | 25 | Variables inicializadas y actualizadas correctamente, con resultados verificados a mano. | Resultados correctos con una verificación parcial. | Errores de inicialización o de orden. | Los resultados son incorrectos. | |
| 3. Arreglos y recorridos* | 25 | Los arreglos se crean, recorren y modifican sin salirse de su rango. | Uso correcto con detalles menores. | Errores de índice en algún caso. | No usa arreglos. | |
| 4. Registro del proyecto propio* | 25 | Registra y lista los datos del proyecto con capacidad validada. | Registro correcto con detalles menores. | Registro sin validar la capacidad. | No hay registro del proyecto. | |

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

**Resumen breve:** tus programas ya repiten procesos y guardan muchos datos: registran y listan productos en arreglos.

**Dinámica participativa:** en una ronda, cada estudiante dice qué error de índice o de ciclo tuvo hoy.

**Metacognición:** ¿cómo detectas que un ciclo no va a terminar?

**Proyección:** en S7 harás que el programa vuelva a mostrar un menú hasta que el usuario decida salir, y que no acepte datos inválidos.

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/
- Condori Coaquira, A. R. (2026). *Java Programming Basics 3: estructuras iterativas* y *Basics 4: estructuras de datos* [Diapositivas del curso]. Universidad Peruana Unión.

