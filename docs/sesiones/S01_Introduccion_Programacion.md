# S1 - Introducción a la programación
Semana 1: 07/03/2027 - 13/03/2027 · HAA: 2.5 h

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Una computadora hace exactamente lo que se le indica, sin interpretar ni adivinar. Por eso, antes de escribir una línea de código hay que saber resolver el problema paso a paso y decirlo sin ambigüedad. Hoy aprendes a pensar así, preparas tu entorno y escribes tus primeros programas en Java.

### 1.2 Índice

1. Algoritmos y pseudocódigo.
2. Modelo Entrada-Proceso-Salida.
3. Variables y tipos de datos.
4. Primeros programas en Java.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Representar y desarrollar** algoritmos básicos con pseudocódigo y el modelo Entrada-Proceso-Salida, y programarlos en Java con variables de distintos tipos.

### 1.4 Producto de sesión

Portafolio de ejercicios, los cuatro programas `HolaMundo`, `Perimetro`, `FichaProducto` y `ValorInventario`, y el modelo Entrada-Proceso-Salida y el pseudocódigo de los problemas con entrada de datos (`Perimetro` y `ValorInventario`).

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual — Aprendizaje Basado en Problemas (1.1) | Leer el sílabo de la Unidad I y el caso de 1.6; anticipar los pasos del problema antes de programar. Instalar el JDK 21 si ya tienes tu equipo disponible. | Sílabo del curso y esta guía. |
| Clase presencial — Desarrollo incremental y verificación manual (1.4), Desarrollo guiado por especificaciones (1.5) | Se define primero qué debe hacer cada programa (entrada, proceso, salida) y luego se construye por incrementos: el docente escribe en vivo los primeros programas y cada estudiante los replica y los ejecuta en su equipo. | Pasos 3.1 a 3.7 de esta guía. |
| Evaluación formativa — Desarrollo incremental y verificación manual (1.4) | Revisión de los programas ejecutando y comprobando sus resultados. La evidencia se completa fuera del aula. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

Estrategias metodológicas del sílabo VI aplicadas en esta sesión: **Aprendizaje Basado en Problemas (1.1)**, **Desarrollo incremental y verificación manual (1.4)** y **Desarrollo guiado por especificaciones (1.5)**.

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: el pollo en las manos, ¿vivo o muerto?

En una intervención pública en el Perú, el entonces presidente Pedro Castillo relató un antiguo relato sobre un joven que sostenía un pollo entre las manos y le preguntaba a otro si el ave estaba viva o muerta. La trampa estaba en que, cualquiera fuera la respuesta, el resultado cambiaba según lo que el joven decidiera hacer con sus manos: nadie podía asegurar con certeza qué ocurría dentro ni cuál sería la salida. En programación pasa algo parecido cuando entregamos un programa sin definir sus pasos ni revisar cómo transforma los datos: se convierte en una «caja cerrada» cuyo resultado nadie puede explicar ni garantizar.

**Activación de conocimientos previos**

Cuando lees o escuchas un problema por primera vez, ¿qué información necesitas conocer con claridad antes de dar una respuesta?

**Comprensión**

En el relato, ¿qué hacía imposible saber de antemano si el resultado sería «vivo» o «muerto», y cómo se relaciona eso con definir bien la **entrada**, el **proceso** y la **salida** de un algoritmo?

### 1.7 Ubicación en el curso

- Unidad: U1 - Estructuras secuenciales y condicionales.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Portafolio de Soluciones Algorítmicas: de la secuencia a la toma de decisiones.
- Avance del producto en esta sesión: entorno listo, repositorio creado y los primeros programas ejecutados.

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
    class N1 today;
```

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 2. Del problema a la ejecución**

```mermaid
flowchart TB
    P["Problema"] --> A["Algoritmo (pseudocódigo)"]
    A --> C["Programa en Java (.java)"]
    C --> K["Compilador javac: bytecode (.class)"]
    K --> J["Máquina virtual de Java (JVM)"]
    J --> R["Resultado en la consola"]
