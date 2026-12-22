# S9 - Operaciones con arreglos

Semana 9: 02/05/2027 - 08/05/2027 · HAA: 2.5 h

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Un sistema que solo registra datos no sirve: hay que poder consultarlos, corregirlos y borrarlos, sin duplicar y sin romper nada cuando el arreglo está vacío o lleno. Hoy construyes las operaciones de gestión de tu inventario y verificas manualmente que funcionan en los casos difíciles.

### 1.2 Índice

1. Texto con `String`.
2. Consulta y búsqueda en arreglos.
3. Actualización y eliminación.
4. Control de duplicados y casos límite.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Integrar** operaciones de gestión sobre arreglos (consulta, actualización, eliminación y control de duplicados) y **validarlas** con diferentes conjuntos de datos y casos límite.

### 1.4 Producto de sesión

Clase `Inventario` con las funciones `buscarPorCodigo`, `registrar`, `actualizarPrecio`, `eliminar` y `buscarPorNombre`, con 18 verificaciones manuales en consola, y el programa `TextoProducto`.

### 1.5 Metodología

Se articulan las estrategias del apartado VI del sílabo: **Aprendizaje Basado en Problemas (ABP)**, **Estudios de caso**, **Proyectos**, **Desarrollo incremental y verificación manual**, **Desarrollo guiado por especificaciones** y **Aprendizaje servicio**, con el portafolio orientado a un beneficiario real y una reflexión sobre el impacto y la responsabilidad social.

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Revisar el portafolio de S8 y repasar la búsqueda y el ordenamiento sobre arreglos. | Guías de las sesiones 7 y 8 y esta guía. |
| Clase presencial | Bajo **Aprendizaje Basado en Problemas (ABP)** y **Desarrollo incremental y verificación manual**, el docente escribe en vivo las funciones de gestión; cada estudiante las replica y las adapta a los datos de su proyecto. Se aplica **Desarrollo guiado por especificaciones** al definir entradas, salidas y casos límite antes de codificar. | Pasos 3.1 a 3.7 de esta guía. |
| Evaluación formativa | Revisión de la verificación manual de cada operación y de sus casos límite. La evidencia se completa fuera del aula. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: el producto que apareció dos veces

Una tienda registró dos veces el mismo producto: una vez como `P01` y otra como `p01`. Cada uno tenía su propio stock y el sistema vendía de los dos. Al contar el almacén, las cifras no coincidían. Al eliminar un producto, además, el programa dejaba un hueco y la lista mostraba un nombre vacío.

**Activación de conocimientos previos**

¿Por qué `P01` y `p01` son el mismo producto para una persona y distintos para un programa?

**Comprensión**

¿Qué debe revisar el programa antes de registrar un producto para no repetirlo?

### 1.7 Ubicación en el curso

- Unidad: U2 - Estructuras repetitivas y operaciones algorítmicas.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Portafolio de Soluciones Modulares y Procesamiento Iterativo de Datos.
- Avance del producto en esta sesión: inventario completo con verificación de casos límite.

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
    class N9 today;
```

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 2. Eliminar desplazando los elementos**

```mermaid
flowchart TB
    A["Antes: P01 · P02 · P03 · vacío"] --> B["Se elimina P01 (posición 0)"]
    B --> C["P02 pasa a la posición 0"]
    C --> D["P03 pasa a la posición 1"]
    D --> E["Después: P02 · P03 · vacío · vacío"]
