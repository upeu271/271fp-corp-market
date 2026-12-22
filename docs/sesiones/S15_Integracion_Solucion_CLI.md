# S15 - Integración de una solución CLI y Evaluación de la Unidad III

Semana 15: 13/06/2027 - 19/06/2027 · HAA: 2.5 h

## 1. Propósito de la sesión

Esta sesión integra todo lo aprendido en una **solución CLI** funcional y evalúa la Unidad III de **Fundamentos de Programación**. El sílabo (semana 15) define:

- **Contenido:** Integración de una solución CLI: especificación, estructuras de datos, flujo principal, validaciones, persistencia básica, verificación manual y documentación. Evaluación de la Unidad III: 1. Resolver la evaluación teórico-práctica individual de los temas de la Unidad III. 2. Presentar y sustentar el Proyecto Integrador Final.
- **Práctica:** Registrar las observaciones del docente y actualizar las evidencias y la entrega final del producto.
- **Autónoma:** Comprobación de los conceptos claves de la unidad 3.

**Evaluación del periodo 2027-1:** la Evaluación de Sesiones (ES) de la Unidad III aporta **10%** a la nota final (evaluación individual); la Evaluación del Producto (EP) aporta **25%**, con demostración grupal y **defensa individual del 20% dentro de la rúbrica**, que califica CE023. La Evaluación de Competencia General (ECG) de **Servicio y Misión (10%, individual, rúbrica específica)** se realiza en la [S16](S16_Continuacion_Evaluacion.md) y **no** se vuelve a ponderar dentro de las rúbricas de producto.

### 1.1 Metodología de la sesión (estrategias VI del sílabo 2027-1)

| Estrategia | Aplicación en S15 |
|---|---|
| 1.1 Aprendizaje Basado en Problemas | La solución responde al problema real y acotado delimitado en el [brief técnico](../proyecto-sello/brief.md) (S13). |
| 1.2 Estudios de caso | Se analiza el ejemplo guía `market` y se contrasta con el caso del equipo. |
| 1.3 Proyectos | Se consolida el Proyecto Integrador Final en equipo, con aporte individual verificable. |
| 1.4 Desarrollo incremental y verificación manual | Se verifica el flujo completo en consola con casos válidos, inválidos y de borde. |
| 1.5 Desarrollo guiado por especificaciones | Se valida el producto contra `ESPECIFICACION.md` antes de la sustentación. |
| 1.6 Aprendizaje servicio | Se sustenta el impacto en el beneficiario real y la responsabilidad social del equipo. |

**Figura 0. Roadmap del producto de la unidad**

```mermaid
flowchart TB
    N13["S13: Dinámicas lineales"]
    N14["S14: No lineales"]
    N15["S15: Integración y Evaluación U3"]
    N16["S16: Continuación evaluación"]
    N13 --> N14 --> N15 --> N16
    classDef today fill:#ffe08a,stroke:#9a6b00,stroke-width:2px,color:#111;
    class N15 today;
```

## 2. Integración de la solución CLI

### 2.1 Del problema a la solución

**Figura 1. Del problema a la solución CLI**

```mermaid
flowchart TB
    A["Problema real y acotado"] --> B["Especificación: qué debe hacer"]
    B --> C["Plan: módulos y estructuras"]
    C --> D["Tareas pequeñas con prueba"]
    D --> E["Implementación"]
    E --> F["Validación contra la especificación"]
    F -->|"No cumple"| D
    F -->|Cumple| G["Demostración y sustentación"]
```

El **desarrollo guiado por especificaciones** (*spec-driven development*) invierte el orden habitual: primero se escribe **qué** debe hacer el programa y cómo se sabrá que lo hace; después se decide **cómo** construirlo; y al final se valida el resultado contra lo escrito. Esto evita construir funciones que nadie pidió y deja una base clara para la sustentación.

**Tabla 1. Fases del desarrollo guiado por especificaciones**

| Fase | Pregunta que responde | Resultado |
|---|---|---|
| Especificar | ¿Qué problema resuelve y cómo sabré que funciona? | Documento corto con funciones y criterios de aceptación |
| Planificar | ¿Qué módulos y estructuras de datos uso? | Lista de clases y justificación de cada estructura |
| Tareas | ¿Cuál es el siguiente paso pequeño que puedo probar? | Lista de tareas, cada una con su prueba |
| Implementar | ¿Cómo escribo ese paso? | Código que pasa su prueba |
| Validar | ¿Cumple cada criterio de la especificación? | Demostración con casos válidos, inválidos y límite |

### 2.2 Especificación de la solución de referencia