```

Lectura del diagrama: primero se entiende el problema y se escribe el **algoritmo**; recién después se traduce a Java. El compilador revisa que el programa esté bien escrito y la máquina virtual lo ejecuta. Si el algoritmo está mal, el programa saldrá mal aunque compile.

### 2.2 Algoritmo y pseudocódigo

Un **algoritmo** es una secuencia **finita**, **ordenada** y **no ambigua** de pasos que resuelve un problema. No depende del lenguaje: la misma receta se puede programar en Java, Python o C. El **pseudocódigo** es la forma de escribir el algoritmo en un lenguaje casi natural, sin las reglas estrictas de un lenguaje de programación. Otra forma es el **diagrama de flujo**.

Ejemplo, perímetro de un círculo:

```text
INICIO
    LEER radio
    perimetro <- 2 * PI * radio
    ESCRIBIR perimetro
FIN
```

```mermaid
flowchart TB
    I(["Inicio"]) --> L["Leer radio"]
    L --> P["perimetro = 2 × π × radio"]
    P --> E["Escribir perimetro"]
    E --> F(["Fin"])
```

**Error frecuente:** pasos ambiguos como "calcula el total". Un algoritmo bien escrito dice exactamente qué se calcula y con qué datos.

### 2.3 El modelo Entrada-Proceso-Salida

Todo programa de este curso se puede analizar con el modelo **Entrada-Proceso-Salida** (EPS): qué datos recibe, qué cálculo hace con ellos y qué muestra. Escribirlo antes de programar evita empezar a codificar sin saber qué se pide.

**Tabla 2. Modelo Entrada-Proceso-Salida del perímetro**

| Parte | Contenido |
|---|---|
| Entrada | `radio`, número decimal que da el usuario |
| Proceso | `perimetro = 2 × π × radio` |
| Salida | El perímetro con dos decimales |

### 2.4 Variables, constantes y tipos de datos

Una **variable** es un espacio de memoria con un nombre donde se guarda un dato que puede cambiar. Una **constante** guarda un dato que no cambia (`final` en Java). El **tipo de dato** dice qué clase de valor guarda y cuánta memoria usa. Java exige declarar el tipo.

**Tabla 3. Tipos de datos más usados en Java**

| Tipo | Guarda | Ejemplo |
|---|---|---|
| `int` | Enteros | `int stock = 25;` |
| `long` | Enteros muy grandes | `long poblacion = 8_000_000_000L;` |
| `double` | Decimales | `double precio = 180.50;` |
| `char` | Un carácter | `char categoria = 'P';` |
| `boolean` | Verdadero o falso | `boolean activo = true;` |
| `String` | Texto (es una clase, no un primitivo) | `String nombre = "Arroz";` |

Los otros primitivos (`byte`, `short` y `float`) existen, pero casi no los usarás.

### 2.5 Programar en la era de la inteligencia artificial

Las herramientas de inteligencia artificial generan código, pero no deciden qué problema resolver ni si la solución es correcta. Eso es trabajo tuyo: entender el problema, diseñar el algoritmo y **verificar** el resultado. Quien no sabe programar no puede detectar el error que la herramienta comete. En este curso puedes consultar asistentes, pero **tu portafolio debe poder explicarse y modificarse por ti en vivo**: si no puedes explicar una línea, no es tuya todavía.

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** construcción guiada del portafolio inicial: entorno, repositorio y los cuatro programas (Producto de la sesión en 1.4).

**Propósito de la actividad:** dejar listo el entorno de trabajo del curso y escribir, ejecutar y explicar tus primeros programas.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: una necesidad, poco código y una prueba. Si te atrasas, copia de la guía lo que te falta y continúa con el grupo. Los comandos (`winget`, `chcp 65001`) y las rutas con `\` de esta guía son de **Windows** y se ejecutan en **PowerShell**; en macOS o Linux los comandos de instalación y las rutas cambian (`/`), aunque el código Java y los comandos `java` / `javac` / `git` se comportan igual.

**Actividades para realizar:**

- **3.1** Instalar el entorno.
- **3.2** Definir el proyecto y crear el repositorio.
- **3.3** Escribir el primer programa.
- **3.4** Pasar de un problema a un algoritmo y a un programa.
- **3.5** Usar variables y tipos de datos.
- **3.6** Resolver un algoritmo propio.
- **3.7** Documentar y subir el avance.

### 3.1 Instalar el entorno

Necesitas el **JDK 21** (el kit para compilar y ejecutar Java) y un editor. Los siguientes comandos `winget` son de **Windows** (PowerShell):

```powershell
winget install --id EclipseAdoptium.Temurin.21.JDK --exact
winget install -e --id Microsoft.VisualStudioCode
winget install -e --id Git.Git
```

En macOS: `brew install --cask temurin@21 visual-studio-code` y `brew install git`. En Linux instala `temurin-21-jdk` desde el repositorio de Adoptium. Abre una terminal **nueva** y comprueba:

```powershell
java --version
javac --version
git --version
```

Instala la extensión de Visual Studio Code para Java:

```powershell
code --install-extension vscjava.vscode-java-pack
```

**Producto del paso:** Java 21 y Git respondiendo en la terminal.

**Error frecuente:** `java` no se reconoce como comando. La terminal se abrió antes de instalar: ciérrala y abre una nueva.

**Para completar en clase:** compara tres entornos de desarrollo (por ejemplo Visual Studio Code, NetBeans e IntelliJ IDEA).

**Tabla 4. Cuadro comparativo de entornos de desarrollo (para completar)**

| Entorno | Autor | Año | Ventajas | Desventajas | Uso recomendado |
|---|---|---|---|---|---|
| Visual Studio Code | | | | | |
| NetBeans | | | | | |
| IntelliJ IDEA | | | | | |

### 3.2 Definir el proyecto y crear el repositorio

Todo lo que programes en el curso vive en **un solo repositorio** que es tu portafolio. El repositorio del grupo se crea en GitHub con **Use this template → Create a new repository** desde la plantilla `upeu271/271fp-corp-market` (ver `PLANTILLA.md`), y se nombra `271fp-<campus>-<proyecto>`, donde `<campus>` es `lim`, `jul` o `tpp` y `<proyecto>` es corto, en minúsculas, sin espacios, tildes ni guiones. En la clase el ejemplo es `market`, un sistema para gestionar productos e inventario de una microempresa: `271fp-lim-market`. No se crea con `git init` ni se usa `271fp-corp-market` como repositorio del estudiante.

**Tabla 5. Dónde se usa el nombre del proyecto**

| Elemento | Patrón | Ejemplo de clase |
|---|---|---|
| Repositorio del grupo | `271fp-<campus>-<proyecto>` | `271fp-lim-market` |
| Carpeta de trabajo | `<proyecto>` | `market` |
| Archivo de datos (nivel avanzado de U2) | `data/<entidad>.csv` | `data/productos.csv` |

Clona tu repositorio y crea la estructura del portafolio, que sigue los tres niveles del sílabo (rutas de Windows con `\`):

```powershell
git clone https://github.com/<usuario>/271fp-lim-market.git
cd 271fp-lim-market
mkdir portafolio\u1\nivel1-inicial, portafolio\u1\nivel2-intermedio, portafolio\u1\nivel3-avanzado
```

Crea un `README.md` con el nombre del proyecto y una frase sobre el problema del ejemplo que resolverá.

**Producto del paso:** repositorio creado desde la plantilla, carpeta clonada con la estructura del portafolio y `README.md`.

### 3.3 Escribir el primer programa

**Necesidad:** comprobar que el entorno funciona y reconocer la estructura mínima de un programa Java. Crea `portafolio/u1/nivel1-inicial/HolaMundo.java`:

**`HolaMundo.java`**

```java
public class HolaMundo {
    public static void main(String[] args) {
        System.out.println("¡Hola, mundo!");
    }
}
```

**Tabla 6. Qué hace cada parte del primer programa**

| Línea | Qué hace |
|---|---|
| `public class HolaMundo` | Define la clase; su nombre debe coincidir con el del archivo |
| `public static void main(String[] args)` | Punto donde empieza la ejecución |
| `System.out.println(...)` | Escribe un texto y salta de línea |
| `;` | Termina cada instrucción |

Ejecuta (Java 21 permite ejecutar un archivo directamente):

```powershell
cd portafolio\u1\nivel1-inicial
java HolaMundo.java
```

Salida esperada:

```text
¡Hola, mundo!
```

**Producto del paso:** el mensaje en la consola.

**Error frecuente (Windows):** caracteres raros como `Â¡`. Ejecuta `chcp 65001` en PowerShell (comando de Windows) y vuelve a intentar.

**Error frecuente:** `error: class HolaMundo is public, should be declared in a file named HolaMundo.java`. El nombre del archivo y el de la clase deben ser iguales, con las mismas mayúsculas.

### 3.4 Pasar de un problema a un algoritmo y a un programa

**Problema:** pedir el radio de un círculo y calcular su perímetro. Primero el análisis, luego el programa.

**Paso 1: modelo Entrada-Proceso-Salida.** Ya está en 2.3.

**Paso 2: pseudocódigo.** Ya está en 2.2.

**Paso 3: programa.** Cada línea del código lleva el nombre de la parte del modelo a la que corresponde. Crea `Perimetro.java`:

**`Perimetro.java`**

```java
import java.util.Locale;
import java.util.Scanner;

