# S1 - Refactorización, optimización y persistencia básica

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Un programa que funciona no está terminado. Si el código es difícil de leer nadie podrá mejorarlo, si es lento no resistirá más datos y si no guarda nada, todo lo registrado desaparece al cerrarlo. Hoy dejas tu aplicación ordenada, justificas una mejora con números y haces que los datos sobrevivan.

### 1.2 Índice

1. Cohesión, acoplamiento y refactorización.
2. Análisis de complejidad y mejora de algoritmos.
3. Persistencia básica con archivos.
4. Carga inicial y reemplazo completo de los datos.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Refactorizar** una solución, **justificar** una mejora algorítmica con evidencia e **implementar** la carga inicial y el reemplazo completo de los datos desde y hacia un archivo.

### 1.4 Producto de sesión

Programas `DespuesRefactor`, `Complejidad`, `Duplicados`, `Persistencia` y `MarketConArchivo`, con 11 pruebas de persistencia en verde y el menú del `market` que carga y guarda sus datos.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Revisar el portafolio de S9 y tener las pruebas del inventario en verde. | Guías de las sesiones 4, 8 y 9 y esta guía. |
| Clase presencial | El docente escribe en vivo la persistencia con sus pruebas; cada estudiante la integra al menú de su proyecto. | Pasos 3.1 a 3.7 de esta guía. |
| Evaluación formativa | Revisión de las ejecuciones. La evidencia se completa fuera del aula. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: el inventario que se perdía al cerrar

Una tienda de barrio usaba un programa de consola para registrar su inventario. Cada noche lo cerraban, y cada mañana tenían que volver a ingresar todos los productos. Al agregar un archivo donde el programa guardaba su estado al salir y lo cargaba al entrar, el trabajo del día anterior dejó de perderse.

**Preguntas de análisis**

**Activación de conocimientos previos**

1. ¿Dónde viven los datos de un arreglo mientras el programa se ejecuta, y qué les pasa al cerrarlo?
2. ¿Cómo sabrías si una versión nueva de tu código es mejor que la anterior?

**Comprensión**

1. ¿Por qué se guarda en un archivo temporal antes de reemplazar el original?
2. ¿Cuándo se justifica cambiar un algoritmo que ya funciona?

### 1.7 Ubicación en el curso

- Unidad: U2 - Estructuras repetitivas y operaciones algorítmicas.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Portafolio de Soluciones Modulares y Procesamiento Iterativo de Datos.
- Avance del producto en esta sesión: código refactorizado y datos que sobreviven entre ejecuciones.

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
    class N10 today;
```

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 2. Ciclo de mejora del código**

```mermaid
flowchart TB
    A["Código que funciona"] --> B["Pruebas en verde"]
    B --> C["Refactorizar: ordenar sin cambiar el resultado"]
    C --> D["Medir: ¿cuánto trabaja el algoritmo?"]
    D --> E["Mejorar el algoritmo si se justifica"]
    E --> F["Guardar el estado en un archivo"]
    F --> B