La solución de referencia es el `market` del curso: un inventario de consola para una tienda de barrio. Su especificación es el documento que guía todo lo demás. Usa este mismo formato para el problema **real y acotado** de tu producto final (una microempresa, una actividad productiva, un entorno universitario o una comunidad):

```markdown
# Especificación: MARKET (CLI de inventario)

## 1. Problema
La tienda de barrio "Don Lucho" lleva su inventario en un cuaderno. Pierde ventas por no saber qué falta y pierde tiempo al buscar precios.

## 2. Beneficiarios
- Don Lucho, dueño de la tienda (usuario principal).
- Su ayudante, que registra las ventas del día.

## 3. Alcance
Entra: registrar productos, listarlos por precio, buscarlos, vender, deshacer el último registro, ver un reporte y conservar los datos entre ejecuciones.
No entra: base de datos, exportaciones, usuarios y contraseñas, pagos.

## 4. Funciones y criterios de aceptación
| Función | Criterio de aceptación |
|---|---|
| Registrar | Rechaza códigos repetidos, precios <= 0 y stock negativo, con un mensaje claro |
| Vender | Rechaza códigos inexistentes, cantidades <= 0 y cantidades mayores al stock |
| Deshacer | Elimina el último producto registrado; avisa si no hay nada que deshacer |
| Reporte | Muestra cantidad, valor del inventario, producto más caro y stock bajo |
| Persistencia | Carga al iniciar; guarda el estado completo al salir; tolera archivo inexistente y líneas dañadas |

## 5. Datos y estructuras
| Dato | Estructura | Justificación |
|---|---|---|
| Catálogo de productos | Lista dinámica (`ArrayList`) | La cantidad de productos no se conoce de antemano |
| Historial de registros | Pila (`ArrayDeque`) | Deshacer exige sacar primero el último registrado |

## 6. Casos límite
Catálogo vacío, archivo inexistente, línea dañada en el archivo, entrada que no es un número, opción fuera del menú.
```

### 2.3 Módulos de la solución

**Figura 2. Módulos de la solución CLI de referencia**

```mermaid
flowchart TB
    CLI["MarketCli: menú y flujo principal"] --> ENT["Entrada: lectura y validación"]
    CLI --> CAT["Catalogo: reglas del negocio"]
    CLI --> ARC["ArchivoCsv: carga y guardado completo"]
    CAT --> PRO["Producto: registro de datos"]
    ARC --> PRO
```

Cada clase tiene una sola responsabilidad: `Entrada` lee y valida lo que escribe el usuario, `Catalogo` aplica las reglas del negocio sin imprimir nada, `ArchivoCsv` carga y guarda, y `MarketCli` conecta todo con el menú. Gracias a esa separación, el `Catalogo` se puede **probar sin teclado ni pantalla**.

**`Producto.java`**

```java
public record Producto(String codigo, String nombre, double precio, int stock) {

    public Producto conStock(int nuevoStock) {
        return new Producto(codigo, nombre, precio, nuevoStock);
    }
}
```

**`Catalogo.java`**

