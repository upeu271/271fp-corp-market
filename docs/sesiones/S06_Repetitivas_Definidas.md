# S6 - Estructuras repetitivas definidas: contadores y acumuladores

Semana 6: 11/04/2027 - 17/04/2027 · HAA: 2.5 h

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Registrar un dato es sencillo; repetir el mismo proceso cincuenta veces escribiendo cincuenta veces el mismo código es imposible. Los ciclos definidos permiten que el programa repita por nosotros una cantidad conocida de veces, y con contadores y acumuladores podemos responder «¿cuántos?» y «¿cuánto en total?». Hoy aplicas esa idea a casos como el control de libros y el banco de preguntas de olimpiadas y concursos de programación, siguiendo la metodología de resolución de problemas algorítmicos.

### 1.2 Índice

1. Estructuras repetitivas definidas.
2. Contadores y acumuladores.
3. Metodología de resolución de problemas algorítmicos.
4. Casos aplicados: control de libros y banco de preguntas.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Aplicar** estructuras repetitivas definidas con contadores y acumuladores, documentando entradas, proceso y salida y verificando los resultados obtenidos.

### 1.4 Producto de sesión

Programas `TablaMultiplicar`, `ContadoresAcumuladores`, `ControlLibros` y `BancoPreguntas`, con sus entradas, proceso, salida y resultados verificados a mano.

### 1.5 Metodología

Se articulan las estrategias del apartado VI del sílabo: **Aprendizaje Basado en Problemas (ABP)**, **Estudios de caso**, **Proyectos**, **Desarrollo incremental y verificación manual**, **Desarrollo guiado por especificaciones** y **Aprendizaje servicio**, con el portafolio orientado a un beneficiario real y una reflexión sobre el impacto y la responsabilidad social.

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Revisar el portafolio de la Unidad I. Repetir a mano la suma de `1` a `5` y anotar los pasos. | Guía de la sesión 5 y esta guía. |
| Clase presencial | Bajo **Aprendizaje Basado en Problemas (ABP)** y **Desarrollo incremental y verificación manual**, el docente escribe en vivo los ciclos, contadores y acumuladores; cada estudiante los replica y los adapta a los casos del sílabo. Se aplica además **Desarrollo guiado por especificaciones**: primero se define Entrada-Proceso-Salida y cómo se verificará el resultado. | Pasos 3.1 a 3.6 de esta guía. |
| Evaluación formativa | Revisión de los programas ejecutando y contrastando cada resultado con el cálculo manual. La evidencia se completa fuera del aula. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: el concurso que se corregía a mano

En un concurso de programación con cincuenta problemas, el jurado registraba en papel cuántos aciertos tenía cada participante y sumaba los puntos de cada pregunta. Al cierre, las sumas no coincidían y había que revisar todo. Un programa que recorre las cincuenta respuestas, cuenta los aciertos y acumula el puntaje da el resultado en un instante y permite verificarlo caso por caso. Lo mismo ocurre en una biblioteca que controla cuántos libros están prestados y cuántas páginas se han registrado.

**Activación de conocimientos previos**

¿Cómo responderías «¿cuántos libros se prestaron hoy?» y «¿cuál fue el total de páginas?» sin crear una variable por cada libro?

**Comprensión**

¿Qué dos variables necesitas para llevar la cuenta y el total mientras recorres los datos?

### 1.7 Ubicación en el curso

- Unidad: U2 - Estructuras repetitivas y operaciones algorítmicas.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Portafolio de Soluciones Modulares y Procesamiento Iterativo de Datos.
- Avance del producto en esta sesión: estructuras repetitivas definidas, contadores y acumuladores en el nivel inicial.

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

### 2.2 Estructuras repetitivas definidas