```

Lectura del diagrama: nunca se mejora código sin pruebas que lo protejan. Primero se asegura que funcione, luego se ordena, se mide y solo si los números lo justifican se cambia el algoritmo. Al final, los datos se guardan para que sobrevivan al cierre del programa.

### 2.2 Cohesión, acoplamiento y refactorización

La **cohesión** mide cuán relacionadas están las tareas que hace una función: una función cohesiva hace **una** cosa. El **acoplamiento** mide cuánto depende una parte del programa de otra: conviene que sea **bajo**, es decir, que las funciones se comuniquen por parámetros y retornos, no por variables compartidas. **Refactorizar** es reorganizar el código para mejorar estas dos cualidades sin cambiar lo que el programa hace.

**Tabla 2. Señales de que una función necesita refactorizarse**

| Señal | Problema | Qué hacer |
|---|---|---|
| Una función de más de 30 líneas | Hace demasiado | Dividirla en funciones con un nombre claro |
| Una función que lee, calcula y muestra | Baja cohesión | Separar leer, calcular y mostrar |
| Números sueltos como `0.10` o `200` | No se sabe qué significan | Usar constantes con nombre |
| Código copiado en varios lugares | Un cambio exige corregir todos | Extraer una función |
| Variables globales que cambian en varias funciones | Alto acoplamiento | Pasar datos por parámetros y devolver resultados |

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

### 2.3 Análisis de complejidad

La **complejidad** de un algoritmo describe cómo crece su trabajo cuando crece la cantidad de datos `n`. No se mide en segundos (depende de la computadora) sino en **operaciones**: comparaciones, intercambios, pasos.

**Tabla 3. Cómo crece el costo con el tamaño de los datos**

| Costo | Se lee | Ejemplo | Con 1000 datos |
|---|---|---|---|
| `log n` | Logarítmico | Búsqueda binaria | Unas 10 operaciones |
| `n` | Lineal | Búsqueda lineal, recorrer un arreglo | 1000 |
| `n log n` | Casi lineal | Ordenar con `Arrays.sort` | Unas 10 000 |
| `n²` | Cuadrático | Burbuja, comparar todos con todos | 1 000 000 |

Una mejora algorítmica **se justifica con números**: se cuentan las operaciones antes y después. Mejorar sin medir es adivinar.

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
            System.out.printf("%,12d %,14d %,14d%n", n, comparacionesLineal(datos, ausente), comparacionesBinaria(datos, ausente));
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

### 2.4 Persistencia básica con archivos

Los datos en arreglos **desaparecen** cuando el programa termina. La **persistencia** es guardar los datos en un lugar que sobreviva. La forma más simple es un **archivo de texto**; aquí se usa un archivo **CSV** (valores separados por comas), donde cada línea es un producto.

**Tabla 4. Formato del archivo de productos**

```text
codigo,nombre,precio,stock
P01,Teclado mecánico,180.5,25
P02,Mouse óptico,45.0,60
```

| Línea | Contenido |
|---|---|
| 1 | Encabezado con los nombres de las columnas |
| 2 en adelante | Un producto por línea, campos separados por coma |

La estrategia de este curso es el **reemplazo completo**: al guardar, el archivo se **reescribe entero** con el estado actual de los arreglos; al iniciar, se **carga** entero. No se editan líneas sueltas del archivo: el CRUD ocurre en memoria y el archivo es solo una copia de seguridad del estado. Para guardar sin riesgo, se escribe en un archivo temporal y luego se reemplaza el original.

**`Persistencia.java`**

```java
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.List;

