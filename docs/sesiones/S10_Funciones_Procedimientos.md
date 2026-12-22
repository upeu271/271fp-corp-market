# S10 - Funciones y procedimientos: descomposición modular, parámetros, retornos y ámbito

Semana 10: 09/05/2027 - 15/05/2027 · HAA: 2.5 h

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Un programa de cien líneas en un solo bloque es difícil de leer, de verificar y de corregir. Los programas reales se dividen en subprogramas pequeños con un nombre claro, parámetros y valores de retorno, y conservan su estado en un archivo para no empezar de cero en cada ejecución. Hoy organizas tus soluciones en funciones y procedimientos cohesivos, justificas una mejora algorítmica con números y completas el nivel avanzado del portafolio con carga inicial y reemplazo completo de los datos.

### 1.2 Índice

1. Métodos, funciones y procedimientos.
2. Parámetros, retornos y ámbito.
3. Cohesión y refactorización de soluciones previas.
4. Análisis de complejidad y persistencia básica del estado.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Organizar** las soluciones en funciones y procedimientos cohesivos, definiendo parámetros, retornos y ámbito, **verificar** su funcionamiento en consola con casos de entrada representativos y **implementar** la carga inicial y el reemplazo completo de los datos mediante archivo.

### 1.4 Producto de sesión

Programas `Funciones`, `Market`, `Principal`, `AntesRefactor`, `DespuesRefactor`, `Complejidad`, `Duplicados`, `ArchivoCsv`, `VerificacionArchivoCsv` y `MarketConArchivo`, con la documentación de la responsabilidad de cada módulo y la verificación de la persistencia.

### 1.5 Metodología

Se articulan las estrategias del apartado VI del sílabo: **Aprendizaje Basado en Problemas (ABP)**, **Estudios de caso**, **Proyectos**, **Desarrollo incremental y verificación manual**, **Desarrollo guiado por especificaciones** y **Aprendizaje servicio**, con el portafolio orientado a un beneficiario real y una reflexión sobre el impacto y la responsabilidad social.

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Revisar el portafolio de S9, en especial `Inventario` y el menú de S7. | Guías de las sesiones 7 y 9 y esta guía. |
| Clase presencial | Bajo **Aprendizaje Basado en Problemas (ABP)** y **Desarrollo incremental y verificación manual**, el docente construye en vivo la descomposición modular y la persistencia; cada estudiante refactoriza sus soluciones y verifica cada módulo en consola con casos representativos. Se aplica **Desarrollo guiado por especificaciones** al definir la responsabilidad y los parámetros de cada subprograma antes de implementarlo. | Pasos 3.1 a 3.7 de esta guía. |
| Evaluación formativa | Revisión de las ejecuciones en consola y de la documentación de responsabilidades. La evidencia se completa fuera del aula. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: el inventario que se perdía al cerrar

Una tienda de barrio usaba un programa de consola para registrar su inventario. Cada noche lo cerraban, y cada mañana tenían que volver a ingresar todos los productos. Además, las reglas de descuento y el menú estaban mezclados en un mismo bloque: corregir un cálculo obligaba a revisar todo el archivo. Al separar responsabilidades en subprogramas y guardar el estado completo en un archivo al salir, el código quedó legible y el trabajo del día anterior dejó de perderse.

**Activación de conocimientos previos**

¿Qué les pasa a los datos de un arreglo cuando cierras el programa?

**Comprensión**

¿En qué dos momentos el programa de la tienda lee y escribe el archivo?

### 1.7 Ubicación en el curso

- Unidad: U2 - Estructuras repetitivas y operaciones algorítmicas.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Portafolio de Soluciones Modulares y Procesamiento Iterativo de Datos.
- Avance del producto en esta sesión: nivel avanzado con subprogramas cohesivos, complejidad justificada, carga inicial y reemplazo completo del archivo.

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
    class N10 today;
```

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 2. De la descomposición modular al estado persistente**

```mermaid
flowchart TB
    A["main solo coordina el flujo"] --> B["Subprogramas cohesivos: parámetros y retornos"]
    B --> C["Verificación manual en consola con casos representativos"]
    C --> D["Análisis de complejidad y mejora justificada"]
    D --> E["Carga inicial al iniciar y guardado completo al salir"]
    E --> C