Una **estructura repetitiva** (ciclo o bucle) ejecuta un bloque varias veces. Se llama **definida** cuando se conoce de antemano cuántas veces se repetirá, por ejemplo «10 veces» o «tantas como libros se registraron». Java ofrece tres: `for`, `while` y `do-while`; hoy trabajas con `for` y con `while` cuando la cantidad de vueltas es conocida. Las estructuras condicionales (`while` y `do-while` con centinelas y validación) se desarrollan en S7.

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
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
...
```

**Error frecuente:** un ciclo infinito. Ocurre cuando la condición nunca se vuelve falsa, por ejemplo si en un `while` olvidas avanzar la variable. Detén el programa con `Ctrl+C`.

### 2.3 Contadores y acumuladores

Un **contador** es una variable que aumenta de uno en uno cada vez que ocurre algo. Un **acumulador** es una variable que va sumando (o multiplicando) valores. Ambos se inicializan **antes** del ciclo y se actualizan **dentro** del ciclo.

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

### 2.4 Metodología de resolución de problemas algorítmicos

Antes de escribir código, se describe el problema con el modelo **Entrada-Proceso-Salida** y se decide cómo se verificará el resultado. El **Desarrollo guiado por especificaciones** significa definir primero qué debe hacer el programa y cómo comprobarlo, y recién después construirlo por incrementos.

**Tabla 4. Pasos de la metodología de resolución de problemas algorítmicos**

| Paso | Qué se hace | Ejemplo en control de libros |
|---|---|---|
| 1. Entrada | Identificar los datos que se reciben y su rango | Cantidad de libros, páginas y estado de préstamo |
| 2. Proceso | Definir el ciclo definido, contadores y acumuladores | `for` de `1` a `cantidad`; contar prestados y acumular páginas |
| 3. Salida | Decidir qué resultados se muestran | Libros prestados, total y promedio de páginas |
| 4. Verificación | Comprobar con un caso calculado a mano | Para 2 libros de 120 y 80 páginas: `200` páginas y promedio `100` |

### 2.5 Casos aplicados: control de libros y banco de preguntas

En el **control de libros** se recorre una cantidad conocida de registros para contar los préstamos y acumular páginas. En el **banco de preguntas de olimpiadas y concursos de programación** se recorren las preguntas para contar aciertos y acumular el puntaje obtenido.

**`ControlLibros.java`**

```java
import java.util.Locale;
import java.util.Scanner;

public class ControlLibros {
    public static void main(String[] args) {
        Locale.setDefault(Locale.US);
        Scanner sc = new Scanner(System.in);

        System.out.print("Cantidad de libros registrados: ");
        int cantidad = Integer.parseInt(sc.nextLine().trim());
        if (cantidad <= 0) {
            System.out.println("La cantidad debe ser positiva.");
            return;
        }

        int prestados = 0;       // contador
        int totalPaginas = 0;    // acumulador
        for (int i = 1; i <= cantidad; i++) {
            System.out.println("Libro " + i);
            System.out.print("  Páginas: ");
            int paginas = Integer.parseInt(sc.nextLine().trim());
            System.out.print("  ¿Prestado? (s/n): ");
            String respuesta = sc.nextLine().trim();

            totalPaginas += paginas;
            if (respuesta.equalsIgnoreCase("s")) {
                prestados++;
            }
        }

        System.out.println("Libros prestados   : " + prestados);
        System.out.println("Total de páginas   : " + totalPaginas);
        System.out.printf("Promedio de páginas: %.2f%n", (double) totalPaginas / cantidad);
    }
}
```

Salida esperada (con dos libros: 120 páginas prestado y 80 páginas no prestado):

```text
Cantidad de libros registrados: 2
Libro 1
  Páginas: 120
  ¿Prestado? (s/n): s
Libro 2
  Páginas: 80
  ¿Prestado? (s/n): n
Libros prestados   : 1
Total de páginas   : 200
Promedio de páginas: 100.00
```

**`BancoPreguntas.java`**

```java
import java.util.Scanner;

public class BancoPreguntas {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Preguntas del concurso: ");
        int total = Integer.parseInt(sc.nextLine().trim());
        if (total <= 0) {
            System.out.println("La cantidad debe ser positiva.");
            return;
        }

        int aciertos = 0;    // contador
        int puntos = 0;      // acumulador
        for (int i = 1; i <= total; i++) {
            System.out.print("Puntos de la pregunta " + i + ": ");
            int puntaje = Integer.parseInt(sc.nextLine().trim());
            System.out.print("  ¿Respondió correctamente? (s/n): ");
            if (sc.nextLine().trim().equalsIgnoreCase("s")) {
                aciertos++;
                puntos += puntaje;
            }
        }