public class Persistencia {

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

**Actividad:** refactorización de tu código, análisis de su eficiencia y carga y guardado de los datos del `market` en un archivo (Producto de la sesión en 1.4).

**Propósito de la actividad:** dejar el código del portafolio ordenado, justificar con números una mejora y lograr que los datos sobrevivan entre ejecuciones.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: una necesidad, poco código y una prueba. Cada paso indica su modo: **en vivo** (el docente escribe y tú escribes a la par) o **replica** (lo escribes tú, con la guía). Compila los archivos de cada paso juntos: `javac -d out *.java`.

**Actividades para realizar:**

- **3.1** Refactorizar sin cambiar el resultado.
- **3.2** Medir la eficiencia de dos búsquedas.
- **3.3** Justificar una mejora algorítmica.
- **3.4** Guardar y cargar el estado.
- **3.5** Probar la persistencia.
- **3.6** Integrar el archivo al menú.
- **3.7** Documentar y subir el avance.

### 3.1 Refactorizar sin cambiar el resultado

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** ordenar un programa que funciona. Ejecuta `AntesRefactor.java` y `DespuesRefactor.java` (2.2): deben imprimir exactamente lo mismo. Elige una función de tu portafolio que supere las 30 líneas o que mezcle tareas y refactorízala. Antes de tocarla, asegúrate de tener pruebas en verde; después, vuélvelas a ejecutar.

**Producto del paso:** la función antes y después, y las pruebas en verde en ambos momentos.

### 3.2 Medir la eficiencia de dos búsquedas

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** comprobar con números que la búsqueda binaria es mejor con muchos datos. Ejecuta `Complejidad.java` (2.3).

**Producto del paso:** la tabla de comparaciones y una frase que diga cuántas veces menos trabaja la binaria con `1 000 000` de datos.

**Error frecuente:** concluir que la binaria "siempre es mejor". Exige datos ordenados; si los datos cambian a menudo, mantenerlos ordenados también cuesta.

### 3.3 Justificar una mejora algorítmica

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** detectar si un arreglo tiene códigos repetidos. La forma ingenua compara todos con todos (`n²`). La alternativa ordena una copia y compara solo los vecinos.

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

Salida esperada:

```text
Datos sin duplicados: 2000
Comparando todos con todos: 1999000 comparaciones
Ordenando y comparando vecinos: 1999 comparaciones
```

Con `2000` datos, la segunda forma hace unas mil veces menos comparaciones (aunque ordenar también cuesta). La conclusión se apoya en el conteo, no en una intuición.

**Producto del paso:** la salida y tu decisión escrita: ¿con cuántos productos tu proyecto notaría la diferencia? ¿Vale la pena complicar el código?

### 3.4 Guardar y cargar el estado

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** que los productos registrados sigan existiendo al volver a abrir el programa. `guardar` reescribe el archivo completo; `cargar` lee el archivo y llena los arreglos, ignorando las líneas dañadas. Revisa `Persistencia.java` (2.4) y explica con tus palabras para qué sirve el archivo temporal.

**Producto del paso:** tu explicación del archivo temporal.

**Error frecuente:** `NoSuchFileException` al cargar la primera vez. Es lo que `cargar` evita: si el archivo no existe, devuelve `0` y el programa empieza vacío.

### 3.5 Probar la persistencia

**Modo: replica.** Lo escribes tú, con la guía; el docente acompaña.

**Necesidad:** estar seguro de que guardar y cargar no pierden ni corrompen datos.

**Tabla 5. Casos de prueba de la persistencia**

| Caso | Resultado esperado |
|---|---|
| Guardar y volver a cargar | Los mismos productos |
| Nombre con tilde | Se conserva |
| Nombre con coma | La coma se reemplaza por un espacio |
| El archivo no existe | Carga `0` y no falla |
| Líneas con datos dañados | Se ignoran; se cargan las válidas |
| Guardar menos productos que antes | El archivo queda solo con los actuales |
| Después de guardar | No queda archivo temporal |

**`PersistenciaTest.java`**

```java
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class PersistenciaTest {
    public static void main(String[] args) throws IOException {
        Path carpeta = Files.createTempDirectory("market-test");
        String ruta = carpeta.resolve("data").resolve("productos.csv").toString();

        String[] codigos = {"P01", "P02", null, null};
        String[] nombres = {"Teclado mecánico", "Mouse, óptico", null, null};
        double[] precios = {180.50, 45.00, 0, 0};
        int[] stocks = {25, 60, 0, 0};

        // guardar y volver a cargar en arreglos nuevos
        Persistencia.guardar(ruta, codigos, nombres, precios, stocks, 2);
        String[] c = new String[4];
        String[] n = new String[4];
        double[] p = new double[4];
        int[] s = new int[4];
        int cantidad = Persistencia.cargar(ruta, c, n, p, s);
        Pruebas.verificar("se cargaron 2 productos", 2, cantidad);
        Pruebas.verificar("código del primero", "P01", c[0]);
        Pruebas.verificar("nombre con tilde", "Teclado mecánico", n[0]);
        Pruebas.verificarDecimal("precio del primero", 180.50, p[0]);
        Pruebas.verificar("stock del segundo", 60, s[1]);
        Pruebas.verificar("la coma del nombre se reemplaza", "Mouse  óptico", n[1]);

        // archivo inexistente
        Pruebas.verificar("sin archivo, carga 0", 0, Persistencia.cargar(carpeta.resolve("nada.csv").toString(), c, n, p, s));

        // líneas dañadas
        Files.write(Path.of(ruta), List.of("codigo,nombre,precio,stock", "P01,Arroz,4.50,20", "linea rota",
                "P02,Leche,abc,5", "P03,Azúcar,3.20,30"), StandardCharsets.UTF_8);
        cantidad = Persistencia.cargar(ruta, c, n, p, s);
        Pruebas.verificar("ignora las líneas dañadas", 2, cantidad);
        Pruebas.verificar("la segunda válida es P03", "P03", c[1]);

        // reemplazo completo: lo que no está en los arreglos desaparece del archivo
        Persistencia.guardar(ruta, codigos, nombres, precios, stocks, 1);
        Pruebas.verificar("el archivo se reemplazó por completo", 1, Persistencia.cargar(ruta, c, n, p, s));
        Pruebas.verificar("no queda archivo temporal", false, Files.exists(Path.of(ruta + ".tmp")));

        Pruebas.resumen();
    }
}
```

```powershell
javac -d out Pruebas.java Persistencia.java PersistenciaTest.java
java -cp out PersistenciaTest
```

Salida esperada:

```text
OK    se cargaron 2 productos
OK    código del primero
OK    nombre con tilde
   ...
11 de 11 pruebas correctas
```

**Producto del paso:** las 11 pruebas correctas.

### 3.6 Integrar el archivo al menú

**Modo: replica.** Lo escribes tú, con la guía; el docente acompaña.

**Necesidad:** que el programa cargue los datos al iniciar y los guarde al salir. El menú del `market` llama a `cargar` antes del ciclo y a `guardar` después de él.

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
        int cantidad = Persistencia.cargar(RUTA, codigos, nombres, precios, stocks);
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
        Persistencia.guardar(RUTA, codigos, nombres, precios, stocks, cantidad);
        System.out.println("Estado guardado: " + cantidad + " productos.");
    }
}
```

Se ejecuta **dos veces** para comprobar la persistencia:

```powershell
javac -d out Inventario.java Persistencia.java MarketConArchivo.java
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