```java
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Deque;
import java.util.List;

public class Catalogo {

    private final List<Producto> productos = new ArrayList<>();       // estructura dinámica lineal: el catálogo crece
    private final Deque<String> registrados = new ArrayDeque<>();     // pila: códigos en el orden en que se registraron

    public int cantidad() {
        return productos.size();
    }

    public List<Producto> todos() {
        return new ArrayList<>(productos);
    }

    public int buscar(String codigo) {
        for (int i = 0; i < productos.size(); i++) {
            if (productos.get(i).codigo().equalsIgnoreCase(codigo.trim())) {
                return i;
            }
        }
        return -1;
    }

    // Devuelve null si se registró; si no, el motivo del rechazo.
    public String registrar(String codigo, String nombre, double precio, int stock) {
        if (codigo.isBlank() || nombre.isBlank()) {
            return "El código y el nombre son obligatorios.";
        }
        if (precio <= 0) {
            return "El precio debe ser mayor que cero.";
        }
        if (stock < 0) {
            return "El stock no puede ser negativo.";
        }
        if (buscar(codigo) != -1) {
            return "Ya existe un producto con el código " + codigo.trim().toUpperCase() + ".";
        }
        Producto nuevo = new Producto(codigo.trim().toUpperCase(), nombre.trim().replace(",", " "), precio, stock);
        productos.add(nuevo);
        registrados.push(nuevo.codigo());
        return null;
    }

    // Devuelve null si se vendió; si no, el motivo del rechazo.
    public String vender(String codigo, int cantidad) {
        int posicion = buscar(codigo);
        if (posicion == -1) {
            return "No existe un producto con el código " + codigo.trim().toUpperCase() + ".";
        }
        if (cantidad <= 0) {
            return "La cantidad debe ser mayor que cero.";
        }
        Producto p = productos.get(posicion);
        if (cantidad > p.stock()) {
            return "Stock insuficiente: quedan " + p.stock() + ".";
        }
        productos.set(posicion, p.conStock(p.stock() - cantidad));
        return null;
    }

    // Deshace el último registro. Devuelve el código eliminado o null si no hay nada que deshacer.
    public String deshacerUltimoRegistro() {
        while (!registrados.isEmpty()) {
            String codigo = registrados.pop();
            int posicion = buscar(codigo);
            if (posicion != -1) {
                productos.remove(posicion);
                return codigo;
            }
        }
        return null;
    }

    public List<Producto> ordenadosPorPrecio() {
        List<Producto> copia = new ArrayList<>(productos);
        copia.sort(Comparator.comparingDouble(Producto::precio));
        return copia;
    }

    public double valorInventario() {
        double total = 0;
        for (Producto p : productos) {
            total += p.precio() * p.stock();
        }
        return total;
    }

    public Producto masCaro() {
        Producto mejor = null;
        for (Producto p : productos) {
            if (mejor == null || p.precio() > mejor.precio()) {
                mejor = p;
            }
        }
        return mejor;
    }

    public List<Producto> conStockBajo(int umbral) {
        List<Producto> bajos = new ArrayList<>();
        for (Producto p : productos) {
            if (p.stock() <= umbral) {
                bajos.add(p);
            }
        }
        return bajos;
    }

    // Reemplaza todo el contenido del catálogo (carga inicial). Reinicia el historial de registros.
    public void reemplazarCon(List<Producto> nuevos) {
        productos.clear();
        registrados.clear();
        productos.addAll(nuevos);
    }
}
```

`Catalogo` usa dos estructuras con su justificación: un `ArrayList` porque la cantidad de productos no se conoce de antemano, y una pila (`ArrayDeque`) porque deshacer exige sacar primero el último registrado. No usa un árbol ni un grafo porque este problema no tiene jerarquía ni conexiones: **la integración de árboles y grafos solo se exige cuando aporta valor al caso**.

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

    // Reemplaza el archivo completo con el estado actual.
    public static void guardar(String ruta, List<Producto> productos) throws IOException {
        List<String> lineas = new ArrayList<>();
        lineas.add(ENCABEZADO);
        for (Producto p : productos) {
            lineas.add(p.codigo() + "," + p.nombre() + "," + p.precio() + "," + p.stock());
        }
        Path destino = Paths.get(ruta);
        if (destino.getParent() != null) {
            Files.createDirectories(destino.getParent());
        }
        Path temporal = Paths.get(ruta + ".tmp");
        Files.write(temporal, lineas, StandardCharsets.UTF_8);
        Files.move(temporal, destino, StandardCopyOption.REPLACE_EXISTING);
    }

    // Lee el archivo completo. Si no existe, devuelve una lista vacía; las líneas dañadas se ignoran.
    public static List<Producto> cargar(String ruta) throws IOException {
        List<Producto> productos = new ArrayList<>();
        Path origen = Paths.get(ruta);
        if (!Files.exists(origen)) {
            return productos;
        }
        List<String> lineas = Files.readAllLines(origen, StandardCharsets.UTF_8);
        for (int i = 1; i < lineas.size(); i++) {
            String[] partes = lineas.get(i).split(",");
            if (partes.length != 4) {
                continue;
            }
            try {
                productos.add(new Producto(partes[0], partes[1], Double.parseDouble(partes[2]), Integer.parseInt(partes[3])));
            } catch (NumberFormatException e) {
                // línea con datos inválidos: se ignora
            }
        }
        return productos;
    }
}
```

**`Entrada.java`**

```java
import java.util.Scanner;

public class Entrada {

    private final Scanner sc;

    public Entrada(Scanner sc) {
        this.sc = sc;
    }

    public int leerEntero(String mensaje, int minimo, int maximo) {
        while (true) {
            System.out.print(mensaje);
            try {
                int valor = Integer.parseInt(sc.nextLine().trim());
                if (valor >= minimo && valor <= maximo) {
                    return valor;
                }
            } catch (NumberFormatException e) {
                // se repite la pregunta
            }
            System.out.println("  Valor inválido: escribe un entero entre " + minimo + " y " + maximo + ".");
        }
    }