```

Lectura del diagrama: un arreglo no puede "encoger"; para eliminar un elemento se **desplazan hacia la izquierda** los que le siguen y se reduce el contador de elementos válidos. Las posiciones que quedan al final dejan de usarse.

### 2.2 Texto con `String`

Un `String` es un **objeto** que guarda una secuencia de caracteres. Es **inmutable**: sus métodos no modifican el texto original, devuelven uno nuevo. Para trabajar con nombres y códigos de productos necesitas unos pocos métodos.

**Tabla 2. Métodos de `String` más usados**

| Método | Para qué sirve | Ejemplo |
|---|---|---|
| `length()` | Cantidad de caracteres | `"arroz".length()` da `5` |
| `charAt(i)` | Carácter en la posición `i` | `"arroz".charAt(0)` da `'a'` |
| `substring(a, b)` | Parte del texto, de `a` hasta antes de `b` | `"arroz".substring(0, 3)` da `"arr"` |
| `trim()` | Quita espacios al inicio y al final | `"  hola ".trim()` da `"hola"` |
| `toUpperCase()` / `toLowerCase()` | Cambia a mayúsculas o minúsculas | `"Ab".toLowerCase()` da `"ab"` |
| `equals(otro)` | Compara el contenido, distinguiendo mayúsculas | `"A".equals("a")` da `false` |
| `equalsIgnoreCase(otro)` | Compara sin distinguir mayúsculas | `"A".equalsIgnoreCase("a")` da `true` |
| `contains(parte)` | Indica si contiene una parte | `"arroz".contains("rro")` da `true` |
| `replace(a, b)` | Reemplaza texto | `"a-b".replace("-", " ")` da `"a b"` |
| `isBlank()` | Indica si está vacío o solo tiene espacios | `"  ".isBlank()` da `true` |

**`TextoProducto.java`**

```java
public class TextoProducto {

    // Deja el nombre en un formato único: sin espacios sobrantes y con la primera letra en mayúscula.
    public static String normalizar(String texto) {
        String limpio = texto.trim();
        if (limpio.isEmpty()) {
            return limpio;
        }
        return limpio.substring(0, 1).toUpperCase() + limpio.substring(1).toLowerCase();
    }

    public static void main(String[] args) {
        String nombre = "  arroz Extra 5 KG ";
        String limpio = nombre.trim();

        System.out.println("original    : [" + nombre + "]");
        System.out.println("trim        : [" + limpio + "]");
        System.out.println("mayúsculas  : " + limpio.toUpperCase());
        System.out.println("longitud    : " + limpio.length());
        System.out.println("primer char : " + limpio.charAt(0));
        System.out.println("subcadena   : " + limpio.substring(0, 5));
        System.out.println("contiene    : " + nombre.toLowerCase().contains("extra"));
        System.out.println("reemplazar  : " + limpio.replace("5 KG", "1 kg"));
        System.out.println("equalsIgnore: " + "ARROZ".equalsIgnoreCase("arroz"));
        System.out.println("equals      : " + "ARROZ".equals("arroz"));
        System.out.println("vacío       : " + "   ".isBlank());
        System.out.println("normalizado : " + normalizar("  aRROZ extra  "));
    }
}
```

Salida esperada:

```text
original    : [  arroz Extra 5 KG ]
trim        : [arroz Extra 5 KG]
mayúsculas  : ARROZ EXTRA 5 KG
longitud    : 16
primer char : a
subcadena   : arroz
contiene    : true
reemplazar  : arroz Extra 1 kg
equalsIgnore: true
equals      : false
vacío       : true
normalizado : Arroz extra
```

**Regla de oro:** compara el contenido de dos textos con `equals` o `equalsIgnoreCase`, **nunca con `==`**. El operador `==` compara si son el mismo objeto, no si dicen lo mismo. Comprueba también que un texto no sea `null` antes de llamar a sus métodos, o Java lanzará `NullPointerException`.

### 2.3 Operaciones sobre un arreglo

Gestionar los datos significa poder **registrar**, **consultar**, **actualizar** y **eliminar** elementos. Con arreglos paralelos y un contador de elementos válidos, cada operación tiene una forma.

**Tabla 3. Operaciones sobre un arreglo**

| Operación | Cómo se hace | Devuelve |
|---|---|---|
| Registrar | Agregar en la posición `cantidad` y aumentarla | La nueva cantidad |
| Consultar | Recorrer hasta encontrar el dato | La posición, o `-1` |
| Actualizar | Buscar la posición y cambiar el valor | `true` o `false` |
| Eliminar | Buscar, desplazar a la izquierda y reducir la cantidad | La nueva cantidad |

Estas funciones **no usan variables globales**: reciben los arreglos y la cantidad como parámetros y devuelven lo que cambió. Por eso se pueden verificar por separado.

### 2.4 Control de duplicados y casos límite

Un **duplicado** es un dato que debería ser único y aparece dos veces, como un código de producto repetido. El control se hace **antes** de registrar: se busca el código y, si ya existe, se rechaza. Los **casos límite** de una operación sobre arreglos son siempre los mismos: arreglo vacío, arreglo lleno, primera posición, última posición y dato inexistente.

**Tabla 4. Qué devuelve cada función de `Inventario`**

| Función | Éxito | Falla |
|---|---|---|
| `buscarPorCodigo` | La posición | `-1` |
| `registrar` | La nueva cantidad | `-1` si el código existe, `-2` si no hay espacio |
| `actualizarPrecio` | `true` | `false` si el código no existe o el precio es negativo |
| `eliminar` | La nueva cantidad | `-1` si el código no existe |
| `buscarPorNombre` | Cuántos encontró | `0` |

**`Inventario.java`**

```java
public class Inventario {

