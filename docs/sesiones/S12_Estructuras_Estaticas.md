# S1 - Estructuras de datos estáticas

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Hasta ahora guardaste listas de datos. Pero muchos problemas reales son tablas: ventas por categoría y por mes, notas por alumno y por curso, stock por almacén y por producto. Hoy aprendes a elegir y recorrer la estructura estática que calza con la forma de tus datos.

### 1.2 Índice

1. Arreglos paralelos y arreglos multidimensionales.
2. Recorrido de matrices con ciclos anidados.
3. Operaciones por fila y por columna.
4. Elección de la estructura según el problema.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Representar** datos tabulares con matrices y arreglos paralelos, **recorrerlos** con ciclos anidados y **justificar** la estructura estática de tu proyecto.

### 1.4 Producto de sesión

Programas `MatrizBasica`, `VentasMatriz`, `ReporteVentas` y `Cubo3D`, con 14 pruebas en verde y la justificación de las estructuras de tu proyecto.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Revisar los arreglos y los ciclos anidados de las sesiones 6 a 9. | Guía de la sesión 8 (ciclos anidados) y esta guía. |
| Clase presencial | El docente construye en vivo la matriz con sus pruebas; cada estudiante la adapta a su proyecto. | Pasos 3.1 a 3.7 de esta guía. |
| Evaluación formativa | Revisión de las ejecuciones. La evidencia se completa fuera del aula. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: el reporte de ventas en una libreta

El encargado de una tienda anotaba las ventas en una libreta: una página por categoría y una columna por mes. Para saber qué mes había vendido más, sumaba a mano cada columna. Al pasar la libreta a una matriz, el programa calculó los totales de cada fila y de cada columna en un instante.

**Preguntas de análisis**

**Activación de conocimientos previos**

1. ¿Qué datos de tu vida cotidiana se organizan en filas y columnas?
2. ¿Cómo recorrerías con ciclos una tabla de 3 filas y 4 columnas?

**Comprensión**

1. ¿En qué se diferencian los arreglos paralelos de una matriz?
2. ¿Qué limitación tienen todas las estructuras estáticas?

### 1.7 Ubicación en el curso

- Unidad: U3 - Estructuras de datos e integración del producto.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Avance del producto en esta sesión: una estructura estática elegida con criterio y probada.

**Figura 1. Roadmap del producto de la unidad**

```mermaid
flowchart TB
    N12["S12: Estructuras estáticas"]
    N13["S13: Dinámicas lineales"]
    N14["S14: Árboles y grafos"]
    N15["S15: Integración (Evaluación U3)"]
    N16["S16: Continuación de la evaluación"]
    N12 --> N13 --> N14 --> N15 --> N16
    classDef today fill:#ffe08a,stroke:#9a6b00,stroke-width:2px,color:#111;
    class N12 today;
```

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 2. Qué estructura estática elegir**

```mermaid
flowchart TB
    A["¿Qué datos tengo?"] --> B{"¿Es una lista de un solo tipo de dato?"}
    B -->|Sí| C["Arreglo unidimensional"]
    B -->|"Varios datos del mismo objeto"| D["Arreglos paralelos"]
    B -->|"Una tabla: fila x columna"| E["Matriz (arreglo 2D)"]
    B -->|"Tabla repetida por grupo"| F["Arreglo 3D"]
```

Lectura del diagrama: la estructura se elige por la forma de los datos, no por costumbre. Una lista simple usa un arreglo; los atributos de un mismo objeto usan arreglos paralelos; un cruce de dos criterios (categoría por mes) pide una matriz.

### 2.2 Estructuras de datos estáticas

Una **estructura de datos estática** tiene un tamaño que se fija al crearla y no cambia durante la ejecución. Los arreglos son la estructura estática básica de Java: ocupan un bloque continuo de memoria y se accede a cada elemento por su posición en tiempo constante. Su límite es también su virtud: son simples y rápidos, pero obligan a decidir la capacidad desde el inicio.