public class Perimetro {
    public static void main(String[] args) {
        Locale.setDefault(Locale.US);            // el punto como separador decimal
        Scanner sc = new Scanner(System.in);

        System.out.print("Radio del círculo: ");
        double radio = sc.nextDouble();                    // Entrada

        double perimetro = 2 * Math.PI * radio;            // Proceso

        System.out.printf("Perímetro: %.2f%n", perimetro); // Salida
    }
}
```

`Locale.setDefault(Locale.US)` hace que el programa use el punto como separador decimal: sin esa línea, en un Windows en español `5.5` no se reconoce y falla. La usarás en todos los programas.

```powershell
java Perimetro.java
```

Salida esperada:

```text
Radio del círculo: 5
Perímetro: 31.42
```

**Producto del paso:** el perímetro de un círculo de radio `5` es `31.42`.

**Error frecuente:** `InputMismatchException`. Escribiste algo que no es un número, o usaste coma decimal. Escribe `5.5`, no `5,5`.

### 3.5 Usar variables y tipos de datos

**Necesidad:** guardar y mostrar los datos de un producto del `market`, cada uno con el tipo adecuado. Crea `FichaProducto.java`:

**`FichaProducto.java`**

```java
import java.util.Locale;

public class FichaProducto {
    public static void main(String[] args) {
        Locale.setDefault(Locale.US);

        String nombre = "Teclado mecánico";   // texto
        char categoria = 'P';                 // un solo carácter
        double precio = 180.50;               // número con decimales
        int stock = 25;                       // número entero
        boolean activo = true;                // verdadero o falso
        final double IGV = 0.18;              // constante: no cambia

        double precioConIgv = precio * (1 + IGV);

        System.out.println("Producto : " + nombre);
        System.out.println("Categoría: " + categoria);
        System.out.println("Stock    : " + stock);
        System.out.println("Activo   : " + activo);
        System.out.printf("Precio   : S/ %.2f%n", precio);
        System.out.printf("Con IGV  : S/ %.2f%n", precioConIgv);
    }
}
```

Salida esperada:

```text
Producto : Teclado mecánico
Categoría: P
Stock    : 25
Activo   : true
Precio   : S/ 180.50
Con IGV  : S/ 212.99
```

**Producto del paso:** la ficha del producto con su precio y su precio con IGV.

**Error frecuente:** `incompatible types: possible lossy conversion from double to int`. Intentaste guardar un decimal en una variable `int`. Cambia el tipo de la variable o replantea el cálculo.

### 3.6 Resolver un algoritmo propio

**Problema:** calcular el valor del inventario de un producto, es decir, su precio multiplicado por las unidades en stock.

**Tabla 7. Modelo Entrada-Proceso-Salida del valor de inventario**

| Parte | Contenido |
|---|---|
| Entrada | `precio` (decimal) y `stock` (entero) |
| Proceso | `valor = precio × stock` |
| Salida | El valor con dos decimales |

Pseudocódigo:

```text
INICIO
    LEER precio
    LEER stock
    valor <- precio * stock
    ESCRIBIR valor