    // Devuelve la posición del producto con ese código, o -1 si no existe.
    public static int buscarPorCodigo(String[] codigos, int cantidad, String codigo) {
        for (int i = 0; i < cantidad; i++) {
            if (codigos[i].equalsIgnoreCase(codigo.trim())) {
                return i;
            }
        }
        return -1;
    }

    // Devuelve la nueva cantidad de productos, -1 si el código ya existe o -2 si no hay espacio.
    public static int registrar(String[] codigos, String[] nombres, double[] precios, int[] stocks,
                                int cantidad, String codigo, String nombre, double precio, int stock) {
        if (buscarPorCodigo(codigos, cantidad, codigo) != -1) {
            return -1;
        }
        if (cantidad == codigos.length) {
            return -2;
        }
        codigos[cantidad] = codigo.trim().toUpperCase();
        nombres[cantidad] = nombre.trim();
        precios[cantidad] = precio;
        stocks[cantidad] = stock;
        return cantidad + 1;
    }

    public static boolean actualizarPrecio(String[] codigos, double[] precios, int cantidad, String codigo, double nuevoPrecio) {
        int posicion = buscarPorCodigo(codigos, cantidad, codigo);
        if (posicion == -1 || nuevoPrecio < 0) {
            return false;
        }
        precios[posicion] = nuevoPrecio;
        return true;
    }

    // Elimina desplazando a la izquierda los elementos que siguen. Devuelve la nueva cantidad o -1 si no existe.
    public static int eliminar(String[] codigos, String[] nombres, double[] precios, int[] stocks, int cantidad, String codigo) {
        int posicion = buscarPorCodigo(codigos, cantidad, codigo);
        if (posicion == -1) {
            return -1;
        }
        for (int i = posicion; i < cantidad - 1; i++) {
            codigos[i] = codigos[i + 1];
            nombres[i] = nombres[i + 1];
            precios[i] = precios[i + 1];
            stocks[i] = stocks[i + 1];
        }
        codigos[cantidad - 1] = null;
        nombres[cantidad - 1] = null;
        precios[cantidad - 1] = 0;
        stocks[cantidad - 1] = 0;
        return cantidad - 1;
    }