En la segunda corrida el programa empieza con los dos productos de la primera, y rechaza `P01` porque ya existe.

**Producto del paso:** las dos ejecuciones y el archivo `data/productos.csv` abierto en un editor de texto.

**Error frecuente:** guardar solo al salir con la opción 3: si el programa se cierra de otra forma, se pierden los cambios. En tu proyecto puedes guardar también después de cada operación.

**Reto para quien termina antes** (elige uno; no está resuelto en la guía):

1. Agrega al menú una opción "Reemplazar todos los datos desde un archivo" que pida la ruta.
2. Cuenta las comparaciones de burbuja y de selección con 1000 datos y compáralas.
3. Mide con `System.nanoTime()` cuánto tarda cargar 10 000 productos.

### 3.7 Documentar y subir el avance

Guarda los archivos en `portafolio/u2/nivel3-avanzado/`. No subas tu archivo `data/productos.csv` con datos reales: agrega `data/*.csv` al `.gitignore`, salvo un archivo de ejemplo.

```powershell
git add .
git commit -m "S10: refactorizacion, complejidad y persistencia en archivo"
git tag s10
git push origin main --tags
```

**Producto del paso:** portafolio actualizado con la etiqueta `s10`.

**Evidencia de aprendizaje:** una función refactorizada con sus pruebas, el conteo de operaciones de dos algoritmos, las 11 pruebas de persistencia en verde y las dos ejecuciones del menú con archivo.

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