```

Lectura del diagrama: cada módulo recibe lo que necesita por parámetros y devuelve su resultado; no depende de variables globales. La verificación en consola acompaña cada cambio, incluida la mejora algorítmica y la persistencia.

### 2.2 Métodos, funciones y procedimientos

Un **método** es un bloque de código con nombre que realiza una tarea. Un **procedimiento** no devuelve valor (`void`); una **función** calcula y devuelve un valor con `return`. En Java todos los métodos viven dentro de una clase. Dividir el programa en métodos permite reutilizar, verificar y leer cada parte por separado.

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

### 2.3 Cohesión, acoplamiento y refactorización

La **cohesión** mide cuán relacionadas están las tareas que hace un método: uno cohesivo hace **una** sola cosa. El **acoplamiento** mide cuánto depende una parte del programa de otra: conviene que sea **bajo**, es decir, que los módulos se comuniquen por parámetros y retornos, no por variables compartidas. **Refactorizar** es reorganizar el código para mejorar estas cualidades sin cambiar lo que el programa hace.

**Tabla 4. Señales de que un método necesita refactorizarse**

| Señal | Problema | Qué hacer |
|---|---|---|
| Un método de más de 30 líneas | Hace demasiado | Dividirlo en métodos con un nombre claro |
| Un método que lee, calcula y muestra | Baja cohesión | Separar leer, calcular y mostrar |
| Números sueltos como `0.10` o `200` | No se sabe qué significan | Usar constantes con nombre |
| Código copiado en varios lugares | Un cambio exige corregir todos | Extraer un método |
| Variables globales que cambian en varias partes | Alto acoplamiento | Pasar datos por parámetros y devolver resultados |

El mismo cálculo, antes y después de refactorizar. El resultado debe ser idéntico:

**`AntesRefactor.java`**

```java
import java.util.Locale;

public class AntesRefactor {
    public static void main(String[] args) {
        Locale.setDefault(Locale.US);
        double[] precios = {180.50, 45.00, 8.90};
        int[] cantidades = {1, 2, 5};
        double total = 0;
        for (int i = 0; i < precios.length; i++) {
            total += precios[i] * cantidades[i];
        }
        double desc = 0;
        if (total >= 200) {
            desc = total * 0.10;
        }
        total = total - desc;
        System.out.println("Total: S/ " + String.format("%.2f", total));
    }
}
```

**`DespuesRefactor.java`**

```java
import java.util.Locale;

public class DespuesRefactor {

    static final double UMBRAL_DESCUENTO = 200;
    static final double PORCENTAJE_DESCUENTO = 0.10;

    static double subtotal(double[] precios, int[] cantidades) {
        double total = 0;
        for (int i = 0; i < precios.length; i++) {
            total += precios[i] * cantidades[i];
        }
        return total;
    }

    static double descuento(double subtotal) {
        return subtotal >= UMBRAL_DESCUENTO ? subtotal * PORCENTAJE_DESCUENTO : 0;
    }

    static void mostrarTotal(double total) {
        System.out.println("Total: S/ " + String.format("%.2f", total));
    }

    public static void main(String[] args) {
        Locale.setDefault(Locale.US);
        double[] precios = {180.50, 45.00, 8.90};
        int[] cantidades = {1, 2, 5};

        double subtotal = subtotal(precios, cantidades);
        mostrarTotal(subtotal - descuento(subtotal));
    }
}
```

Los dos programas imprimen `Total: S/ 283.50`.

### 2.4 Análisis de complejidad y mejora justificada

La **complejidad** de un algoritmo describe cómo crece su trabajo cuando crece la cantidad de datos `n`. No se mide en segundos (depende de la computadora) sino en **operaciones**: comparaciones, intercambios, pasos. Una mejora algorítmica **se justifica con números**: se cuentan las operaciones antes y después.

**Tabla 5. Cómo crece el costo con el tamaño de los datos**

| Costo | Se lee | Ejemplo | Con 1000 datos |
|---|---|---|---|
| `log n` | Logarítmico | Búsqueda binaria | Unas 10 operaciones |
| `n` | Lineal | Búsqueda lineal, recorrer un arreglo | 1000 |
| `n log n` | Casi lineal | Ordenar con `Arrays.sort` | Unas 10 000 |
| `n²` | Cuadrático | Burbuja, comparar todos con todos | 1 000 000 |

**`Complejidad.java`**

```java
public class Complejidad {