    // Busca por parte del nombre, sin distinguir mayúsculas. Llena 'resultados' con las posiciones y devuelve cuántas halló.
    public static int buscarPorNombre(String[] nombres, int cantidad, String texto, int[] resultados) {
        String buscado = texto.trim().toLowerCase();
        int encontrados = 0;
        for (int i = 0; i < cantidad; i++) {
            if (nombres[i].toLowerCase().contains(buscado)) {
                resultados[encontrados] = i;
                encontrados++;
            }
        }
        return encontrados;
    }
}
```


## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** construcción del inventario del `market`: consulta, actualización, eliminación y control de duplicados, con verificación manual en consola (Producto de la sesión en 1.4).

**Propósito de la actividad:** integrar las operaciones de gestión sobre arreglos y comprobarlas con conjuntos de datos y casos límite.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: una necesidad, poco código y una verificación manual en consola. Compila los archivos de cada paso juntos: `javac -d out *.java`.

**Actividades para realizar:**

- **3.1** Manipular texto con `String`.
- **3.2** Verificar las operaciones del inventario.
- **3.3** Registrar sin duplicar.
- **3.4** Consultar por código y por nombre.
- **3.5** Actualizar y eliminar.
- **3.6** Verificar los casos límite.
- **3.7** Documentar y subir el avance.

### 3.1 Manipular texto con `String`

**Necesidad:** que `Arroz`, `arroz ` y `ARROZ` se reconozcan como el mismo nombre. Ejecuta `TextoProducto.java` (2.2) y predice cada línea antes de ver la salida. Escribe dos funciones nuevas: `esVacio(String)` y `contarVocales(String)`.

**Producto del paso:** las funciones nuevas con tres casos de verificación cada una.

**Error frecuente:** `texto == "arroz"` da `false` aunque ambos digan lo mismo. Usa `equals` o `equalsIgnoreCase`.

### 3.2 Verificar las operaciones del inventario

**Necesidad:** fijar el comportamiento esperado antes de programarlo. La verificación manual cubre las cuatro operaciones y los casos límite de 2.4, con un auxiliar sencillo en el mismo archivo.

**`InventarioTest.java`**

```java
import java.util.Objects;

public class InventarioTest {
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

    public static void main(String[] args) {
        String[] codigos = new String[3];
        String[] nombres = new String[3];
        double[] precios = new double[3];
        int[] stocks = new int[3];
        int cantidad = 0;

        // registrar
        cantidad = Inventario.registrar(codigos, nombres, precios, stocks, cantidad, "p01", "Teclado mecánico", 180.50, 25);
        verificar("registrar el primero", 1, cantidad);
        verificar("el código se guarda en mayúsculas", "P01", codigos[0]);
        cantidad = Inventario.registrar(codigos, nombres, precios, stocks, cantidad, "P02", "Mouse óptico", 45.00, 60);
        cantidad = Inventario.registrar(codigos, nombres, precios, stocks, cantidad, "P03", "Cuaderno A4", 8.90, 120);
        verificar("tres productos registrados", 3, cantidad);
        verificar("código duplicado se rechaza", -1,
                Inventario.registrar(codigos, nombres, precios, stocks, cantidad, "p01", "Otro", 1, 1));
        verificar("sin espacio se rechaza", -2,
                Inventario.registrar(codigos, nombres, precios, stocks, cantidad, "P04", "Otro", 1, 1));

        // consultar
        verificar("buscar p02 sin importar mayúsculas", 1, Inventario.buscarPorCodigo(codigos, cantidad, "p02"));
        verificar("buscar un código que no existe", -1, Inventario.buscarPorCodigo(codigos, cantidad, "P99"));
        int[] halladas = new int[3];
        verificar("buscar por parte del nombre", 1, Inventario.buscarPorNombre(nombres, cantidad, "ECLA", halladas));
        verificar("posición hallada por nombre", 0, halladas[0]);
        verificar("nombre que no existe", 0, Inventario.buscarPorNombre(nombres, cantidad, "zapato", halladas));

        // actualizar
        verificar("actualizar precio existente", true, Inventario.actualizarPrecio(codigos, precios, cantidad, "P02", 50));
        verificarDecimal("el precio cambió", 50, precios[1]);
        verificar("actualizar un código que no existe", false, Inventario.actualizarPrecio(codigos, precios, cantidad, "P99", 10));
        verificar("precio negativo se rechaza", false, Inventario.actualizarPrecio(codigos, precios, cantidad, "P02", -1));

        // eliminar
        cantidad = Inventario.eliminar(codigos, nombres, precios, stocks, cantidad, "P02");
        verificar("eliminar el del medio", 2, cantidad);
        verificar("el siguiente ocupa su lugar", "P03", codigos[1]);
        verificar("la última posición queda vacía", null == codigos[2], true);
        verificar("eliminar un código que no existe", -1, Inventario.eliminar(codigos, nombres, precios, stocks, cantidad, "P99"));

        resumen();
    }
}
```

```powershell
javac -d out Inventario.java InventarioTest.java
java -cp out InventarioTest
```

Salida esperada:

```text
OK    registrar el primero
OK    el código se guarda en mayúsculas
OK    tres productos registrados
   ...