Un **arreglo paralelo** es un conjunto de arreglos del mismo tamaño donde la posición `i` de cada uno describe al mismo objeto. Se usó en las sesiones 9 y 10 para guardar código, nombre, precio y stock de los productos del `market`.

**`Paralelos.java`**

```java
public class Paralelos {
    public static void main(String[] args) {
        // Arreglos paralelos: la posición i describe al mismo producto en los tres arreglos.
        String[] nombres = {"Teclado", "Mouse", "Audífonos"};
        double[] precios = {180.50, 45.00, 99.90};
        int[] stocks = {25, 60, 12};

        int mayor = 0;
        for (int i = 1; i < precios.length; i++) {
            if (precios[i] > precios[mayor]) {
                mayor = i;
            }
        }
        System.out.println("Más caro: " + nombres[mayor] + " (S/ " + precios[mayor] + ", stock " + stocks[mayor] + ")");
    }
}
```

Salida esperada:

```text
Más caro: Teclado (S/ 180.5, stock 25)
```

### 2.3 Matrices (arreglos multidimensionales)

Una **matriz** es un arreglo de arreglos: una tabla con filas y columnas donde cada elemento se identifica con **dos** índices, `m[fila][columna]`. Un arreglo **tridimensional** agrega un tercer índice y representa una tabla por cada grupo.

**Tabla 2. Arreglos paralelos frente a matriz**

| Situación | Estructura | Por qué |
|---|---|---|
| Atributos distintos de cada producto (nombre, precio, stock) | Arreglos paralelos | Cada arreglo guarda un tipo de dato diferente |
| Ventas por categoría y por mes | Matriz `int[][]` | Todos los valores son del mismo tipo y se cruzan dos criterios |
| Ventas por sucursal, categoría y mes | Arreglo `int[][][]` | Se agrega un tercer criterio |

Una matriz se recorre con **dos ciclos anidados**: el exterior recorre las filas y el interior las columnas.

**`MatrizBasica.java`**

```java
public class MatrizBasica {
    public static void main(String[] args) {
        String[] categorias = {"Periféricos", "Audio", "Almacenamiento"};
        String[] meses = {"Ene", "Feb", "Mar", "Abr"};
        // ventas[fila][columna]: fila = categoría, columna = mes
        int[][] ventas = {
                {120, 150, 130, 170},
                {80, 60, 95, 110},
                {200, 180, 220, 210}
        };

        System.out.printf("%-14s", "");
        for (String mes : meses) {
            System.out.printf("%6s", mes);
        }
        System.out.printf("%8s%n", "Total");

        for (int f = 0; f < ventas.length; f++) {
            System.out.printf("%-14s", categorias[f]);
            int totalFila = 0;
            for (int c = 0; c < ventas[f].length; c++) {
                System.out.printf("%6d", ventas[f][c]);
                totalFila += ventas[f][c];
            }
            System.out.printf("%8d%n", totalFila);
        }
    }
}
```

Salida esperada:

```text
                 Ene   Feb   Mar   Abr   Total
Periféricos      120   150   130   170     570
Audio             80    60    95   110     345
Almacenamiento   200   180   220   210     810
```

**Tabla 3. Operaciones sobre una matriz**

| Operación | Cómo se hace |
|---|---|
| Total de una fila | Un ciclo que recorre las columnas de esa fila |
| Total de una columna | Un ciclo que recorre las filas de esa columna |
| Celda de mayor valor | Dos ciclos anidados que guardan la posición del mayor |
| Registrar un valor | Validar ambos índices antes de escribir |

**Error frecuente:** `ArrayIndexOutOfBoundsException` al mezclar los índices. Recuerda que el **primero** es la fila y el **segundo** la columna; la cantidad de filas es `m.length` y la de columnas de una fila es `m[f].length`.

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** modelar con matrices el reporte de ventas del `market` y decidir qué estructura estática usa tu proyecto (Producto de la sesión en 1.4).