    public double leerDecimal(String mensaje) {
        while (true) {
            System.out.print(mensaje);
            try {
                return Double.parseDouble(sc.nextLine().trim());
            } catch (NumberFormatException e) {
                System.out.println("  Valor inválido: escribe un número, por ejemplo 12.50.");
            }
        }
    }

    public String leerTexto(String mensaje) {
        while (true) {
            System.out.print(mensaje);
            String texto = sc.nextLine().trim();
            if (!texto.isEmpty()) {
                return texto;
            }
            System.out.println("  El texto no puede estar vacío.");
        }
    }
}
```

**`MarketCli.java`**

```java
import java.io.IOException;
import java.util.List;
import java.util.Locale;
import java.util.Scanner;

public class MarketCli {

    static final String RUTA = "data/productos.csv";
    static final int UMBRAL_STOCK_BAJO = 15;

    static void mostrar(List<Producto> lista) {
        if (lista.isEmpty()) {
            System.out.println("  (sin productos)");
            return;
        }
        for (Producto p : lista) {
            System.out.printf("  %-5s %-18s S/ %8.2f  stock %3d%n", p.codigo(), p.nombre(), p.precio(), p.stock());
        }
    }

    static void registrar(Catalogo catalogo, Entrada in) {
        String codigo = in.leerTexto("  Código: ");
        String nombre = in.leerTexto("  Nombre: ");
        double precio = in.leerDecimal("  Precio: ");
        int stock = in.leerEntero("  Stock : ", 0, 100000);
        String error = catalogo.registrar(codigo, nombre, precio, stock);
        System.out.println(error == null ? "  Registrado: " + codigo.trim().toUpperCase() : "  No se registró. " + error);
    }

    static void vender(Catalogo catalogo, Entrada in) {
        String codigo = in.leerTexto("  Código: ");
        int cantidad = in.leerEntero("  Cantidad: ", 1, 100000);
        String error = catalogo.vender(codigo, cantidad);
        System.out.println(error == null ? "  Venta registrada." : "  No se vendió. " + error);
    }

    static void buscar(Catalogo catalogo, Entrada in) {
        int posicion = catalogo.buscar(in.leerTexto("  Código: "));
        if (posicion == -1) {
            System.out.println("  No existe ese código.");
        } else {
            mostrar(List.of(catalogo.todos().get(posicion)));
        }
    }

    static void reporte(Catalogo catalogo) {
        System.out.printf("  Productos: %d%n", catalogo.cantidad());
        System.out.printf("  Valor del inventario: S/ %.2f%n", catalogo.valorInventario());
        Producto caro = catalogo.masCaro();
        System.out.println("  Más caro: " + (caro == null ? "-" : caro.nombre() + " (S/ " + caro.precio() + ")"));
        System.out.println("  Con stock bajo (<= " + UMBRAL_STOCK_BAJO + "):");
        mostrar(catalogo.conStockBajo(UMBRAL_STOCK_BAJO));
    }