18 de 18 verificaciones correctas
```

**Producto del paso:** las 18 verificaciones correctas.

### 3.3 Registrar sin duplicar

**Necesidad:** que el mismo código no entre dos veces ni se desborde el arreglo. La función `registrar` busca primero y recién después guarda; devuelve valores distintos para cada falla, de modo que el menú pueda mostrar el mensaje correcto.

**Producto del paso:** las verificaciones de `registrar` correctas.

**Error frecuente:** registrar sin verificar la capacidad: `ArrayIndexOutOfBoundsException`. La función compara `cantidad` con `codigos.length` antes de guardar. El duplicado se revisa **primero**: si el código ya existe, ese es el aviso más útil aunque además no quede espacio.

### 3.4 Consultar por código y por nombre

**Necesidad:** hallar un producto aunque el cajero escriba parte del nombre o cambie las mayúsculas. La consulta por código compara con `equalsIgnoreCase`; la consulta por nombre usa `contains` sobre el texto en minúsculas y puede devolver **varios** resultados, por eso llena un arreglo de posiciones y devuelve cuántas halló.

**Producto del paso:** las consultas de `P02`, `ECLA` y `zapato` ejecutadas con sus resultados.

### 3.5 Actualizar y eliminar

**Necesidad:** cambiar el precio de un producto y quitar uno que ya no se vende. Para comprobar visualmente el desplazamiento, ejecuta la demostración:

**`InventarioDemo.java`**

```java
public class InventarioDemo {

    static void mostrar(String titulo, String[] codigos, String[] nombres, double[] precios, int[] stocks, int cantidad) {
        System.out.println(titulo + " (" + cantidad + " productos)");
        for (int i = 0; i < cantidad; i++) {
            System.out.printf("  %-4s %-18s %8.2f %5d%n", codigos[i], nombres[i], precios[i], stocks[i]);
        }
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.US);
        String[] codigos = new String[10];
        String[] nombres = new String[10];
        double[] precios = new double[10];
        int[] stocks = new int[10];
        int cantidad = 0;

        cantidad = Inventario.registrar(codigos, nombres, precios, stocks, cantidad, "P01", "Teclado mecánico", 180.50, 25);
        cantidad = Inventario.registrar(codigos, nombres, precios, stocks, cantidad, "P02", "Mouse óptico", 45.00, 60);
        cantidad = Inventario.registrar(codigos, nombres, precios, stocks, cantidad, "P03", "Cuaderno A4", 8.90, 120);
        mostrar("Después de registrar", codigos, nombres, precios, stocks, cantidad);

        Inventario.actualizarPrecio(codigos, precios, cantidad, "P02", 49.90);
        mostrar("Después de actualizar P02", codigos, nombres, precios, stocks, cantidad);