FIN
```

**`ValorInventario.java`**

```java
import java.util.Locale;
import java.util.Scanner;

public class ValorInventario {
    public static void main(String[] args) {
        Locale.setDefault(Locale.US);
        Scanner sc = new Scanner(System.in);

        System.out.print("Precio unitario (S/): ");
        double precio = sc.nextDouble();
        System.out.print("Unidades en stock: ");
        int stock = sc.nextInt();

        double valor = precio * stock;

        System.out.printf("Valor del inventario: S/ %.2f%n", valor);
    }
}
```

Salida esperada:

```text
Precio unitario (S/): 180.50
Unidades en stock: 25
Valor del inventario: S/ 4512.50
```

**Producto del paso:** el valor `4512.50` con precio `180.50` y stock `25`.

**Reto para quien termina antes** (elige uno; no está resuelto en la guía):

1. Pide también el nombre del producto y muéstralo en el resultado.
2. Calcula el valor del inventario con IGV.
3. Muestra el resultado en dólares con un tipo de cambio que el usuario ingrese.

### 3.7 Documentar y subir el avance

Actualiza el `README.md` con la lista de programas de la sesión y cómo ejecutarlos. Sube el avance a tu repositorio de GitHub:

```powershell
git add .
git commit -m "S1: entorno, HolaMundo, Perimetro, FichaProducto y ValorInventario"
git tag s01
git push -u origin main --tags
```

**Producto del paso:** portafolio publicado con la etiqueta `s01`.

**Evidencia de aprendizaje:** Java ejecutando, repositorio con la estructura del portafolio, cuatro programas ejecutados y el modelo Entrada-Proceso-Salida y el pseudocódigo de los problemas con entrada de datos (`Perimetro` y `ValorInventario`).

## 4. Crea: actividad autónoma

Tiempo: 2 h 30 min fuera del aula (HAA 2.5 h).

### 4.1 Actividad

**Resolver problemas mediante pseudocódigo y el modelo Entrada-Proceso-Salida.** Elige **tres problemas** del banco siguiente y representa cada uno con su tabla Entrada-Proceso-Salida y su pseudocódigo, verificando a mano los pasos del proceso y la salida esperada.

**Tabla 8. Banco de problemas para representar en pseudocódigo**

| N.º | Problema | Entrada | Salida |
|---|---|---|---|
| 1 | Conversión de temperatura | Grados Celsius | Fahrenheit |
| 2 | Área de un círculo | Radio | Área con dos decimales |
| 3 | Salario semanal | Salario por hora y horas por día | Salario de la semana |
| 4 | Promedio de tres notas | Tres notas | Promedio con dos decimales |
| 5 | Precio con descuento | Precio y porcentaje de descuento | Precio final |
| 6 | Perímetro de un rectángulo | Largo y ancho | Perímetro |
| 7 | Conversión de dólares a soles | Monto en dólares | Soles con dos decimales |

### 4.2 Propósito

Demostrar que puedes analizar un problema e identificar entradas, proceso y salida antes de programar, y representarlo sin ambigüedad mediante pseudocódigo.

El producto de la Unidad 1 se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del portafolio.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S01_ApellidoNombre.pdf
```

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** tablas Entrada-Proceso-Salida y pseudocódigo de los tres problemas, con una breve explicación y la verificación a mano de la salida esperada, organizados en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Por qué conviene escribir primero el modelo Entrada-Proceso-Salida y el pseudocódigo? Responde con un ejemplo de uno de tus programas.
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
- El repositorio sigue la convención `271fp-<campus>-<proyecto>` y tiene la estructura del portafolio.
- Cada problema trae su modelo Entrada-Proceso-Salida y su pseudocódigo, coherentes entre sí.
- Los cuatro programas de la sesión compilan y se ejecutan, con un caso de prueba calculado a mano.
- Se usan tipos de datos adecuados (`int`, `double`, `String`).
- En `Perimetro` y `ValorInventario` se documentan el modelo Entrada-Proceso-Salida y el pseudocódigo.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Qué es un algoritmo y qué lo diferencia de un programa?
2. ¿Qué datos de entrada, qué proceso y qué salida tiene tu programa?
3. ¿Por qué usaste `int` en una variable y `double` en otra?
4. ¿Qué error te dio el compilador y cómo lo resolviste?
5. Explica en voz alta una línea de tu código.