Prepara el **nivel avanzado de tu portafolio de la Unidad II**, que puede ser la base de tu Proyecto Integrador Final: una aplicación de consola con menú repetitivo, funciones con parámetros y retornos, y carga y guardado completo de los datos en un archivo. Entrega:

- El código de la aplicación **refactorizado**: funciones cohesivas, constantes con nombre y sin variables globales innecesarias.
- Las pruebas de la persistencia y de las funciones principales, en verde.
- El **análisis de una mejora algorítmica** con el conteo de operaciones antes y después.
- El archivo de datos de ejemplo.

**Tabla 6. Mejoras algorítmicas para analizar**

| N.º | Mejora que puedes analizar |
|---|---|
| 1 | Búsqueda lineal frente a búsqueda binaria en tu catálogo |
| 2 | Detección de duplicados comparando todos con todos frente a ordenar primero |
| 3 | Burbuja frente a selección frente a `Arrays.sort` con tus datos |
| 4 | Factorial o Fibonacci iterativo frente a recursivo |

Recuerda la regla de la Unidad II: el archivo se **reemplaza por completo** y **no** se hace CRUD directamente sobre él.

### 4.2 Propósito

Demostrar que puedes ordenar, medir y persistir una aplicación sin acompañamiento, y dejar listo el nivel avanzado de tu portafolio.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de ciclo del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S10_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas o salidas de consola con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Qué parte de tu código fue más difícil de refactorizar y qué te dio la seguridad de hacerlo?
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
- El código del nivel avanzado está refactorizado: funciones cohesivas, constantes y sin estado global innecesario.
- Hay pruebas de la persistencia en verde, incluidos los casos de archivo inexistente y líneas dañadas.
- Se muestra el conteo de operaciones antes y después de una mejora.
- El menú carga al iniciar y guarda el estado completo al salir.
- El archivo se reemplaza por completo; no se edita línea por línea.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Qué cambió en tu código al refactorizar y qué no debía cambiar?
2. ¿Cómo justificas con números la mejora que elegiste?
3. ¿Por qué se reemplaza el archivo completo y no se edita una línea?
4. ¿Qué pasa si el archivo tiene una línea dañada?
5. Cierra el programa, vuelve a abrirlo y muestra que los datos siguen ahí.

### 4.6 Rúbrica de evaluación

**Tabla 7. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Refactorización* | 25 | Funciones cohesivas y constantes con nombre, con las pruebas en verde antes y después. | Refactorización correcta con alguna función mejorable. | Cambios que alteran el resultado o mezclan tareas. | No refactoriza. | |
| 2. Análisis y mejora algorítmica* | 25 | Cuenta operaciones antes y después y justifica la decisión con números. | Conteo correcto con una justificación parcial. | Afirma una mejora sin medirla. | No analiza algoritmos. | |
| 3. Carga y guardado de archivo* | 25 | Carga al iniciar y guarda el estado completo, con archivo inexistente y líneas dañadas manejados. | Carga y guarda correctamente, con un caso sin manejar. | Guarda o carga, pero no ambos. | No hay persistencia. | |
| 4. Pruebas de la persistencia* | 25 | Pruebas con casos normales, de borde e inválidos, todas en verde. | Pruebas correctas con casos parciales. | Solo pruebas del caso normal. | No hay pruebas. | |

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

**Resumen breve:** tu aplicación quedó más ordenada, justificaste una mejora con números y ahora conserva sus datos entre ejecuciones.

**Dinámica participativa:** en una ronda, cada estudiante dice qué función refactorizó y qué pruebas le dieron seguridad.

**Metacognición:** ¿cómo decides cuándo dejar de mejorar un código?

**Proyección:** en S11 presentarás y sustentarás tu portafolio de la Unidad II.

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/
- Fowler, M. (2018). *Refactoring: Improving the design of existing code* (2.ª ed.). Addison-Wesley.
- Oracle. (s. f.). *Package java.nio.file*. https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/package-summary.html