        cantidad = Inventario.eliminar(codigos, nombres, precios, stocks, cantidad, "P01");
        mostrar("Después de eliminar P01", codigos, nombres, precios, stocks, cantidad);
    }
}
```

Salida esperada:

```text
Después de registrar (3 productos)
  P01  Teclado mecánico     180.50    25
  P02  Mouse óptico          45.00    60
  P03  Cuaderno A4            8.90   120
Después de actualizar P02 (3 productos)
  P01  Teclado mecánico     180.50    25
  P02  Mouse óptico          49.90    60
  P03  Cuaderno A4            8.90   120
Después de eliminar P01 (2 productos)
  P02  Mouse óptico          49.90    60
  P03  Cuaderno A4            8.90   120
```

**Producto del paso:** la demostración ejecutada y una explicación del desplazamiento al eliminar `P01`.

**Error frecuente:** eliminar y no reducir la cantidad. El producto "eliminado" seguiría apareciendo en el listado porque el programa recorre hasta `cantidad`.

### 3.6 Verificar los casos límite

**Tabla 5. Casos de prueba por operación**

| Operación | Caso límite | Resultado esperado |
|---|---|---|
| Registrar | Arreglo lleno | `-2` y no se guarda |
| Registrar | Código repetido con otras mayúsculas | `-1` |
| Consultar | Arreglo vacío | `-1` |
| Eliminar | Primer elemento | Los demás se desplazan |
| Eliminar | Último elemento | Solo baja la cantidad |
| Eliminar | Código inexistente | `-1` y nada cambia |

Agrega a `InventarioTest.java` los casos de esta tabla que todavía no estén (arreglo vacío y eliminar el primero y el último) y comprueba que pasan.

**Producto del paso:** verificaciones de al menos tres casos límite nuevos, correctas.

**Reto para quien termina antes** (elige uno; no está resuelto en la guía):

1. Agrega `ajustarStock(codigo, variacion)` que no permita un stock negativo.
2. Agrega `productoMasCaro(...)` y `productosBajoStock(...)`.
3. Ordena el inventario por precio sin perder la relación entre los cuatro arreglos.

### 3.7 Documentar y subir el avance

Guarda los archivos en `portafolio/u2/nivel2-intermedio/`, con un `README.md` que explique cómo compilar y verificar cada operación.

```powershell
git add .
git commit -m "S9: inventario con consulta, actualizacion, eliminacion y duplicados"
git tag s09
git push origin main --tags
```

**Producto del paso:** portafolio actualizado con la etiqueta `s09`.

**Evidencia de aprendizaje:** funciones del inventario con su verificación en consola, incluida la tabla de casos límite, y la demostración del desplazamiento al eliminar.

## 4. Crea: actividad autónoma

Tiempo: 2 h 30 min fuera del aula (HAA 2.5 h).

### 4.1 Actividad

Validar las operaciones con diferentes conjuntos de datos y casos límite.

Toma el **inventario de tu proyecto** con sus cuatro operaciones (registrar, consultar, actualizar y eliminar) y su control de duplicados, usando funciones que reciban los arreglos como parámetros. Verifica cada operación con **diferentes conjuntos de datos** y al menos **tres casos límite** por operación, y entrega el código junto con la salida de consola de cada verificación.

Además, resuelve **dos ejercicios** del banco siguiente.

**Tabla 6. Banco de ejercicios con texto y arreglos**

| N.º | Ejercicio | Idea clave |
|---|---|---|
| 1 | Contar las vocales de una palabra | Recorrer un `String` |
| 2 | Verificar si una palabra es un palíndromo | Comparar extremos |
| 3 | Eliminar los espacios de una frase | `replace` |
| 4 | Mostrar el primer y el último carácter de un nombre | `charAt` |
| 5 | Quitar duplicados de un arreglo de enteros | Búsqueda dentro de un ciclo |
| 6 | Insertar un elemento en una posición dada, desplazando a la derecha | Inverso de eliminar |
| 7 | Rotar un arreglo una posición a la izquierda | Desplazamiento |

Tu inventario debe trabajar con **al menos tres datos por registro** del dominio de tu proyecto (por ejemplo, código, nombre, precio, stock, categoría).

### 4.2 Propósito

Demostrar que puedes gestionar los datos de tu proyecto con funciones verificadas, incluidos los casos difíciles.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de ciclo del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S09_ApellidoNombre.pdf
```