    public static void main(String[] args) throws IOException {
        Locale.setDefault(Locale.US);
        Entrada in = new Entrada(new Scanner(System.in));
        Catalogo catalogo = new Catalogo();

        catalogo.reemplazarCon(ArchivoCsv.cargar(RUTA));                     // carga inicial
        System.out.println("MARKET - Productos cargados: " + catalogo.cantidad());

        int opcion;
        do {
            System.out.println("1. Registrar  2. Listar por precio  3. Buscar  4. Vender  5. Deshacer registro  6. Reporte  7. Guardar y salir");
            opcion = in.leerEntero("Opción: ", 1, 7);
            switch (opcion) {
                case 1 -> registrar(catalogo, in);
                case 2 -> mostrar(catalogo.ordenadosPorPrecio());
                case 3 -> buscar(catalogo, in);
                case 4 -> vender(catalogo, in);
                case 5 -> {
                    String codigo = catalogo.deshacerUltimoRegistro();
                    System.out.println(codigo == null ? "  No hay registros que deshacer." : "  Se deshizo el registro de " + codigo + ".");
                }
                case 6 -> reporte(catalogo);
                default -> {
                }
            }
        } while (opcion != 7);

        ArchivoCsv.guardar(RUTA, catalogo.todos());                            // guardado completo del estado
        System.out.println("Estado guardado: " + catalogo.cantidad() + " productos. Hasta pronto.");
    }
}
```

### 2.4 Verificación manual de la solución

El énfasis del sílabo para la semana 15 es la **verificación manual** en consola con **casos válidos, inválidos y de borde**, registrando la entrada, el resultado esperado y el resultado obtenido. Las pruebas automatizadas del ejemplo `market` (`MarketTest.java`, 28 pruebas) se conservan como **recurso opcional de apoyo** para el proyecto guía; **no son una exigencia del sílabo** ni del producto final.

**Tabla 2. Qué cubre la verificación manual de la solución de referencia**

| Grupo | Casos que cubre |
|---|---|
| Registrar | Válido, código repetido con otra capitalización, precio cero, stock negativo, nombre vacío, coma en el nombre |
| Vender | Válido, mayor que el stock, código inexistente, cantidad cero, el stock no cambia con los rechazos |
| Consultas | Valor del inventario, producto más caro, orden por precio, stock bajo |
| Deshacer | Último registrado, de nuevo, nada que deshacer |
| Catálogo vacío | Más caro y valor del inventario sin productos |
| Persistencia | Guardar y cargar, archivo inexistente, carga inicial que reemplaza el catálogo |

**Recurso opcional: `MarketTest.java`**

```java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class MarketTest {
    public static void main(String[] args) throws IOException {
        Catalogo c = new Catalogo();

        // registrar
        Pruebas.verificar("registrar válido", true, c.registrar("p01", "Teclado", 180.50, 25) == null);
        Pruebas.verificar("el código se guarda en mayúsculas", "P01", c.todos().get(0).codigo());
        Pruebas.verificar("código repetido (otra capitalización)", "Ya existe un producto con el código P01.", c.registrar("P01", "Otro", 10, 1));
        Pruebas.verificar("precio cero", "El precio debe ser mayor que cero.", c.registrar("P02", "Mouse", 0, 5));
        Pruebas.verificar("stock negativo", "El stock no puede ser negativo.", c.registrar("P02", "Mouse", 45, -1));
        Pruebas.verificar("nombre vacío", "El código y el nombre son obligatorios.", c.registrar("P02", "  ", 45, 5));
        Pruebas.verificar("registrar el segundo", true, c.registrar("P02", "Mouse, óptico", 45, 60) == null);
        Pruebas.verificar("la coma del nombre se reemplaza", "Mouse  óptico", c.todos().get(1).nombre());
        Pruebas.verificar("cantidad tras los rechazos", 2, c.cantidad());

        // vender
        Pruebas.verificar("vender válido", true, c.vender("p02", 10) == null);
        Pruebas.verificar("el stock baja", 50, c.todos().get(1).stock());
        Pruebas.verificar("vender más que el stock", "Stock insuficiente: quedan 50.", c.vender("P02", 51));
        Pruebas.verificar("vender un código inexistente", "No existe un producto con el código P99.", c.vender("P99", 1));
        Pruebas.verificar("vender cantidad cero", "La cantidad debe ser mayor que cero.", c.vender("P02", 0));
        Pruebas.verificar("el stock no cambió con los rechazos", 50, c.todos().get(1).stock());

        // consultas
        Pruebas.verificarDecimal("valor del inventario", 180.50 * 25 + 45 * 50, c.valorInventario());
        Pruebas.verificar("el más caro", "P01", c.masCaro().codigo());
        Pruebas.verificar("orden por precio: primero el más barato", "P02", c.ordenadosPorPrecio().get(0).codigo());
        Pruebas.verificar("stock bajo con umbral 30", 1, c.conStockBajo(30).size());

        // deshacer (pila)
        Pruebas.verificar("deshacer devuelve el último registrado", "P02", c.deshacerUltimoRegistro());
        Pruebas.verificar("deshacer de nuevo", "P01", c.deshacerUltimoRegistro());
        Pruebas.verificar("sin nada que deshacer", true, c.deshacerUltimoRegistro() == null);
        Pruebas.verificar("catálogo vacío: más caro", true, c.masCaro() == null);
        Pruebas.verificarDecimal("catálogo vacío: valor", 0.0, c.valorInventario());

        // persistencia
        Path carpeta = Files.createTempDirectory("market-final");
        String ruta = carpeta.resolve("datos").resolve("productos.csv").toString();
        c.registrar("P10", "Audífonos", 99.90, 12);
        c.registrar("P11", "Cable", 9.50, 100);
        ArchivoCsv.guardar(ruta, c.todos());
        List<Producto> leidos = ArchivoCsv.cargar(ruta);
        Pruebas.verificar("se guardaron y cargaron 2", 2, leidos.size());
        Pruebas.verificar("el contenido coincide", c.todos().get(1), leidos.get(1));
        Pruebas.verificar("sin archivo, lista vacía", 0, ArchivoCsv.cargar(carpeta.resolve("nada.csv").toString()).size());

        Catalogo otro = new Catalogo();
        otro.reemplazarCon(leidos);
        Pruebas.verificar("carga inicial reemplaza el catálogo", 2, otro.cantidad());

        Pruebas.resumen();
    }
}
```

```powershell
javac -d out Pruebas.java Producto.java Catalogo.java ArchivoCsv.java MarketTest.java
java -cp out MarketTest
```

Salida esperada del recurso opcional:

```text
OK    registrar válido
OK    el código se guarda en mayúsculas
OK    código repetido (otra capitalización)
   ...