    // Cuenta cuántas comparaciones hace la búsqueda lineal hasta terminar.
    static int comparacionesLineal(int[] datos, int objetivo) {
        int comparaciones = 0;
        for (int dato : datos) {
            comparaciones++;
            if (dato == objetivo) {
                break;
            }
        }
        return comparaciones;
    }

    // Cuenta cuántas comparaciones hace la búsqueda binaria hasta terminar.
    static int comparacionesBinaria(int[] datos, int objetivo) {
        int comparaciones = 0;
        int bajo = 0;
        int alto = datos.length - 1;
        while (bajo <= alto) {
            int medio = (bajo + alto) / 2;
            comparaciones++;
            if (datos[medio] == objetivo) {
                break;
            } else if (datos[medio] < objetivo) {
                bajo = medio + 1;
            } else {
                alto = medio - 1;
            }
        }
        return comparaciones;
    }

    public static void main(String[] args) {
        int[] tamanios = {1_000, 100_000, 1_000_000};
        System.out.printf("%12s %14s %14s%n", "n (datos)", "lineal", "binaria");
        for (int n : tamanios) {
            int[] datos = new int[n];
            for (int i = 0; i < n; i++) {
                datos[i] = i * 2;            // pares, ordenados
            }
            int ausente = -1;                // peor caso: el dato no existe
            System.out.printf("%,12d %,14d %,14d%n", n,
                    comparacionesLineal(datos, ausente), comparacionesBinaria(datos, ausente));
        }
    }
}
```

Salida esperada:

```text
   n (datos)         lineal        binaria
        1,000          1,000              9
      100,000        100,000             16
    1,000,000      1,000,000             19
```

**Error frecuente:** concluir que la binaria «siempre es mejor». Exige datos ordenados; si los datos cambian a menudo, mantenerlos ordenados también cuesta.

### 2.5 Persistencia básica: carga inicial y reemplazo completo

Los datos en arreglos **desaparecen** cuando el programa termina. La **persistencia** es guardarlos en un lugar que sobreviva. Aquí se usa un **archivo de texto CSV** (valores separados por comas), donde cada línea es un producto.

**Tabla 6. Formato del archivo de productos**

```text
codigo,nombre,precio,stock
P01,Teclado mecánico,180.5,25
P02,Mouse óptico,45.0,60
```

| Línea | Contenido |
|---|---|
| 1 | Encabezado con los nombres de las columnas |
| 2 en adelante | Un producto por línea, campos separados por coma |

La estrategia de la Unidad II es el **reemplazo completo**: al guardar, el archivo se **reescribe entero** con el estado actual de los arreglos; al iniciar, se **carga** entero. No se editan líneas sueltas del archivo: el CRUD ocurre **en memoria** y el archivo es solo una copia del estado completo. Para guardar sin riesgo, se escribe en un archivo temporal y luego se reemplaza el original.

**`ArchivoCsv.java`**

```java
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.List;

public class ArchivoCsv {

    private static final String ENCABEZADO = "codigo,nombre,precio,stock";

    // Reemplaza el archivo completo con el estado actual de los arreglos.
    public static void guardar(String ruta, String[] codigos, String[] nombres, double[] precios, int[] stocks, int cantidad)
            throws IOException {
        List<String> lineas = new ArrayList<>();
        lineas.add(ENCABEZADO);
        for (int i = 0; i < cantidad; i++) {
            lineas.add(codigos[i] + "," + nombres[i].replace(",", " ") + "," + precios[i] + "," + stocks[i]);
        }

        Path destino = Paths.get(ruta);
        if (destino.getParent() != null) {
            Files.createDirectories(destino.getParent());
        }
        // Se escribe en un archivo temporal y luego se reemplaza: si algo falla a medias, el archivo anterior sigue intacto.
        Path temporal = Paths.get(ruta + ".tmp");
        Files.write(temporal, lineas, StandardCharsets.UTF_8);
        Files.move(temporal, destino, StandardCopyOption.REPLACE_EXISTING);
    }

