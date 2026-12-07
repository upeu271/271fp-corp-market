# S15 - Integración de una solución CLI y Evaluación de la Unidad III

## 1. Propósito de la sesión

Esta sesión integra todo lo aprendido en una **solución CLI** funcional y cierra la Unidad III de **Fundamentos de Programación**. El sílabo (sesión 15) define:

1. Integrar estructuras de datos, flujo principal, validaciones, persistencia básica, pruebas y documentación.
2. Resolver la evaluación teórico-práctica de los temas de la Unidad III (sesiones S12-S14).
3. Presentar y sustentar el **Proyecto Integrador Final**.
4. Registrar las observaciones del docente y actualizar las evidencias y la entrega final.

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

### 2.4 Pruebas de la solución

**Tabla 2. Qué cubren las 28 pruebas de la solución de referencia**

| Grupo | Casos que cubre |
|---|---|
| Registrar | Válido, código repetido con otra capitalización, precio cero, stock negativo, nombre vacío, coma en el nombre |
| Vender | Válido, mayor que el stock, código inexistente, cantidad cero, el stock no cambia con los rechazos |
| Consultas | Valor del inventario, producto más caro, orden por precio, stock bajo |
| Deshacer | Último registrado, de nuevo, nada que deshacer |
| Catálogo vacío | Más caro y valor del inventario sin productos |
| Persistencia | Guardar y cargar, archivo inexistente, carga inicial que reemplaza el catálogo |

**`MarketTest.java`**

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

Salida esperada:

```text
OK    registrar válido
OK    el código se guarda en mayúsculas
OK    código repetido (otra capitalización)
   ...
28 de 28 pruebas correctas
```

### 2.5 Ejecución con entradas inválidas y casos límite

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

Observa que ninguna entrada inválida rompe el programa: cada una recibe un mensaje claro y el menú continúa. En la segunda corrida los productos de la primera siguen ahí gracias al archivo `data/productos.csv`.

### 2.6 Documentación y repositorio

**Tabla 3. Estructura del repositorio del producto final**

| Elemento | Contenido |
|---|---|
| `README.md` | Problema, beneficiarios, cómo compilar y ejecutar, ejemplo de uso |
| `ESPECIFICACION.md` | El documento de 2.2 adaptado a tu problema |
| `src/` | Las clases del producto |
| `test/` | Las pruebas y la clase `Pruebas` |
| `data/` | Archivo de ejemplo (el archivo con datos reales no se versiona) |
| `.gitignore` | Excluye `out/` y los archivos de datos reales |

**Tabla 4. Lista de verificación de la integración**

| Criterio de la rúbrica | Cómo verificarlo antes de sustentar |
|---|---|
| Problema, beneficiarios y coherencia | La especificación nombra a quién ayuda y qué no incluye |
| Flujo principal | Recorres cada opción del menú sin errores |
| Estructuras justificadas | Cada estructura tiene una frase de justificación |
| Árboles y grafos | Tienes la práctica guiada de S14 y la decisión de integrar o no |
| Entradas inválidas y límite | Pruebas una letra donde va un número, un archivo inexistente y el catálogo vacío |

## 3. Producto evaluado

Del sílabo, el producto de la Unidad III es:

> Aplicación CLI para atender una necesidad acotada de una microempresa, actividad productiva, entorno universitario o comunidad. Consolida los aprendizajes de las unidades anteriores, presenta resultados por consola e incorpora persistencia básica por reemplazo completo del archivo, sin exigir bases de datos, exportaciones ni la incorporación artificial de todas las estructuras estudiadas.

El producto completo vive en [`u3-producto.md`](../proyecto-sello/u3-producto.md).

### Lo que acumulaste sesión por sesión

**Tabla 5. De la sesión al producto evaluado**

| Sesión | Qué produjiste en tu proyecto | Dónde queda en el producto |
|---|---|---|
| S12 | Elección y justificación de estructuras estáticas, con matrices y arreglos paralelos probados. | Estructuras de datos del producto |
| S13 | Estructura dinámica lineal (lista, pila o cola) integrada y justificada. | Estructuras de datos del producto |
| S14 | Práctica guiada de árboles y grafos y decisión de integrarlos o no. | Evidencia de comprensión |
| S6-S10 | Menú, validaciones, funciones, ordenamiento, búsqueda y persistencia por reemplazo completo. | Flujo principal y archivo |

## 4. Evaluación teórico-práctica (S12-S14)

El docente puede tomarla escrita, oral o mixta, con programas por completar o corregir.

**Tabla 6. Temario de la evaluación teórico-práctica**

| Sesión | Tema | Qué puede evaluar el docente |
|---|---|---|
| S12 | Estructuras de datos estáticas | Índices, recorridos, capacidad, matrices, elección entre arreglos paralelos y matriz. |
| S13 | Estructuras dinámicas lineales | Lista enlazada, pila y cola; reglas de entrada y salida; casos de estructura vacía. |
| S14 | Estructuras dinámicas no lineales | Árbol binario de búsqueda, recorridos, grafo, anchura y profundidad. |

<!-- Cada pregunta se ancla en un ejercicio real del "3. Aplica". -->
Preguntas de referencia:

1. En `VentasMatriz` (S12), ¿cómo calculas el total de una columna y qué índice recorre cada ciclo?
2. En `Paralelos` y `MatrizBasica` (S12), ¿en qué caso usarías cada estructura?
3. En `ListaEnlazada` (S13), dibuja los nodos después de agregar `P02`, `P03` y luego `P01` al inicio.
4. En `PilaDeshacer` y `ColaTurnos` (S13), ¿qué regla de salida sigue cada una y qué devuelve `poll` con la cola vacía?
5. En `ArbolBinario` (S14), ¿qué recorrido deja los datos ordenados y por qué?
6. En `Grafo` (S14), ¿por qué los recorridos necesitan marcar los vértices visitados?
7. Explica por qué `Catalogo` no imprime nada por pantalla y qué ventaja tiene para las pruebas.

## 5. Sustentación

La sustentación es **individual**.

**Tabla 7. Distribución de tiempo por estudiante**

| Momento | Tiempo | Propósito |
|---|---:|---|
| Presentación técnica | 3 min | Explicar el producto, las decisiones y su evolución. |
| Demostración | 4 min | Ejecutar en vivo, con un caso de éxito y uno de error. |
| Preguntas individuales | 3 min | Verificar dominio y autoría. |

**Tabla 8. Entregables obligatorios**

| Entregable | Evidencia mínima | Criterio de aceptación |
|---|---|---|
| Producto de unidad | Repositorio con el código y la documentación breve del producto | Coherente con el sílabo y ejecutable por otra persona. |
| Pruebas | Código de pruebas y su ejecución | Las pruebas pasan y cubren casos válidos, de borde e inválidos. |
| Sustentación individual | Demostración y defensa | Autoría demostrada con el reloj del sistema y tu usuario visibles en las capturas. |

Criterios mínimos de aceptación:

- El producto funciona de principio a fin: menú, validaciones, gestión en memoria, búsqueda, ordenamiento, procesamiento, carga inicial y guardado completo.
- La demostración incluye entradas inválidas y casos límite.
- Cada estudiante responde individualmente al menos una pregunta de la tabla del temario.

## 6. Rúbrica de evaluación

La rúbrica (criterios cita literal del sílabo) vive en [`u3-producto.md`](../proyecto-sello/u3-producto.md); no se duplica aquí.

## 7. Observaciones y entrega final

Al terminar tu sustentación, el docente registra observaciones. Antes de la sesión 16 actualiza las evidencias y la entrega final con esas observaciones incorporadas.