28 de 28 pruebas correctas
```

### 2.5 Verificación manual con entradas inválidas y casos límite

El programa se ejecuta **dos veces** para comprobar la persistencia. La primera corrida mezcla casos de éxito con errores: un código repetido, un precio con letras, una venta mayor al stock y una opción fuera del menú. La segunda corrida abre el programa de nuevo, busca un producto y un código que no existe.

```powershell
javac -d out Producto.java Catalogo.java ArchivoCsv.java Entrada.java MarketCli.java
java -cp out MarketCli
java -cp out MarketCli
```

Salida esperada:

```text
--- corrida 1 ---
MARKET - Productos cargados: 0
1. Registrar  2. Listar por precio  3. Buscar  4. Vender  5. Deshacer registro  6. Reporte  7. Guardar y salir
Opción:   Código:   Nombre:   Precio:   Stock :   Registrado: P01
1. Registrar  2. Listar por precio  3. Buscar  4. Vender  5. Deshacer registro  6. Reporte  7. Guardar y salir
Opción:   Código:   Nombre:   Precio:   Stock :   Registrado: P02
1. Registrar  2. Listar por precio  3. Buscar  4. Vender  5. Deshacer registro  6. Reporte  7. Guardar y salir
Opción:   Código:   Nombre:   Precio:   Stock :   No se registró. Ya existe un producto con el código P01.
1. Registrar  2. Listar por precio  3. Buscar  4. Vender  5. Deshacer registro  6. Reporte  7. Guardar y salir
Opción:   Código:   Nombre:   Precio:   Valor inválido: escribe un número, por ejemplo 12.50.
  Precio:   Stock :   Registrado: P03
1. Registrar  2. Listar por precio  3. Buscar  4. Vender  5. Deshacer registro  6. Reporte  7. Guardar y salir
Opción:   Se deshizo el registro de P03.
1. Registrar  2. Listar por precio  3. Buscar  4. Vender  5. Deshacer registro  6. Reporte  7. Guardar y salir
Opción:   Código:   Cantidad:   Venta registrada.
1. Registrar  2. Listar por precio  3. Buscar  4. Vender  5. Deshacer registro  6. Reporte  7. Guardar y salir
Opción:   Código:   Cantidad:   No se vendió. Stock insuficiente: quedan 50.
1. Registrar  2. Listar por precio  3. Buscar  4. Vender  5. Deshacer registro  6. Reporte  7. Guardar y salir
Opción:   Valor inválido: escribe un entero entre 1 y 7.
Opción:   P02   Mouse óptico       S/    45.00  stock  50
  P01   Teclado mecánico   S/   180.50  stock  25
1. Registrar  2. Listar por precio  3. Buscar  4. Vender  5. Deshacer registro  6. Reporte  7. Guardar y salir
Opción:   Productos: 2
  Valor del inventario: S/ 6762.50
  Más caro: Teclado mecánico (S/ 180.5)
  Con stock bajo (<= 15):
  (sin productos)