        System.out.println("Aciertos: " + aciertos);
        System.out.println("Errores : " + (total - aciertos));
        System.out.println("Puntaje : " + puntos);
    }
}
```

**Error frecuente:** dividir dos `int` al calcular el promedio. Convierte uno a `double`: `(double) totalPaginas / cantidad`.

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** desarrollar en aula algoritmos con estructuras repetitivas definidas, aplicando contadores y acumuladores en casos como control de libros, banco de preguntas de olimpiadas y concursos de programación, siguiendo la metodología de resolución de problemas algorítmicos (Producto de la sesión en 1.4).

**Propósito de la actividad:** dominar los ciclos definidos y el uso correcto de contadores y acumuladores, con verificación manual de cada resultado.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: una necesidad, poco código y una verificación en consola. Si te atrasas, copia de la guía lo que te falta y continúa con el grupo.

**Actividades para realizar:**

- **3.1** Repetir con `for`.
- **3.2** Contar y acumular.
- **3.3** Modelar el problema (Entrada-Proceso-Salida).
- **3.4** Resolver el control de libros.
- **3.5** Resolver el banco de preguntas.
- **3.6** Documentar y subir el avance.

### 3.1 Repetir con `for`

**Necesidad:** mostrar la tabla de multiplicar de un número sin escribir diez líneas. Ejecuta `TablaMultiplicar.java` (2.2) y modifícalo para que la tabla vaya del `1` al `12`, y para que muestre solo los resultados pares con `continue`.

**Producto del paso:** el programa modificado y su ejecución con `7`.

### 3.2 Contar y acumular

**Necesidad:** sumar los números de `1` a `N`, contar cuántos son pares y calcular el promedio. Ejecuta `ContadoresAcumuladores.java` (2.3) con `10` y con `100`. Comprueba con la fórmula `N(N+1)/2`: para `100` debe dar `5050`.

**Producto del paso:** los resultados para `10` y `100`, y la comprobación con la fórmula.

**Error frecuente:** el promedio sale `5` en vez de `5.5`. Divides dos `int`. Convierte uno a `double`: `(double) suma / n`.

### 3.3 Modelar el problema (Entrada-Proceso-Salida)

**Necesidad:** antes de programar el control de libros, completa el modelo del problema.

**Tabla 5. Modelo Entrada-Proceso-Salida del control de libros**

| Bloque | Contenido |
|---|---|
| Entrada | `cantidad` de libros; para cada libro, `paginas` y si está prestado (`s/n`). |
| Proceso | `for` de `1` a `cantidad`; contador `prestados`, acumulador `totalPaginas`, promedio. |
| Salida | Libros prestados, total de páginas y promedio de páginas. |
| Verificación | Con 2 libros de 120 y 80 páginas (solo el primero prestado): `1`, `200` y `100.00`. |

**Producto del paso:** el modelo completado para el banco de preguntas de un concurso de programación.

### 3.4 Resolver el control de libros

**Necesidad:** una biblioteca quiere saber cuántos libros están prestados y cuántas páginas suman los libros registrados. Ejecuta `ControlLibros.java` (2.5) con tres libros de tu elección y comprueba a mano el contador y el acumulador.

**Producto del paso:** la ejecución con tres libros y la verificación manual del total y del promedio.

### 3.5 Resolver el banco de preguntas

**Necesidad:** un jurado de olimpiadas y concursos de programación necesita el puntaje final de un participante. Ejecuta `BancoPreguntas.java` (2.5) con cuatro preguntas y verifica a mano los aciertos, los errores y los puntos.

**Producto del paso:** la ejecución con cuatro preguntas y su comprobación manual.

**Reto para quien termina antes** (elige uno; no está resuelto en la guía):

1. Muestra cuántos libros tienen más de 200 páginas.
2. Cuenta cuántos dígitos tiene un número usando solo un ciclo.
3. Calcula el porcentaje de aciertos del concursante después de leer las preguntas.

### 3.6 Documentar y subir el avance

Guarda los programas en `portafolio/u2/nivel1-inicial/`, actualiza el `README.md` con el modelo Entrada-Proceso-Salida de cada caso y sube el avance:

```powershell
git add .
git commit -m "S6: repetitivas definidas, contadores y acumuladores"
git tag s06
git push origin main --tags
```

**Producto del paso:** portafolio actualizado con la etiqueta `s06`.

**Evidencia de aprendizaje:** tabla de multiplicar, contadores y acumuladores, control de libros y banco de preguntas con sus resultados verificados a mano.

## 4. Crea: actividad autónoma

Tiempo: 2 h 30 min fuera del aula (HAA 2.5 h).

### 4.1 Actividad

Resolver de forma independiente ejercicios adicionales con contadores y acumuladores, documentando entradas, proceso, salida y verificando los resultados obtenidos.

Incluye al menos **cuatro problemas** del banco siguiente (o del dominio de tu proyecto) y un caso propio de control de datos de tu equipo. Para cada uno entrega el modelo Entrada-Proceso-Salida, el programa Java y la ejecución con el resultado comprobado a mano.

**Tabla 6. Banco de ejercicios con contadores y acumuladores**

| N.º | Problema | Idea clave |
|---|---|---|
| 1 | Suma de los primeros `N` números (con `for` y con `while`) | Acumulador |
| 2 | Suma de los dígitos de un número | `%` y `/` dentro de un ciclo |
| 3 | Mayor y menor de `N` números leídos | Variables de comparación |
| 4 | Contador de vocales de una frase | Recorrer un texto |
| 5 | Total y promedio de ventas de `N` días | Acumulador y contador |
| 6 | Conteo de productos con stock menor a un umbral | Contador condicional |
| 7 | Puntaje de un participante con preguntas de distinto valor | Contador y acumulador |
| 8 | Número de dígitos de un entero y su inverso | Ciclo definido por la cantidad de cifras |

### 4.2 Propósito

Demostrar que puedes resolver problemas con estructuras repetitivas definidas, contadores y acumuladores sin acompañamiento, documentando cada etapa y comprobando los resultados.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de ciclo del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S06_ApellidoNombre.pdf
```