### 4.6 Rúbrica de evaluación

**Tabla 9. Rúbrica de evaluación de la sesión**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Entorno y repositorio* | 25 | Java 21 y Git funcionando; repositorio creado desde la plantilla con el nombre `271fp-<campus>-<proyecto>` y la estructura del portafolio. | Entorno y repositorio correctos, con detalles menores. | Entorno parcial o repositorio sin estructura. | No hay entorno ni repositorio. | |
| 2. Algoritmo: pseudocódigo y Entrada-Proceso-Salida* | 25 | Los tres problemas autónomos y los problemas con entrada (`Perimetro`, `ValorInventario`) tienen modelo y pseudocódigo claros y coherentes. | Modelo y pseudocódigo correctos, con detalles menores. | Solo uno de los dos o con ambigüedades. | No hay algoritmo. | |
| 3. Programas Java ejecutables* | 25 | Los cuatro programas compilan, se ejecutan y responden a un caso de prueba verificado a mano. | Programas correctos con una prueba parcial. | Programas que compilan pero con resultados incorrectos. | No compilan. | |
| 4. Variables y tipos de datos* | 25 | Tipos adecuados al dato, constantes bien usadas y formato de salida correcto. | Tipos adecuados con detalles menores. | Tipos mal elegidos que alteran el resultado. | No usa variables correctamente. | |