Cada captura o salida de consola del informe debe mostrar los casos de entrada y los resultados obtenidos, sin recortar la ejecución.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas o salidas de consola con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Qué caso límite habías olvidado y con qué conjunto de datos lo descubriste?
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
- El inventario del proyecto tiene las cuatro operaciones como funciones con parámetros y retornos.
- El registro rechaza duplicados y controla la capacidad.
- Cada operación se verifica con diferentes conjuntos de datos y al menos tres casos límite.
- Se usan métodos de `String` para comparar sin distinguir mayúsculas.
- Dos ejercicios del banco están resueltos.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Cómo evitas que un código se registre dos veces?
2. ¿Qué hace tu función `eliminar` con los elementos que siguen?
3. ¿Por qué comparas con `equalsIgnoreCase` y no con `==`?
4. ¿Qué devuelve `registrar` en cada falla y para qué sirve?
5. Elimina en vivo el primer elemento de tu inventario y explica qué ocurre.

### 4.6 Rúbrica de evaluación

**Tabla 7. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Operaciones de gestión sobre arreglos* | 25 | Registro, consulta, actualización y eliminación funcionan y devuelven valores claros. | Las cuatro operaciones funcionan con un caso sin cubrir. | Alguna operación falla en un caso. | No implementa las operaciones. | |
| 2. Control de duplicados y capacidad* | 25 | Rechaza duplicados y controla el espacio con códigos de retorno distintos. | Controla uno de los dos de forma completa. | El control falla en algún caso. | No controla duplicados. | |
| 3. Verificación con casos límite* | 25 | Verifica con varios conjuntos de datos: vacío, lleno, primero, último e inexistente. | Verificación correcta con casos límite parciales. | Solo verifica casos normales. | No verifica casos límite. | |
| 4. Uso de `String` y organización* | 25 | Compara texto correctamente y organiza el código en funciones sin estado global. | Uso correcto con detalles menores. | Compara con `==` o usa estado global. | No usa funciones. | |

\* Agregado manual (el criterio no es cita literal del sílabo).

Nota final = suma de (`Peso` / 100 × `Puntos del nivel obtenido`) = ____ / 20.

Para usar la rúbrica con IA, solicita:

```text
Evalúa el PDF usando la rúbrica de la sesión (A=20, B=15, C=10, D=5).
Justifica cada nivel y comprueba la coherencia entre entradas, operaciones y resultados.
Calcula la nota: suma de (Peso/100 × Puntos). Indica 2 fortalezas y 2 recomendaciones.
```

## 5. Cierre

Tiempo: 5 min.

**Resumen breve:** tu inventario ya registra, consulta, actualiza y elimina, sin duplicar y con verificación manual de los casos límite.

**Dinámica participativa:** en una ronda, cada estudiante dice un caso límite que su inventario debe resolver.

**Metacognición:** ¿qué conjunto de datos te ayudó a descubrir un error que no habías previsto?

**Proyección:** en S10 organizarás tus soluciones en funciones y procedimientos cohesivos, medirás la complejidad y guardarás el estado completo en un archivo.

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- De la Cueva Hernández, V. M., González Guerra, L. H., & Salinas Gurrión, E. G. (2024). *Estructuras de datos y algoritmos fundamentales*. Editorial Digital del Tecnológico de Monterrey.
- Lévano Rodríguez, D., & Cerdán León, F. E. (2025). *Fundamentos de programación con Java*. Universidad Peruana Unión.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/
- Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2022). *Introduction to Algorithms* (4.ª ed.). The MIT Press.
- PSeInt: https://pseint.sourceforge.net/