Cada captura o salida de consola del informe debe mostrar el caso de entrada y el resultado obtenido, sin recortar la ejecución.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** salidas de consola o capturas con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Qué diferencia hay entre un contador y un acumulador y por qué ambos deben inicializarse antes del ciclo?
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
- Se entregan cuatro problemas con modelo Entrada-Proceso-Salida, programa y resultado verificado.
- Los ciclos son definidos y tienen condición de parada correcta, sin repeticiones infinitas.
- Se usan contadores y acumuladores inicializados y actualizados correctamente.
- Un problema trabaja con los datos del proyecto del estudiante.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Cómo sabes que tu ciclo termina?
2. ¿Qué inicializaste antes del ciclo y por qué?
3. ¿Qué diferencia hay entre un contador y un acumulador?
4. ¿Cómo verificaste a mano uno de tus resultados?
5. Cambia en vivo la cantidad de datos y explica qué debe revisarse antes de dividir.

### 4.6 Rúbrica de evaluación

**Tabla 7. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Estructuras repetitivas definidas* | 25 | Todos los ciclos terminan, con inicio, condición y paso correctos. | Ciclos correctos con una condición mejorable. | Un ciclo termina por casualidad o repite de más. | Hay ciclos infinitos. | |
| 2. Contadores y acumuladores* | 25 | Variables inicializadas y actualizadas correctamente, con resultados verificados a mano. | Resultados correctos con una verificación parcial. | Errores de inicialización o de orden. | Los resultados son incorrectos. | |
| 3. Modelo Entrada-Proceso-Salida y verificación* | 25 | Entradas, proceso y salida documentados y coherentes con la ejecución. | Modelo documentado con una coherencia menor. | Modelo incompleto o poco coherente. | No documenta el modelo. | |
| 4. Casos del sílabo y proyecto propio* | 25 | Resuelve control de libros, banco de preguntas y un caso de su proyecto. | Resuelve los casos con detalles menores. | Resuelve solo algunos casos. | No trabaja con los casos pedidos. | |

\* Agregado manual (el criterio no es cita literal del sílabo).

Nota final = suma de (`Peso` / 100 × `Puntos del nivel obtenido`) = ____ / 20.

Para usar la rúbrica con IA, solicita:

```text
Evalúa el PDF usando la rúbrica de la sesión (A=20, B=15, C=10, D=5).
Justifica cada nivel, verifica que cada resultado esté comprobado con un caso a mano.
Calcula la nota: suma de (Peso/100 × Puntos). Indica 2 fortalezas y 2 recomendaciones.
```

## 5. Cierre

Tiempo: 5 min.

**Resumen breve:** tus programas ya repiten procesos una cantidad conocida de veces y responden «¿cuántos?» y «¿cuánto en total?» con contadores y acumuladores.

**Dinámica participativa:** en una ronda, cada estudiante dice qué error de inicialización o de ciclo tuvo hoy.

**Metacognición:** ¿cómo detectas que un ciclo no va a terminar?

**Proyección:** en S7 construirás el menú repetitivo de la aplicación, con centinelas y validación de opciones y datos de entrada.

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- De la Cueva Hernández, V. M., González Guerra, L. H., & Salinas Gurrión, E. G. (2024). *Estructuras de datos y algoritmos fundamentales*. Editorial Digital del Tecnológico de Monterrey.
- Lévano Rodríguez, D., & Cerdán León, F. E. (2025). *Fundamentos de programación con Java*. Universidad Peruana Unión.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/
- PSeInt: https://pseint.sourceforge.net/