1. Registrar  2. Listar por precio  3. Buscar  4. Vender  5. Deshacer registro  6. Reporte  7. Guardar y salir
Opción: Estado guardado: 2 productos. Hasta pronto.
--- corrida 2 ---
MARKET - Productos cargados: 2
1. Registrar  2. Listar por precio  3. Buscar  4. Vender  5. Deshacer registro  6. Reporte  7. Guardar y salir
Opción:   Código:   P02   Mouse óptico       S/    45.00  stock  50
1. Registrar  2. Listar por precio  3. Buscar  4. Vender  5. Deshacer registro  6. Reporte  7. Guardar y salir
Opción:   Código:   No existe ese código.
1. Registrar  2. Listar por precio  3. Buscar  4. Vender  5. Deshacer registro  6. Reporte  7. Guardar y salir
Opción: Estado guardado: 2 productos. Hasta pronto.
```

Observa que ninguna entrada inválida rompe el programa: cada una recibe un mensaje claro y el menú continúa. En la segunda corrida los productos de la primera siguen ahí gracias al archivo `data/productos.csv`. Esta secuencia documenta la verificación manual exigida por el sílabo.

### 2.6 Documentación y repositorio

**Tabla 3. Estructura del repositorio del producto final**

| Elemento | Contenido |
|---|---|
| `README.md` | Problema, beneficiarios, cómo compilar y ejecutar, ejemplo de uso |
| `ESPECIFICACION.md` | El documento de 2.2 adaptado a tu problema |
| `src/` | Las clases del producto |
| `test/` | Opcional: pruebas automatizadas de apoyo y la clase `Pruebas` |
| `data/` | Archivo de ejemplo (el archivo con datos reales no se versiona) |
| `.gitignore` | Excluye `out/` y los archivos de datos reales |

**Tabla 4. Lista de verificación manual de la integración**

| Criterio de la rúbrica | Cómo verificarlo antes de sustentar |
|---|---|
| Problema, beneficiarios y coherencia | La especificación nombra a quién ayuda y qué no incluye |
| Flujo principal | Recorres cada opción del menú sin errores |
| Estructuras justificadas | Arreglos consolidados de U2 y al menos una dinámica lineal justificada; sin incorporación artificial |
| Árboles y grafos | Tienes la práctica guiada de S14 y la decisión de integrarlos solo si aportan valor |
| Entradas inválidas y límite | Compruebas una letra donde va un número, un archivo inexistente y el catálogo vacío |

## 3. Producto evaluado

Del sílabo 2027-1, el producto de la Unidad III es:

> Aplicación CLI para atender una necesidad acotada de una microempresa, actividad productiva, entorno universitario o comunidad. Consolida los aprendizajes de las unidades anteriores, presenta resultados por consola e incorpora persistencia básica por reemplazo completo del archivo, sin exigir bases de datos, exportaciones ni la incorporación artificial de todas las estructuras estudiadas. La solución se desarrolla en equipo y se sustenta con una demostración grupal y una defensa individual.

En coherencia con el resultado de aprendizaje de la Unidad III, se consolidan los **arreglos** trabajados en la Unidad II y se integra **al menos una estructura dinámica lineal justificada** (lista, pila o cola). La integración de **árboles y grafos es opcional** y se evalúa mediante la práctica guiada de S14; solo se integran cuando aportan valor al caso. No se admite la incorporación artificial de estructuras.

El producto completo vive en [`u3-producto.md`](../proyecto-sello/u3-producto.md).

### Lo que acumulaste sesión por sesión

**Tabla 5. De la sesión al producto evaluado**

| Sesión | Qué produjiste en tu proyecto | Dónde queda en el producto |
|---|---|---|
| S13 | Brief técnico del equipo (problema real, beneficiarios y alcance) y estructura dinámica lineal integrada y justificada. | Delimitación del problema y estructura dinámica lineal |
| S14 | Práctica guiada de árboles y grafos y decisión de integrarlos solo si aportan valor. | Evidencia de comprensión |
| S6-S11, S15 | Arreglos consolidados de U2, menú, validaciones, funciones, búsqueda, ordenamiento, procesamiento, carga inicial y guardado completo; verificación manual y documentación. | Flujo principal, persistencia y verificación |

## 4. Evaluación teórico-práctica individual de la Unidad III

El docente puede tomarla escrita, oral o mixta, con programas por completar o corregir. Según el sílabo, abarca la **integración de fundamentos de programación** (algoritmos y estructuras de control), **arreglos y estructuras de datos dinámicas lineales y no lineales**, **persistencia básica** y **verificación manual** (casos válidos, inválidos y de borde).

**Tabla 6. Temario de la evaluación teórico-práctica individual**

| Eje | Temas | Qué puede evaluar el docente |
|---|---|---|
| Fundamentos y estructuras de control | Algoritmos, condicionales, ciclos, menús y validaciones | Diseño del flujo principal y condiciones de parada |
| Arreglos y estructuras dinámicas lineales | Arreglos de U2; listas, pilas y colas (S13) | Índices, reglas de entrada y salida, casos de estructura vacía, justificación de uso |
| Estructuras no lineales | Árboles y grafos: representación y recorridos (S14) | ABB, recorridos, lista de adyacencia, anchura y profundidad; cuándo aportan valor |
| Persistencia básica y verificación manual | Carga inicial y reemplazo completo del archivo; casos válidos, inválidos y de borde | Conservación del estado, tolerancia a archivo inexistente o líneas dañadas, comprobación en consola |

<!-- Cada pregunta se ancla en un ejercicio real del "3. Aplica". -->
Preguntas de referencia:

1. En `ListaEnlazada` (S13), dibuja los nodos después de agregar `P02`, `P03` y luego `P01` al inicio.
2. En `PilaDeshacer` y `ColaTurnos` (S13), ¿qué regla de salida sigue cada una y qué devuelve `poll` con la cola vacía?
3. En `ArbolBinario` (S14), ¿qué recorrido deja los datos ordenados y por qué?
4. En `Grafo` (S14), ¿por qué los recorridos necesitan marcar los vértices visitados?
5. ¿En qué caso un arreglo de la Unidad II basta y cuándo se justifica una dinámica lineal en el flujo principal?
6. ¿Cómo compruebas manualmente la carga inicial, el guardado completo y un archivo inexistente?
7. Explica por qué `Catalogo` no imprime nada por pantalla y qué ventaja tiene para la verificación.

## 5. Sustentación: demostración grupal y defensa individual

La sustentación del Proyecto Integrador Final combina una **demostración grupal** y una **defensa individual** del aporte de cada integrante (20% dentro de la rúbrica de producto, que califica CE023). La ECG Servicio y Misión no se evalúa aquí: se evalúa individualmente en la [S16](S16_Continuacion_Evaluacion.md) con rúbrica específica.

**Tabla 7. Distribución de tiempo del equipo y de cada estudiante**

| Momento | Tiempo | Propósito |
|---|---:|---|
| Demostración grupal | 5 min | Ejecutar el flujo principal en vivo: caso de éxito, entradas inválidas y casos límite. |
| Defensa individual | 3 min por estudiante | Explicar el aporte propio, decisiones de estructuras y autoría; responder preguntas técnicas. |

**Tabla 8. Entregables obligatorios**

| Entregable | Evidencia mínima | Criterio de aceptación |
|---|---|---|
| Producto de unidad | Repositorio con el código y la documentación breve del producto | Coherente con el sílabo 2027-1 y ejecutable por otra persona. |
| Verificación manual | Registro de casos válidos, inválidos y de borde con resultados observados en consola | El flujo responde correctamente sin romperse ante entradas inválidas ni casos límite. |
| Demostración grupal y defensa individual | Ejecución en vivo y sustentación del aporte de cada integrante | Autoría y dominio técnico demostrados; impacto en el beneficiario explicitado. |

Criterios mínimos de aceptación:

- El producto funciona de principio a fin: menú, validaciones, gestión en memoria, búsqueda, ordenamiento, procesamiento, carga inicial y guardado completo.
- La demostración incluye entradas inválidas y casos límite verificados manualmente.
- Cada integrante responde individualmente sobre su aporte y al menos una pregunta del temario.

## 6. Evaluación y rúbrica

| Componente | Momento | Modalidad | Peso |
|---|---|---|---:|
| Evaluación de sesiones (ES), Unidad III | S15 y S16 (según programación docente) | Individual | 10% |
| Evaluación del producto (EP), Unidad III | S15 (y continuación en S16) | Grupal + defensa individual (20% dentro de la rúbrica, CE023) | 25% |
| ECG: Servicio y Misión | [S16](S16_Continuacion_Evaluacion.md) | Individual, rúbrica específica separada | 10% |

La ECG **no** se vuelve a ponderar dentro de las rúbricas de producto. La rúbrica del producto (criterios 1 a 5, cita literal del sílabo 2027-1) vive en [`u3-producto.md`](../proyecto-sello/u3-producto.md); no se duplica aquí.

## 7. Observaciones y entrega final

Al terminar tu sustentación, el docente registra observaciones. Antes de la sesión 16 actualiza las evidencias y la entrega final con esas observaciones incorporadas.

## 8. Actividad autónoma

Tiempo: 2 h 30 min fuera del aula (HAA 2.5 h).

Actividad autónoma literal del sílabo: «Comprobación de los conceptos claves de la unidad 3». Revisa el temario de la sección 4 y verifica manualmente en consola los casos válidos, inválidos y de borde de tu producto antes de la [S16](S16_Continuacion_Evaluacion.md).

## Bibliografía

Fuentes del sílabo 2027-1 (sección IX):

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill. ISBN 978-607-15-1468-4.
- De la Cueva Hernández, V. M., González Guerra, L. H., & Salinas Gurrión, E. G. (2024). *Estructuras de datos y algoritmos fundamentales*. Editorial Digital del Tecnológico de Monterrey. ISBN 978-607-501-622-1.
- Lévano Rodríguez, D., & Cerdán León, F. E. (2025). *Fundamentos de programación con Java*. Universidad Peruana Unión. ISBN 978-612-304-792-4.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. <https://docs.oracle.com/en/java/javase/21/>
- PSeInt: <https://pseint.sourceforge.net/>