    // Lee el archivo y devuelve cuántos productos cargó. Si el archivo no existe, devuelve 0.
    public static int cargar(String ruta, String[] codigos, String[] nombres, double[] precios, int[] stocks) throws IOException {
        Path origen = Paths.get(ruta);
        if (!Files.exists(origen)) {
            return 0;
        }
        List<String> lineas = Files.readAllLines(origen, StandardCharsets.UTF_8);
        int cantidad = 0;
        for (int i = 1; i < lineas.size() && cantidad < codigos.length; i++) {      // la línea 0 es el encabezado
            String[] partes = lineas.get(i).split(",");
            if (partes.length != 4) {
                continue;                                  // línea dañada: se ignora
            }
            try {
                double precio = Double.parseDouble(partes[2]);
                int stock = Integer.parseInt(partes[3]);
                codigos[cantidad] = partes[0];
                nombres[cantidad] = partes[1];
                precios[cantidad] = precio;
                stocks[cantidad] = stock;
                cantidad++;
            } catch (NumberFormatException e) {
                // línea con datos inválidos: se ignora
            }
        }
        return cantidad;
    }
}
```

**Limitación consciente:** un nombre con coma rompería el formato. Esta versión reemplaza la coma por un espacio; una solución profesional usaría comillas o un formato más robusto, que no es objeto de este curso.

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** organizar las soluciones en subprogramas cohesivos, definir parámetros y retornos, verificarlas en consola con casos representativos e integrar la carga inicial y el guardado completo del estado (Producto de la sesión en 1.4).

**Propósito de la actividad:** dejar el código del portafolio modular y legible, justificar con números una mejora algorítmica y lograr que los datos sobrevivan entre ejecuciones.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: una necesidad, poco código y una verificación manual en consola con casos válidos, inválidos y de borde. Compila los archivos de cada paso juntos: `javac -d out *.java`.

**Actividades para realizar:**

- **3.1** Reconocer métodos, parámetros y ámbito.
- **3.2** Separar reglas y presentación en `Market` y `Principal`.
- **3.3** Refactorizar sin cambiar el resultado.
- **3.4** Medir y justificar una mejora algorítmica.
- **3.5** Guardar, cargar y verificar el estado.
- **3.6** Integrar el archivo al menú.
- **3.7** Documentar y subir el avance.

### 3.1 Reconocer métodos, parámetros y ámbito

**Necesidad:** identificar cada parte de un método y su ámbito. Ejecuta `Funciones.java` (2.2) y completa la tabla de 2.2 con los métodos del programa: ámbito, tipo de retorno, nombre y parámetros.

**Producto del paso:** la tabla completada para `imprimirTitulo`, `calcularIgv` y `formatear`.

**Error frecuente:** `non-static method ... cannot be referenced from a static context`. Llamaste desde `main` (que es `static`) a un método sin `static`. Agrega `static` al método.

### 3.2 Separar reglas y presentación en `Market` y `Principal`

**Necesidad:** sacar las reglas de negocio a una clase `Market` y dejar que `Principal` solo lea, llame y muestra. Cada método recibe parámetros y devuelve un valor; no hay estado global.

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

**Producto del paso:** el programa dividido en `Market` y `Principal`, verificado con `250` (frecuente), `199.99` y `0`.

**Error frecuente:** `error: cannot find symbol ... class Market`. Compilaste `Principal.java` sin `Market.java`. Compila todos los archivos juntos o usa `javac -d out *.java`.

### 3.3 Refactorizar sin cambiar el resultado

**Necesidad:** ordenar un programa que funciona. Ejecuta `AntesRefactor.java` y `DespuesRefactor.java` (2.3): deben imprimir exactamente lo mismo. Luego elige un módulo de tu portafolio con más de 30 líneas o que mezcle tareas, documenta su responsabilidad y refactorízalo comprobando que la salida no cambie.

**Producto del paso:** el módulo antes y después, con la verificación manual de que ambos producen la misma salida.

### 3.4 Medir y justificar una mejora algorítmica

**Necesidad:** comprobar con números que la búsqueda binaria hace menos trabajo con muchos datos, y decidir si una mejora vale la pena. Ejecuta `Complejidad.java` (2.4). Después compara dos formas de detectar duplicados en `Duplicados.java`.

**`Duplicados.java`**

```java
import java.util.Arrays;

public class Duplicados {

    // Compara cada dato con todos los siguientes: n × n comparaciones.
    static int comparacionesCuadratico(int[] datos) {
        int comparaciones = 0;
        for (int i = 0; i < datos.length; i++) {
            for (int j = i + 1; j < datos.length; j++) {
                comparaciones++;
                if (datos[i] == datos[j]) {
                    return comparaciones;
                }
            }
        }
        return comparaciones;
    }