**Propósito de la actividad:** practicar el recorrido de matrices con funciones probadas y justificar la elección de la estructura para tu propio proyecto.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: una necesidad, poco código y una prueba. Cada paso indica su modo: **en vivo** (el docente escribe y tú escribes a la par) o **replica** (lo escribes tú, con la guía). Compila los archivos de cada paso juntos: `javac -d out *.java`.

**Actividades para realizar:**

- **3.1** Recorrer una matriz y mostrar sus totales.
- **3.2** Convertir los cálculos en funciones.
- **3.3** Probar las funciones de la matriz.
- **3.4** Registrar ventas desde un menú.
- **3.5** Ampliar a tres dimensiones.
- **3.6** Justificar la estructura de tu proyecto.
- **3.7** Documentar y subir el avance.

### 3.1 Recorrer una matriz y mostrar sus totales

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** mostrar las ventas por categoría y mes con el total de cada categoría. Ejecuta `MatrizBasica.java` (2.3) y localiza los dos ciclos anidados.

**Producto del paso:** la tabla en consola y una frase que explique qué recorre cada ciclo.

### 3.2 Convertir los cálculos en funciones

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** que los cálculos no dependan de cómo se muestran. Cada función recibe la matriz por parámetro: `totalFila`, `totalColumna`, `totalGeneral`, `posicionMayor` y `registrar`, que valida los índices.

**`VentasMatriz.java`**

```java
public class VentasMatriz {

    public static int totalFila(int[][] m, int fila) {
        int total = 0;
        for (int c = 0; c < m[fila].length; c++) {
            total += m[fila][c];
        }
        return total;
    }

    public static int totalColumna(int[][] m, int columna) {
        int total = 0;
        for (int f = 0; f < m.length; f++) {
            total += m[f][columna];
        }
        return total;
    }

    public static int totalGeneral(int[][] m) {
        int total = 0;
        for (int f = 0; f < m.length; f++) {
            total += totalFila(m, f);
        }
        return total;
    }

    // Devuelve {fila, columna} de la celda con el valor más alto.
    public static int[] posicionMayor(int[][] m) {
        int[] mejor = {0, 0};
        for (int f = 0; f < m.length; f++) {
            for (int c = 0; c < m[f].length; c++) {
                if (m[f][c] > m[mejor[0]][mejor[1]]) {
                    mejor[0] = f;
                    mejor[1] = c;
                }
            }
        }
        return mejor;
    }

    // Suma un monto a una celda. Devuelve false si el índice o el monto no son válidos.
    public static boolean registrar(int[][] m, int fila, int columna, int monto) {
        if (fila < 0 || fila >= m.length || columna < 0 || columna >= m[0].length || monto <= 0) {
            return false;
        }
        m[fila][columna] += monto;
        return true;
    }
}
```

**Producto del paso:** `VentasMatriz.java` compilando sin errores.

### 3.3 Probar las funciones de la matriz

**Modo: replica.** Lo escribes tú, con la guía; el docente acompaña.

**Necesidad:** estar seguro de los resultados antes de armar el menú.

**Tabla 4. Casos de prueba de la matriz de ventas**

| Caso | Resultado esperado |
|---|---|
| Total de cada fila y de cada columna | La suma de sus celdas |
| Total general | La suma de todas las celdas |
| Posición del mayor | Fila y columna de la celda más alta |
| Registrar con índices válidos | `true` y la celda aumenta |
| Fila o columna fuera de rango, o negativa | `false` |
| Monto cero | `false` y la celda no cambia |

**`VentasMatrizTest.java`**