\* Agregado manual (el criterio no es cita literal del sílabo).

Nota de la sesión = suma de (`Peso` / 100 × `Puntos del nivel obtenido`) = ____ / 20.

Esta rúbrica califica la **Evaluación de Sesiones (ES)** de S1, de carácter individual y con peso **5% en la semana 5** dentro de la Unidad I; **no es la nota final del curso** ni la rúbrica del producto de la unidad (EP, 20% en S5).

Para usar la rúbrica con IA, solicita:

```text
Evalúa el PDF usando la rúbrica de la sesión (A=20, B=15, C=10, D=5).
Justifica cada nivel y verifica la coherencia entre el modelo Entrada-Proceso-Salida, el pseudocódigo y el programa.
Calcula la nota: suma de (Peso/100 × Puntos). Indica 2 fortalezas y 2 recomendaciones.
```

## 5. Cierre

Tiempo: 5 min.

**Resumen breve:** montaste tu entorno y tu portafolio, y pasaste de un problema a un algoritmo y a un programa que funciona.

**Dinámica participativa:** en una ronda, cada estudiante dice qué paso del modelo Entrada-Proceso-Salida le resultó más útil para evitar ambigüedades.

**Metacognición:** ¿qué paso del algoritmo te costó más escribir sin ambigüedad?

**Proyección:** en S2 programarás cálculos más completos: operadores, conversiones y lectura de datos.

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/