    // Ordena una copia y compara solo los vecinos: n comparaciones (más el costo de ordenar).
    static int comparacionesOrdenado(int[] datos) {
        int[] copia = datos.clone();
        Arrays.sort(copia);
        int comparaciones = 0;
        for (int i = 1; i < copia.length; i++) {
            comparaciones++;
            if (copia[i] == copia[i - 1]) {
                return comparaciones;
            }
        }
        return comparaciones;
    }

    public static void main(String[] args) {
        int n = 2000;
        int[] datos = new int[n];
        for (int i = 0; i < n; i++) {
            datos[i] = i;                  // sin duplicados: peor caso
        }
        System.out.println("Datos sin duplicados: " + n);
        System.out.println("Comparando todos con todos: " + comparacionesCuadratico(datos) + " comparaciones");
        System.out.println("Ordenando y comparando vecinos: " + comparacionesOrdenado(datos) + " comparaciones");
    }
}
```

Salida esperada de `Duplicados`:

```text
Datos sin duplicados: 2000
Comparando todos con todos: 1999000 comparaciones
Ordenando y comparando vecinos: 1999 comparaciones
```

**Producto del paso:** la tabla de comparaciones, tu decisión escrita de si aplicas la mejora en tu proyecto y la justificación con números.

### 3.5 Guardar, cargar y verificar el estado

**Necesidad:** estar seguro de que guardar y cargar no pierden ni corrompen datos. Revisa `ArchivoCsv.java` (2.5) y explica con tus palabras para qué sirve el archivo temporal.

**Tabla 7. Casos de verificación de la persistencia**

| Caso | Resultado esperado |
|---|---|
| Guardar y volver a cargar | Los mismos productos |
| Nombre con tilde | Se conserva |
| Nombre con coma | La coma se reemplaza por un espacio |
| El archivo no existe | Carga `0` y no falla |
| Líneas con datos dañados | Se ignoran; se cargan las válidas |
| Guardar menos productos que antes | El archivo queda solo con los actuales |
| Después de guardar | No queda archivo temporal |

**`VerificacionArchivoCsv.java`**

```java
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Objects;

public class VerificacionArchivoCsv {
    private static int total = 0;
    private static int fallidas = 0;

    static void verificar(String caso, Object esperado, Object obtenido) {
        total++;
        if (Objects.equals(esperado, obtenido)) {
            System.out.println("OK    " + caso);
        } else {
            fallidas++;
            System.out.println("FALLA " + caso + " -> esperado " + esperado + " pero fue " + obtenido);
        }
    }

    static void verificarDecimal(String caso, double esperado, double obtenido) {
        total++;
        if (Math.abs(esperado - obtenido) < 0.005) {
            System.out.println("OK    " + caso);
        } else {
            fallidas++;
            System.out.println("FALLA " + caso + " -> esperado " + esperado + " pero fue " + obtenido);
        }
    }

    static void resumen() {
        System.out.println((total - fallidas) + " de " + total + " verificaciones correctas");
        if (fallidas > 0) {
            System.exit(1);
        }
    }