```java
public class VentasMatrizTest {
    public static void main(String[] args) {
        int[][] m = {
                {10, 20, 30},
                {40, 50, 60}
        };
        Pruebas.verificar("total de la fila 0", 60, VentasMatriz.totalFila(m, 0));
        Pruebas.verificar("total de la fila 1", 150, VentasMatriz.totalFila(m, 1));
        Pruebas.verificar("total de la columna 0", 50, VentasMatriz.totalColumna(m, 0));
        Pruebas.verificar("total de la columna 2", 90, VentasMatriz.totalColumna(m, 2));
        Pruebas.verificar("total general", 210, VentasMatriz.totalGeneral(m));

        int[] mayor = VentasMatriz.posicionMayor(m);
        Pruebas.verificar("fila del mayor", 1, mayor[0]);
        Pruebas.verificar("columna del mayor", 2, mayor[1]);

        Pruebas.verificar("registrar válido", true, VentasMatriz.registrar(m, 0, 0, 5));
        Pruebas.verificar("la celda se actualiza", 15, m[0][0]);
        Pruebas.verificar("fila fuera de rango", false, VentasMatriz.registrar(m, 2, 0, 5));
        Pruebas.verificar("columna fuera de rango", false, VentasMatriz.registrar(m, 0, 3, 5));
        Pruebas.verificar("columna negativa", false, VentasMatriz.registrar(m, 0, -1, 5));
        Pruebas.verificar("monto cero", false, VentasMatriz.registrar(m, 0, 0, 0));
        Pruebas.verificar("la celda no cambió con el monto inválido", 15, m[0][0]);

        Pruebas.resumen();
    }
}
```

```powershell
javac -d out Pruebas.java VentasMatriz.java VentasMatrizTest.java
java -cp out VentasMatrizTest
```

Salida esperada:

```text
OK    total de la fila 0
OK    total de la fila 1
OK    total de la columna 0
   ...
14 de 14 pruebas correctas
```

**Producto del paso:** las 14 pruebas correctas.

### 3.4 Registrar ventas desde un menú

**Modo: replica.** Lo escribes tú, con la guía; el docente acompaña.

**Necesidad:** que el usuario cargue ventas y vea el reporte con totales por fila y por columna.

**`ReporteVentas.java`**

```java
import java.util.Scanner;

public class ReporteVentas {
    static final String[] CATEGORIAS = {"Periféricos", "Audio", "Almacenamiento"};
    static final String[] MESES = {"Ene", "Feb", "Mar", "Abr"};

    static void mostrar(int[][] ventas) {
        System.out.printf("%-14s", "");
        for (String mes : MESES) {
            System.out.printf("%6s", mes);
        }
        System.out.printf("%8s%n", "Total");
        for (int f = 0; f < ventas.length; f++) {
            System.out.printf("%-14s", CATEGORIAS[f]);
            for (int c = 0; c < ventas[f].length; c++) {
                System.out.printf("%6d", ventas[f][c]);
            }
            System.out.printf("%8d%n", VentasMatriz.totalFila(ventas, f));
        }
        System.out.printf("%-14s", "Total");
        for (int c = 0; c < MESES.length; c++) {
            System.out.printf("%6d", VentasMatriz.totalColumna(ventas, c));
        }
        System.out.printf("%8d%n", VentasMatriz.totalGeneral(ventas));
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[][] ventas = new int[CATEGORIAS.length][MESES.length];
        int opcion;
        do {
            System.out.print("1. Registrar venta  2. Ver reporte  3. Salir: ");
            opcion = Integer.parseInt(sc.nextLine().trim());
            if (opcion == 1) {
                System.out.print("  Categoría (0=Periféricos, 1=Audio, 2=Almacenamiento): ");
                int f = Integer.parseInt(sc.nextLine().trim());
                System.out.print("  Mes (0=Ene ... 3=Abr): ");
                int c = Integer.parseInt(sc.nextLine().trim());
                System.out.print("  Monto: ");
                int monto = Integer.parseInt(sc.nextLine().trim());
                System.out.println(VentasMatriz.registrar(ventas, f, c, monto) ? "  Venta registrada." : "  Datos inválidos: no se registró.");
            } else if (opcion == 2) {
                mostrar(ventas);
                int[] mayor = VentasMatriz.posicionMayor(ventas);
                System.out.println("Mayor venta: " + CATEGORIAS[mayor[0]] + " en " + MESES[mayor[1]] + " (S/ " + ventas[mayor[0]][mayor[1]] + ")");
            }
        } while (opcion != 3);
    }
}
```