    public static void main(String[] args) throws IOException {
        Path carpeta = Files.createTempDirectory("market-verificacion");
        String ruta = carpeta.resolve("data").resolve("productos.csv").toString();

        String[] codigos = {"P01", "P02", null, null};
        String[] nombres = {"Teclado mecánico", "Mouse, óptico", null, null};
        double[] precios = {180.50, 45.00, 0, 0};
        int[] stocks = {25, 60, 0, 0};

        // guardar y volver a cargar en arreglos nuevos
        ArchivoCsv.guardar(ruta, codigos, nombres, precios, stocks, 2);
        String[] c = new String[4];
        String[] n = new String[4];
        double[] p = new double[4];
        int[] s = new int[4];
        int cantidad = ArchivoCsv.cargar(ruta, c, n, p, s);
        verificar("se cargaron 2 productos", 2, cantidad);
        verificar("código del primero", "P01", c[0]);
        verificar("nombre con tilde", "Teclado mecánico", n[0]);
        verificarDecimal("precio del primero", 180.50, p[0]);
        verificar("stock del segundo", 60, s[1]);
        verificar("la coma del nombre se reemplaza", "Mouse  óptico", n[1]);

        // archivo inexistente
        verificar("sin archivo, carga 0", 0, ArchivoCsv.cargar(carpeta.resolve("nada.csv").toString(), c, n, p, s));

        // líneas dañadas
        Files.write(Path.of(ruta), List.of("codigo,nombre,precio,stock", "P01,Arroz,4.50,20", "linea rota",
                "P02,Leche,abc,5", "P03,Azúcar,3.20,30"), StandardCharsets.UTF_8);
        cantidad = ArchivoCsv.cargar(ruta, c, n, p, s);
        verificar("ignora las líneas dañadas", 2, cantidad);
        verificar("la segunda válida es P03", "P03", c[1]);

        // reemplazo completo: lo que no está en los arreglos desaparece del archivo
        ArchivoCsv.guardar(ruta, codigos, nombres, precios, stocks, 1);
        verificar("el archivo se reemplazó por completo", 1, ArchivoCsv.cargar(ruta, c, n, p, s));
        verificar("no queda archivo temporal", false, Files.exists(Path.of(ruta + ".tmp")));

        resumen();
    }
}
```

```powershell
javac -d out ArchivoCsv.java VerificacionArchivoCsv.java
java -cp out VerificacionArchivoCsv
```

Salida esperada (resumen):

```text
OK    se cargaron 2 productos
OK    código del primero
...
11 de 11 verificaciones correctas
```

**Producto del paso:** las 11 verificaciones correctas y tu explicación del archivo temporal.

**Error frecuente:** `NoSuchFileException` al cargar la primera vez. Es lo que `cargar` evita: si el archivo no existe, devuelve `0` y el programa empieza vacío.

### 3.6 Integrar el archivo al menú

**Necesidad:** que el programa cargue los datos al iniciar y guarde el estado completo al salir, sin hacer CRUD directamente sobre el archivo. El menú llama a `cargar` antes del ciclo y a `guardar` después de él; las operaciones de registro y consulta usan `Inventario` (S9) sobre los arreglos en memoria.

**`MarketConArchivo.java`**

```java
import java.io.IOException;
import java.util.Locale;
import java.util.Scanner;

public class MarketConArchivo {
    static final int CAPACIDAD = 20;
    static final String RUTA = "data/productos.csv";

    public static void main(String[] args) throws IOException {
        Locale.setDefault(Locale.US);
        Scanner sc = new Scanner(System.in);
        String[] codigos = new String[CAPACIDAD];
        String[] nombres = new String[CAPACIDAD];
        double[] precios = new double[CAPACIDAD];
        int[] stocks = new int[CAPACIDAD];

        // 1. Carga inicial
        int cantidad = ArchivoCsv.cargar(RUTA, codigos, nombres, precios, stocks);
        System.out.println("Productos cargados: " + cantidad);

        int opcion;
        do {
            System.out.print("1. Registrar  2. Listar  3. Guardar y salir: ");
            opcion = Integer.parseInt(sc.nextLine().trim());
            if (opcion == 1) {
                System.out.print("  Código: ");
                String codigo = sc.nextLine();
                System.out.print("  Nombre: ");
                String nombre = sc.nextLine();
                System.out.print("  Precio: ");
                double precio = Double.parseDouble(sc.nextLine().trim());
                System.out.print("  Stock : ");
                int stock = Integer.parseInt(sc.nextLine().trim());
                int nueva = Inventario.registrar(codigos, nombres, precios, stocks, cantidad, codigo, nombre, precio, stock);
                if (nueva < 0) {
                    System.out.println("  No se pudo registrar (código repetido o sin espacio).");
                } else {
                    cantidad = nueva;
                    System.out.println("  Registrado.");
                }
            } else if (opcion == 2) {
                for (int i = 0; i < cantidad; i++) {
                    System.out.printf("  %s  %-16s S/ %7.2f  %d%n", codigos[i], nombres[i], precios[i], stocks[i]);
                }
            }
        } while (opcion != 3);

        // 2. Guardado completo del estado
        ArchivoCsv.guardar(RUTA, codigos, nombres, precios, stocks, cantidad);
        System.out.println("Estado guardado: " + cantidad + " productos.");
    }
}
```

Se ejecuta **dos veces** para comprobar la persistencia:

```powershell
javac -d out Inventario.java ArchivoCsv.java MarketConArchivo.java
java -cp out MarketConArchivo
java -cp out MarketConArchivo
```

Salida esperada:

```text
--- corrida 1 ---
Productos cargados: 0
1. Registrar  2. Listar  3. Guardar y salir:   Código:   Nombre:   Precio:   Stock :   Registrado.
1. Registrar  2. Listar  3. Guardar y salir:   Código:   Nombre:   Precio:   Stock :   Registrado.
1. Registrar  2. Listar  3. Guardar y salir: Estado guardado: 2 productos.
--- corrida 2 ---
Productos cargados: 2
1. Registrar  2. Listar  3. Guardar y salir:   P01  Teclado mecánico S/  180.50  25
  P02  Mouse óptico     S/   45.00  60