```powershell
javac -d out VentasMatriz.java ReporteVentas.java
java -cp out ReporteVentas
```

Salida esperada:

```text
1. Registrar venta  2. Ver reporte  3. Salir:   Categoría (0=Periféricos, 1=Audio, 2=Almacenamiento):   Mes (0=Ene ... 3=Abr):   Monto:   Venta registrada.
1. Registrar venta  2. Ver reporte  3. Salir:   Categoría (0=Periféricos, 1=Audio, 2=Almacenamiento):   Mes (0=Ene ... 3=Abr):   Monto:   Venta registrada.
1. Registrar venta  2. Ver reporte  3. Salir:   Categoría (0=Periféricos, 1=Audio, 2=Almacenamiento):   Mes (0=Ene ... 3=Abr):   Monto:   Venta registrada.
1. Registrar venta  2. Ver reporte  3. Salir:   Categoría (0=Periféricos, 1=Audio, 2=Almacenamiento):   Mes (0=Ene ... 3=Abr):   Monto:   Datos inválidos: no se registró.
1. Registrar venta  2. Ver reporte  3. Salir:                  Ene   Feb   Mar   Abr   Total
Periféricos      120     0     0     0     120
Audio              0     0    80     0      80
Almacenamiento     0   200     0     0     200
Total            120   200    80     0     400
Mayor venta: Almacenamiento en Feb (S/ 200)
1. Registrar venta  2. Ver reporte  3. Salir: 
```

Las tres primeras ventas se registran; la cuarta usa el mes `9`, que no existe, y se rechaza sin romper el programa. El reporte muestra los totales por fila y por columna y la mayor venta.

**Producto del paso:** una ejecución con una venta válida y una inválida.

**Error frecuente:** `NumberFormatException` si escribes una letra donde se espera un número. En esta sesión se asume entrada numérica; la validación robusta ya la resolviste en la sesión 7.

### 3.5 Ampliar a tres dimensiones

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** sumar las ventas de cada sucursal. Con un tercer criterio, la matriz pasa a ser un arreglo `[sucursal][categoría][mes]` y se recorre con tres ciclos anidados.

**`Cubo3D.java`**

```java
public class Cubo3D {
    public static void main(String[] args) {
        String[] sucursales = {"Lima", "Juliaca"};
        // ventas[sucursal][categoría][mes]
        int[][][] ventas = {
                {{120, 150}, {80, 60}, {200, 180}},
                {{70, 90}, {40, 55}, {110, 100}}
        };
        for (int s = 0; s < ventas.length; s++) {
            int total = 0;
            for (int c = 0; c < ventas[s].length; c++) {
                for (int m = 0; m < ventas[s][c].length; m++) {
                    total += ventas[s][c][m];
                }
            }
            System.out.println("Sucursal " + sucursales[s] + ": total S/ " + total);
        }
    }
}
```

Salida esperada:

```text
Sucursal Lima: total S/ 790
Sucursal Juliaca: total S/ 465
```

**Producto del paso:** la salida y una frase que explique por qué se necesitan tres ciclos.

**Reto para quien termina antes** (elige uno; no está resuelto en la guía):

1. Agrega al reporte el promedio mensual de cada categoría.
2. Muestra la categoría con menos ventas del año.
3. Permite restar una devolución con una función `devolver` que no deje la celda en negativo.

### 3.6 Justificar la estructura de tu proyecto

**Modo: replica.** Lo escribes tú, con la guía; el docente acompaña.

**Necesidad:** decidir con criterio qué estructura usa tu proyecto.