1. Registrar  2. Listar  3. Guardar y salir:   Código:   Nombre:   Precio:   Stock :   No se pudo registrar (código repetido o sin espacio).
1. Registrar  2. Listar  3. Guardar y salir: Estado guardado: 2 productos.
```

En la segunda corrida el programa empieza con los dos productos de la primera, y rechaza `P01` porque ya existe (el CRUD ocurre en memoria con `Inventario.registrar`, no sobre el archivo).

**Producto del paso:** las dos ejecuciones y el archivo `data/productos.csv` abierto en un editor de texto.

**Error frecuente:** guardar solo al salir con la opción 3: si el programa se cierra de otra forma, se pierden los cambios. En tu proyecto puedes guardar también después de cada operación.

**Reto para quien termina antes** (elige uno; no está resuelto en la guía):

1. Agrega al menú una opción «Reemplazar todos los datos desde un archivo» que pida la ruta.
2. Cuenta las comparaciones de burbuja y de selección con 1000 datos y compáralas.
3. Mide con `System.nanoTime()` cuánto tarda cargar 10 000 productos.

### 3.7 Documentar y subir el avance

Guarda los archivos en `portafolio/u2/nivel3-avanzado/`, con un `README.md` que documente la responsabilidad de cada módulo, cómo compilar y cómo verificar la carga y el guardado. No subas tu archivo `data/productos.csv` con datos reales: agrega `data/*.csv` al `.gitignore`, salvo un archivo de ejemplo.

```powershell
git add .
git commit -m "S10: funciones y procedimientos, complejidad y persistencia"
git tag s10
git push origin main --tags
```

**Producto del paso:** portafolio actualizado con la etiqueta `s10`.

**Evidencia de aprendizaje:** módulos documentados con parámetros y retornos, el conteo de operaciones de una mejora justificada, las 11 verificaciones de `ArchivoCsv` y las dos ejecuciones del menú con archivo.

## 4. Crea: actividad autónoma

Tiempo: 2 h 30 min fuera del aula (HAA 2.5 h).

### 4.1 Actividad

Refactorizar soluciones previas en funciones y procedimientos, evitando estado global innecesario y documentando la responsabilidad de cada módulo.

Completa el **nivel avanzado de tu portafolio de la Unidad II**, que puede ser la base de tu Proyecto Integrador Final: una aplicación de consola con menú repetitivo, funciones y procedimientos cohesivos, y carga inicial y guardado completo de los datos mediante archivo. Entrega:

- El código refactorizado de soluciones previas (S6-S9), con constantes con nombre, parámetros y retornos claros, sin estado global innecesario y con un `README.md` que documente la responsabilidad de cada módulo.
- La verificación en consola de los módulos principales y del archivo, con casos normales, de borde e inválidos (archivo inexistente y líneas dañadas).
- El **análisis de una mejora algorítmica** con el conteo de operaciones antes y después, y la justificación de tu decisión.
- El archivo de datos de ejemplo.

**Tabla 8. Mejoras algorítmicas para analizar**

| N.º | Mejora que puedes analizar |
|---|---|
| 1 | Búsqueda lineal frente a búsqueda binaria en tu catálogo |
| 2 | Detección de duplicados comparando todos con todos frente a ordenar primero |
| 3 | Burbuja frente a selección frente a `Arrays.sort` con tus datos |
| 4 | Factorial o Fibonacci iterativo frente a recursivo (evidencia introductoria para S11) |

Recuerda la regla de la Unidad II: el archivo se **reemplaza por completo** y **no** se hace CRUD directamente sobre él.

### 4.2 Propósito

Demostrar que puedes organizar y refactorizar tus soluciones en subprogramas cohesivos, justificar una mejora con números y conservar el estado completo de los arreglos entre ejecuciones.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de ciclo del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S10_ApellidoNombre.pdf
```

Cada captura o salida de consola del informe debe mostrar los casos de entrada y los resultados obtenidos, sin recortar la ejecución.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** salidas de consola o capturas con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Qué módulo refactorizaste y cómo documentaste su responsabilidad, parámetros y retorno?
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
- Las soluciones previas están refactorizadas en funciones y procedimientos cohesivos, con parámetros y retornos, sin estado global innecesario.
- El `README.md` documenta la responsabilidad de cada módulo.
- Hay verificación en consola de la carga y el guardado, incluidos archivo inexistente y líneas dañadas.
- Se muestra el conteo de operaciones antes y después de una mejora, con la justificación.
- El menú carga al iniciar y guarda el estado completo, sin hacer CRUD directamente sobre el archivo.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Qué diferencia hay entre un procedimiento y una función?
2. ¿Qué parámetros y retornos definiste para el módulo que refactorizaste?
3. ¿Por qué evitaste una variable global en ese módulo?
4. ¿Cómo justificas con números la mejora que elegiste?
5. ¿Por qué se reemplaza el archivo completo y no se edita una línea?

### 4.6 Rúbrica de evaluación

**Tabla 9. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Descomposición modular y ámbito* | 25 | Módulos cohesivos, con ámbito y responsabilidad documentada, sin estado global innecesario. | Módulos correctos con alguna responsabilidad mezclada. | Módulos que dependen de variables globales. | No organiza en módulos. | |
| 2. Parámetros, retornos y verificación en consola* | 25 | Parámetros y retornos claros, verificados con casos representativos válidos, inválidos y de borde. | Verificación correcta con casos parciales. | Verificación que solo cubre el caso normal. | No verifica los módulos. | |
| 3. Análisis de complejidad y mejora justificada* | 25 | Cuenta operaciones antes y después y justifica la decisión con números y código legible. | Conteo correcto con justificación parcial. | Afirma una mejora sin medirla. | No analiza algoritmos. | |
| 4. Carga inicial y reemplazo completo del archivo* | 25 | Carga al iniciar y reemplaza el archivo completo; maneja archivo inexistente y líneas dañadas. | Carga y guarda con un caso sin manejar. | Carga o guarda, pero no ambos, o edita el archivo directamente. | No hay persistencia. | |

\* Agregado manual (el criterio no es cita literal del sílabo).

Nota final = suma de (`Peso` / 100 × `Puntos del nivel obtenido`) = ____ / 20.

Para usar la rúbrica con IA, solicita:

```text
Evalúa el PDF usando la rúbrica de la sesión (A=20, B=15, C=10, D=5).
Justifica cada nivel y comprueba la coherencia entre entradas, salidas y documentación de módulos.
Calcula la nota: suma de (Peso/100 × Puntos). Indica 2 fortalezas y 2 recomendaciones.
```

## 5. Cierre

Tiempo: 5 min.

**Resumen breve:** tus soluciones quedaron organizadas en funciones y procedimientos cohesivos, justificaste una mejora con números y tu aplicación carga y guarda el estado completo de los arreglos.

**Dinámica participativa:** en una ronda, cada estudiante dice qué módulo refactorizó y qué responsabilidad documentó.

**Metacognición:** ¿cómo decides cuándo dejar de mejorar un código?

**Proyección:** en S11 diseñarás algoritmos utilizando los conceptos de recursividad para tu proyecto integrador.

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- De la Cueva Hernández, V. M., González Guerra, L. H., & Salinas Gurrión, E. G. (2024). *Estructuras de datos y algoritmos fundamentales*. Editorial Digital del Tecnológico de Monterrey.
- Lévano Rodríguez, D., & Cerdán León, F. E. (2025). *Fundamentos de programación con Java*. Universidad Peruana Unión.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/
- Oracle. (s. f.). *Package java.nio.file*. https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/package-summary.html
- Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2022). *Introduction to Algorithms* (4.ª ed.). The MIT Press.
- PSeInt: https://pseint.sourceforge.net/