**Tabla 5. Dónde encaja una matriz en tu proyecto**

| Pregunta | Tu respuesta |
|---|---|
| ¿Qué lista de objetos maneja tu proyecto? | Arreglos paralelos o una estructura equivalente |
| ¿Qué dato cruza dos criterios (por ejemplo, tipo por mes)? | Una matriz |
| ¿Qué capacidad máxima tendrá y qué pasa al llenarse? | Mensaje claro, sin romper el programa |

**Producto del paso:** un párrafo de 5 a 8 líneas que justifique las estructuras de tu proyecto.

### 3.7 Documentar y subir el avance

Guarda los archivos en `portafolio/u3/s12/`.

```powershell
git add .
git commit -m "S12: matrices y estructuras estaticas"
git tag s12
git push origin main --tags
```

**Producto del paso:** portafolio actualizado con la etiqueta `s12`.

**Evidencia de aprendizaje:** el reporte con totales por fila y columna, las 14 pruebas en verde y la justificación escrita de las estructuras de tu proyecto.

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

Elige **una estructura estática** de tu **Proyecto Integrador Final** que se beneficie de una matriz (o de arreglos paralelos, si tus datos lo piden) y construye su módulo. Entrega:

- El módulo con funciones que reciben la estructura por parámetro.
- Las pruebas de sus funciones, con casos válidos, de borde e inválidos.
- La **justificación escrita** de por qué esa estructura y no otra.
- Una **ejecución** con datos propios.

Si tu proyecto no necesita una matriz, justifica por qué los arreglos paralelos bastan y demuestra el módulo con ellos.

### 4.2 Propósito

Demostrar que puedes elegir, recorrer y probar una estructura estática en tu propio proyecto, sin acompañamiento.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de ciclo del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S12_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas o salidas de consola con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Qué criterio usaste para elegir entre arreglos paralelos y una matriz en tu proyecto?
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
- La estructura elegida se justifica por la forma de los datos del proyecto.
- Las funciones reciben la estructura por parámetro y validan los índices.
- Hay pruebas con casos válidos, de borde e inválidos, todas en verde.
- El programa maneja la capacidad máxima sin romperse.
- La ejecución muestra datos propios del proyecto.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Por qué elegiste esta estructura y no otra?
2. ¿Qué pasa si se intenta registrar más allá de la capacidad?
3. ¿Cómo se calcula el total de una columna?
4. ¿Qué limitación te impone un tamaño fijo?
5. Muestra una prueba en verde y una que fallaría si cambiaras un índice.

### 4.6 Rúbrica de evaluación

**Tabla 6. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Elección de la estructura* | 25 | Justifica con la forma de los datos y descarta alternativas. | Justificación correcta pero sin comparar alternativas. | Elige la estructura sin explicar por qué. | No justifica. | |
| 2. Recorrido y operaciones* | 25 | Totales, búsquedas y registros correctos con ciclos anidados. | Operaciones correctas con un caso sin cubrir. | Recorre la estructura con errores de índice. | No recorre la estructura. | |
| 3. Validación y capacidad* | 25 | Valida índices, montos y capacidad máxima. | Valida lo principal con un caso sin cubrir. | Valida de forma parcial. | No valida. | |
| 4. Pruebas* | 25 | Casos válidos, de borde e inválidos, todos en verde. | Pruebas correctas con casos parciales. | Solo pruebas del caso normal. | No hay pruebas. | |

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

**Resumen breve:** elegiste y recorriste estructuras estáticas según la forma de tus datos y las probaste con funciones.

**Dinámica participativa:** en una ronda, cada estudiante dice qué estructura eligió para su proyecto y por qué.

**Metacognición:** ¿qué cambia en tu código cuando la estructura tiene dos dimensiones en lugar de una?

**Proyección:** en S13 verás qué hacer cuando el tamaño de los datos no se conoce de antemano.

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/

