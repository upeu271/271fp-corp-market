# S1 - Ciclos anidados, recursividad y procesamiento acumulativo

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Cuando una tienda tiene cinco productos, cualquier forma de buscarlos sirve. Con cincuenta mil, la forma de buscar y ordenar decide si la respuesta llega en un instante o en minutos. Hoy aprendes los algoritmos básicos para consultar y procesar datos, y una forma elegante de pensar: la recursividad.

### 1.2 Índice

1. Ciclos anidados.
2. Procesamiento acumulativo: totales, promedios, máximos y mínimos.
3. Algoritmos de búsqueda y ordenamiento.
4. Recursividad.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Implementar** funciones probadas de búsqueda, ordenamiento y procesamiento acumulativo, y **resolver** un algoritmo recursivo guiado, comparándolo con su versión iterativa.

### 1.4 Producto de sesión

Funciones `Estadisticas`, `Busqueda`, `Ordenamiento` y `Recursividad`, cada una con sus pruebas ejecutadas, y la comparación de tiempos entre iteración y recursividad.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Revisar el portafolio de S7 y repasar el uso de arreglos y funciones. | Guías de las sesiones 4 y 6 y esta guía. |
| Clase presencial | El docente escribe en vivo las pruebas y los algoritmos; cada estudiante los replica y los adapta a los datos de su proyecto. | Pasos 3.1 a 3.7 de esta guía. |
| Evaluación formativa | Revisión de las pruebas en verde. La evidencia se completa fuera del aula. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: buscar una aguja entre cincuenta mil productos

Un mayorista tenía un catálogo de cincuenta mil productos y buscaba cada código revisándolos uno por uno. Cada consulta tardaba varios segundos y la cola del mostrador crecía. Al ordenar el catálogo y usar búsqueda binaria, la misma consulta pasó a requerir unas dieciséis comparaciones.

**Preguntas de análisis**

**Activación de conocimientos previos**

1. ¿Cómo buscas una palabra en un diccionario impreso: de la primera página a la última o abriendo por el medio?
2. ¿Qué crees que cambia si el catálogo tiene diez veces más productos?

**Comprensión**

1. ¿Por qué la búsqueda binaria exige datos ordenados?
2. ¿Qué dos partes tiene toda función recursiva y qué ocurre si falta una?

### 1.7 Ubicación en el curso

- Unidad: U2 - Estructuras repetitivas y operaciones algorítmicas.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Portafolio de Soluciones Modulares y Procesamiento Iterativo de Datos.
- Avance del producto en esta sesión: funciones probadas de búsqueda, ordenamiento y procesamiento acumulativo.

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
    class N8 today;
```

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 2. Ciclo externo y ciclo interno**

```mermaid
flowchart TB
    A["Ciclo externo: fila 1"] --> B["Ciclo interno completo: columnas 1..1"]
    B --> C["Ciclo externo: fila 2"] --> D["Ciclo interno completo: columnas 1..2"]
    D --> E["Ciclo externo: fila 3"] --> F["..."]
```

Lectura del diagrama: por **cada** vuelta del ciclo externo, el ciclo interno se ejecuta **completo**. Si el externo da 4 vueltas y el interno 5, el cuerpo se ejecuta 20 veces. Esta idea sirve también para entender el costo de los algoritmos de ordenamiento.

### 2.2 Ciclos anidados

Un **ciclo anidado** es un ciclo dentro de otro. El externo controla las filas y el interno las columnas de cada fila; por eso se usan para tablas, patrones y para comparar cada elemento con los demás.

**`Anidados.java`**

```java
public class Anidados {
    public static void main(String[] args) {
        int n = 4;

        System.out.println("Triángulo:");
        for (int fila = 1; fila <= n; fila++) {          // ciclo externo: filas
            for (int col = 1; col <= fila; col++) {      // ciclo interno: columnas de esa fila
                System.out.print("* ");
            }
            System.out.println();
        }

        System.out.println("Tablas del 1 al 3:");
        for (int tabla = 1; tabla <= 3; tabla++) {
            for (int i = 1; i <= 5; i++) {
                System.out.print((tabla * i) + "\t");
            }
            System.out.println();
        }
    }
}
```

Salida esperada:

```text
Triángulo:
* 
* * 
* * * 
* * * * 
Tablas del 1 al 3:
1    2    3    4    5    
2    4    6    8    10    
3    6    9    12    15    
```

### 2.3 Procesamiento acumulativo

El **procesamiento acumulativo** recorre un conjunto de datos y va acumulando un resultado: el total, el promedio, el mayor o el menor. Se programa como funciones que reciben el arreglo y devuelven el valor, para poder probarlas.

**Tabla 2. Funciones de procesamiento acumulativo**

| Función | Idea | Valor inicial |
|---|---|---|
| `suma` | Acumular cada dato | `0` |
| `promedio` | Suma dividida entre la cantidad | Cuidado con el arreglo vacío |
| `maximo` | Guardar el mayor visto hasta ahora | El primer elemento, no `0` |
| `minimo` | Guardar el menor visto hasta ahora | El primer elemento, no `0` |

**`Estadisticas.java`**

```java
public class Estadisticas {

    public static double suma(double[] datos) {
        double total = 0;
        for (double d : datos) {
            total += d;
        }
        return total;
    }

    public static double promedio(double[] datos) {
        if (datos.length == 0) {
            return 0;
        }
        return suma(datos) / datos.length;
    }

    public static double maximo(double[] datos) {
        double mayor = datos[0];
        for (int i = 1; i < datos.length; i++) {
            if (datos[i] > mayor) {
                mayor = datos[i];
            }
        }
        return mayor;
    }

    public static double minimo(double[] datos) {
        double menor = datos[0];
        for (int i = 1; i < datos.length; i++) {
            if (datos[i] < menor) {
                menor = datos[i];
            }
        }
        return menor;
    }
}
```

**Error frecuente:** iniciar el máximo en `0`. Si todos los precios fueran negativos, el resultado sería incorrecto; inicia en el primer elemento.

### 2.4 Búsqueda

**Buscar** es hallar la posición de un dato dentro de un arreglo, o saber que no está. Dos algoritmos básicos:

**Tabla 3. Búsqueda lineal frente a búsqueda binaria**

| | Lineal | Binaria |
|---|---|---|
| Idea | Revisar uno por uno | Mirar el medio y descartar la mitad que no sirve |
| Requisito | Ninguno | El arreglo debe estar **ordenado** |
| Pasos en el peor caso con 1000 datos | 1000 | Unos 10 |
| Cuándo usarla | Pocos datos o datos sin orden | Muchos datos ya ordenados |

**`Busqueda.java`**

```java
public class Busqueda {

    // Búsqueda lineal: revisa uno por uno. Sirve con datos en cualquier orden.
    public static int buscarLineal(int[] datos, int objetivo) {
        for (int i = 0; i < datos.length; i++) {
            if (datos[i] == objetivo) {
                return i;
            }
        }
        return -1;
    }

    // Búsqueda binaria: exige el arreglo ORDENADO. Descarta la mitad en cada paso.
    public static int buscarBinaria(int[] datos, int objetivo) {
        int bajo = 0;
        int alto = datos.length - 1;
        while (bajo <= alto) {
            int medio = (bajo + alto) / 2;
            if (datos[medio] == objetivo) {
                return medio;
            } else if (datos[medio] < objetivo) {
                bajo = medio + 1;
            } else {
                alto = medio - 1;
            }
        }
        return -1;
    }
}
```

### 2.5 Ordenamiento

**Ordenar** es reordenar los elementos de un arreglo según un criterio. Para entender cómo piensa un algoritmo se programan dos clásicos; en una aplicación real se usa `Arrays.sort`, que es mucho más rápido.

**Tabla 4. Algoritmos de ordenamiento de la sesión**

| Algoritmo | Idea | Pasos aproximados con `n` datos |
|---|---|---|
| Burbuja | Compara pares vecinos y los intercambia; el mayor "sube" | `n × n` |
| Selección | Busca el menor de lo que falta y lo coloca en su lugar | `n × n` |
| `Arrays.sort` de Java | Algoritmo optimizado de la biblioteca | `n × log n` |

**`Ordenamiento.java`**

```java
public class Ordenamiento {

    // Burbuja: compara pares vecinos y los intercambia; el mayor "sube" al final.
    public static void burbuja(int[] datos) {
        for (int pasada = 0; pasada < datos.length - 1; pasada++) {
            boolean huboCambio = false;
            for (int j = 0; j < datos.length - 1 - pasada; j++) {
                if (datos[j] > datos[j + 1]) {
                    int temporal = datos[j];
                    datos[j] = datos[j + 1];
                    datos[j + 1] = temporal;
                    huboCambio = true;
                }
            }
            if (!huboCambio) {
                return;          // ya estaba ordenado
            }
        }
    }

    // Selección: en cada pasada busca el menor de lo que falta y lo coloca en su posición.
    public static void seleccion(int[] datos) {
        for (int i = 0; i < datos.length - 1; i++) {
            int posMenor = i;
            for (int j = i + 1; j < datos.length; j++) {
                if (datos[j] < datos[posMenor]) {
                    posMenor = j;
                }
            }
            int temporal = datos[i];
            datos[i] = datos[posMenor];
            datos[posMenor] = temporal;
        }
    }
}
```

Para ver cómo trabaja cada algoritmo paso a paso, usa el [laboratorio de métodos de ordenamiento](../assets/lab-ordenamiento/index.html), con animaciones, comparación de operaciones y los algoritmos en Java.

### 2.6 Recursividad

La **recursividad** es una técnica en la que una función se llama a sí misma para resolver un problema dividiéndolo en uno más pequeño del mismo tipo.

**Tabla 5. Partes de una función recursiva**

| Parte | Qué es | Ejemplo en `factorial` |
|---|---|---|
| Caso base | La condición que detiene la recursión | `n <= 1` devuelve `1` |
| Llamada recursiva | La función se llama con un problema más pequeño | `n * factorial(n - 1)` |

Cada llamada queda en espera en la **pila de llamadas** hasta que la siguiente le devuelve su resultado: `factorial(4)` espera a `factorial(3)`, que espera a `factorial(2)`, y así hasta el caso base.

**Tabla 6. Iteración frente a recursividad**

| | Iteración | Recursividad |
|---|---|---|
| Cómo repite | `for`, `while` | La función se llama a sí misma |
| Cuándo para | La condición del ciclo es falsa | Se llega al caso base |
| Memoria | Constante | Cada llamada ocupa espacio en la pila |
| Conviene si | Importa la eficiencia | El problema se define a sí mismo |

**`Recursividad.java`**

```java
public class Recursividad {

    public static long factorial(int n) {
        if (n <= 1) {                       // caso base
            return 1;
        }
        return n * factorial(n - 1);        // llamada recursiva con un problema más pequeño
    }

    public static int sumaHasta(int n) {
        if (n == 0) {
            return 0;
        }
        return n + sumaHasta(n - 1);
    }

    public static int potencia(int base, int exponente) {
        if (exponente == 0) {
            return 1;
        }
        return base * potencia(base, exponente - 1);
    }

    public static int sumaDigitos(int n) {
        if (n < 10) {
            return n;
        }
        return n % 10 + sumaDigitos(n / 10);
    }

    public static int mcd(int a, int b) {
        if (b == 0) {
            return a;
        }
        return mcd(b, a % b);
    }

    public static int fibonacciRec(int n) {
        if (n <= 1) {
            return n;
        }
        return fibonacciRec(n - 1) + fibonacciRec(n - 2);
    }

    public static long fibonacciIter(int n) {
        long anterior = 0;
        long actual = 1;
        for (int i = 0; i < n; i++) {
            long siguiente = anterior + actual;
            anterior = actual;
            actual = siguiente;
        }
        return anterior;
    }
}
```

**Errores comunes:** olvidar el caso base (Java lanza `StackOverflowError`), un caso base inalcanzable (`n - 2` nunca llega a `0` si `n` es impar) o no reducir el problema. Regla de oro: cada llamada recursiva debe acercarse al caso base.

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** implementación de funciones probadas de búsqueda, ordenamiento y estadística, y de un algoritmo recursivo guiado (Producto de la sesión en 1.4).

**Propósito de la actividad:** construir las herramientas algorítmicas que tu aplicación usará para consultar y procesar sus datos.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: una necesidad, poco código y una prueba. Cada paso indica su modo: **en vivo** (el docente escribe y tú escribes a la par) o **replica** (lo escribes tú, con la guía). Todas las funciones se prueban con la clase `Pruebas` de S4. Compila los archivos de cada paso juntos: `javac -d out *.java`.

**Actividades para realizar:**

- **3.1** Recorrer con ciclos anidados.
- **3.2** Calcular totales, promedios, máximos y mínimos.
- **3.3** Buscar un dato.
- **3.4** Ordenar un arreglo.
- **3.5** Resolver con recursividad.
- **3.6** Comparar la iteración y la recursividad.
- **3.7** Documentar y subir el avance.

### 3.1 Recorrer con ciclos anidados

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** dibujar patrones y tablas, y entender el costo de un ciclo dentro de otro. Ejecuta `Anidados.java` (2.2) y modifica `n` a `6`. Después escribe un cuadrado hueco de asteriscos, usando un `if` dentro del ciclo interno para decidir si se escribe `*` o un espacio.

**Producto del paso:** el triángulo y el cuadrado hueco de tamaño `5`.

### 3.2 Calcular totales, promedios, máximos y mínimos

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** estadística de los precios del `market`. Las funciones de `Estadisticas.java` (2.3) se prueban con una clase de pruebas:

**`EstadisticasTest.java`**

```java
public class EstadisticasTest {
    public static void main(String[] args) {
        double[] precios = {180.50, 45.00, 8.90, 22.50, 12.00};

        Pruebas.verificarDecimal("suma", 268.9, Estadisticas.suma(precios));
        Pruebas.verificarDecimal("promedio", 53.78, Estadisticas.promedio(precios));
        Pruebas.verificarDecimal("máximo", 180.50, Estadisticas.maximo(precios));
        Pruebas.verificarDecimal("mínimo", 8.90, Estadisticas.minimo(precios));

        double[] uno = {7};
        Pruebas.verificarDecimal("un solo elemento: máximo", 7, Estadisticas.maximo(uno));
        Pruebas.verificarDecimal("un solo elemento: mínimo", 7, Estadisticas.minimo(uno));

        double[] vacio = {};
        Pruebas.verificarDecimal("arreglo vacío: promedio", 0, Estadisticas.promedio(vacio));

        Pruebas.resumen();
    }
}
```

```powershell
javac -d out Pruebas.java Estadisticas.java EstadisticasTest.java
java -cp out EstadisticasTest
```

Salida esperada:

```text
OK    suma
OK    promedio
OK    máximo
OK    mínimo
OK    un solo elemento: máximo
OK    un solo elemento: mínimo
OK    arreglo vacío: promedio
7 de 7 pruebas correctas
```

**Producto del paso:** las siete pruebas correctas.

**Error frecuente:** `ArrayIndexOutOfBoundsException` al pedir el máximo de un arreglo vacío. `maximo` y `minimo` suponen que hay al menos un elemento: quien las llama debe comprobarlo.

### 3.3 Buscar un dato

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** hallar un producto por su código. Se escriben **primero** las pruebas, con los casos normales, los extremos y el que no existe.

**`BusquedaTest.java`**

```java
public class BusquedaTest {
    public static void main(String[] args) {
        int[] codigos = {10, 20, 30, 40, 50, 60, 70};

        Pruebas.verificar("lineal encuentra el 40", 3, Busqueda.buscarLineal(codigos, 40));
        Pruebas.verificar("lineal encuentra el primero", 0, Busqueda.buscarLineal(codigos, 10));
        Pruebas.verificar("lineal encuentra el último", 6, Busqueda.buscarLineal(codigos, 70));
        Pruebas.verificar("lineal no encuentra el 35", -1, Busqueda.buscarLineal(codigos, 35));

        Pruebas.verificar("binaria encuentra el 40", 3, Busqueda.buscarBinaria(codigos, 40));
        Pruebas.verificar("binaria encuentra el primero", 0, Busqueda.buscarBinaria(codigos, 10));
        Pruebas.verificar("binaria encuentra el último", 6, Busqueda.buscarBinaria(codigos, 70));
        Pruebas.verificar("binaria no encuentra el 35", -1, Busqueda.buscarBinaria(codigos, 35));
        Pruebas.verificar("binaria en arreglo vacío", -1, Busqueda.buscarBinaria(new int[0], 5));

        Pruebas.resumen();
    }
}
```

```powershell
javac -d out Pruebas.java Busqueda.java BusquedaTest.java
java -cp out BusquedaTest
```

Salida esperada:

```text
OK    lineal encuentra el 40
OK    lineal encuentra el primero
OK    lineal encuentra el último
OK    lineal no encuentra el 35
OK    binaria encuentra el 40
OK    binaria encuentra el primero
OK    binaria encuentra el último
OK    binaria no encuentra el 35
OK    binaria en arreglo vacío
9 de 9 pruebas correctas
```

**Producto del paso:** las nueve pruebas correctas.

**Error frecuente:** usar la búsqueda binaria en un arreglo desordenado devuelve `-1` aunque el dato exista. Si no estás seguro de que está ordenado, usa la lineal.

### 3.4 Ordenar un arreglo

**Modo: replica.** Lo escribes tú, con la guía; el docente acompaña.

**Necesidad:** mostrar los productos de menor a mayor precio. Para comprobar tus algoritmos se usa `Arrays.sort` como referencia: si tu resultado coincide en seis casos distintos (desordenado, ya ordenado, invertido, con repetidos, de un elemento y vacío), tu algoritmo es correcto.

**`OrdenamientoTest.java`**

```java
import java.util.Arrays;

public class OrdenamientoTest {
    public static void main(String[] args) {
        int[][] casos = {
            {5, 2, 9, 1, 7},
            {1, 2, 3, 4},
            {9, 8, 7, 6, 5},
            {3, 1, 3, 2, 1},
            {42},
            {}
        };
        for (int[] caso : casos) {
            int[] esperado = caso.clone();
            Arrays.sort(esperado);                 // referencia: el ordenamiento de Java

            int[] a = caso.clone();
            Ordenamiento.burbuja(a);
            Pruebas.verificar("burbuja " + Arrays.toString(caso), Arrays.toString(esperado), Arrays.toString(a));

            int[] b = caso.clone();
            Ordenamiento.seleccion(b);
            Pruebas.verificar("selección " + Arrays.toString(caso), Arrays.toString(esperado), Arrays.toString(b));
        }
        Pruebas.resumen();
    }
}
```

```powershell
javac -d out Pruebas.java Ordenamiento.java OrdenamientoTest.java
java -cp out OrdenamientoTest
```

Salida esperada:

```text
OK    burbuja [5, 2, 9, 1, 7]
OK    selección [5, 2, 9, 1, 7]
   ...
12 de 12 pruebas correctas
```

**Producto del paso:** las 12 pruebas correctas.

### 3.5 Resolver con recursividad

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** escribir funciones cuyo enunciado se define a sí mismo. Se sigue siempre el mismo método: 1) encuentra el caso más simple, 2) reduce el problema, 3) escribe la llamada, 4) pruébala a mano. Ejemplo con `potencia(2, 3)`:

```text
potencia(2, 3) = 2 × potencia(2, 2)
               = 2 × 2 × potencia(2, 1)
               = 2 × 2 × 2 × potencia(2, 0)
               = 2 × 2 × 2 × 1 = 8
```

**`RecursividadTest.java`**

```java
public class RecursividadTest {
    public static void main(String[] args) {
        Pruebas.verificar("factorial(5)", 120L, Recursividad.factorial(5));
        Pruebas.verificar("factorial(0)", 1L, Recursividad.factorial(0));
        Pruebas.verificar("sumaHasta(4)", 10, Recursividad.sumaHasta(4));
        Pruebas.verificar("potencia(2, 3)", 8, Recursividad.potencia(2, 3));
        Pruebas.verificar("potencia(5, 0)", 1, Recursividad.potencia(5, 0));
        Pruebas.verificar("sumaDigitos(1234)", 10, Recursividad.sumaDigitos(1234));
        Pruebas.verificar("mcd(48, 18)", 6, Recursividad.mcd(48, 18));
        Pruebas.verificar("fibonacciRec(10)", 55, Recursividad.fibonacciRec(10));
        Pruebas.verificar("iterativo y recursivo coinciden", (long) Recursividad.fibonacciRec(20), Recursividad.fibonacciIter(20));
        Pruebas.resumen();
    }
}
```

Salida esperada:

```text
OK    factorial(5)
OK    factorial(0)
OK    sumaHasta(4)
OK    potencia(2, 3)
OK    potencia(5, 0)
OK    sumaDigitos(1234)
OK    mcd(48, 18)
OK    fibonacciRec(10)
OK    iterativo y recursivo coinciden
9 de 9 pruebas correctas
```

**Producto del paso:** las nueve pruebas correctas y la traza a mano de `sumaDigitos(1234)`.

### 3.6 Comparar la iteración y la recursividad

**Modo: en vivo.** El docente escribe y tú escribes a la par.

**Necesidad:** comprobar que una solución recursiva elegante puede ser lenta. La recursión doble de Fibonacci recalcula los mismos valores muchas veces: con `n = 35` hace casi treinta millones de llamadas.

**`CompararFibonacci.java`**

```java
public class CompararFibonacci {
    public static void main(String[] args) {
        int n = 35;

        long inicio = System.nanoTime();
        int recursivo = Recursividad.fibonacciRec(n);
        long msRecursivo = (System.nanoTime() - inicio) / 1_000_000;

        inicio = System.nanoTime();
        long iterativo = Recursividad.fibonacciIter(n);
        long msIterativo = (System.nanoTime() - inicio) / 1_000_000;

        System.out.println("fib(" + n + ") recursivo = " + recursivo + " en " + msRecursivo + " ms");
        System.out.println("fib(" + n + ") iterativo = " + iterativo + " en " + msIterativo + " ms");
    }
}
```

Ejecútalo en tu equipo. Los tiempos dependen de tu computadora, pero el recursivo es muchísimo más lento que el iterativo.

**Producto del paso:** tus dos tiempos y una explicación, en tus palabras, de por qué difieren.

**Reto para quien termina antes** (elige uno; no está resuelto en la guía):

1. Escribe `invertir(String)` de forma recursiva con `charAt(0)` y `substring(1)`.
2. Ordena una matriz de productos por precio, moviendo también sus nombres.
3. Cuenta cuántas comparaciones hace la burbuja con 10, 100 y 1000 datos aleatorios.

### 3.7 Documentar y subir el avance

Guarda los archivos en `portafolio/u2/nivel2-intermedio/`, con un `README.md` que explique cómo compilar y ejecutar las pruebas.

```powershell
git add .
git commit -m "S8: anidados, estadistica, busqueda, ordenamiento y recursividad"
git tag s08
git push origin main --tags
```

**Producto del paso:** portafolio actualizado con la etiqueta `s08`.

**Evidencia de aprendizaje:** funciones de estadística, búsqueda y ordenamiento con sus pruebas en verde, una función recursiva probada y la comparación de tiempos entre iteración y recursividad.

## 4. Crea: actividad autónoma

Tiempo: 3h fuera del aula.

### 4.1 Actividad

Agrega a tu portafolio un módulo `Algoritmos` con **funciones probadas** para **tu proyecto**: al menos una de estadística (por ejemplo, total de ventas o precio promedio), una de búsqueda (por código) y un ordenamiento (por precio o por nombre). Entrega el código, las pruebas con casos normales, de borde e inválidos, y la salida de su ejecución.

Además, resuelve **tres ejercicios** del banco siguiente. Uno de ellos debe ser recursivo y probado, y otro, iterativo y recursivo con una comparación.

**Tabla 7. Banco de ejercicios de la sesión**

| N.º | Ejercicio | Tipo |
|---|---|---|
| 1 | Cuenta regresiva `imprimirRegresivo(n)` sin ciclos | Recursivo |
| 2 | Suma de los dígitos de un número | Recursivo |
| 3 | Contar los dígitos de un número | Recursivo |
| 4 | Invertir una cadena con `charAt` y `substring` | Recursivo |
| 5 | Máximo común divisor por Euclides | Recursivo |
| 6 | Potencia manual con un ciclo y con recursión | Comparación |
| 7 | Rombo de asteriscos | Ciclos anidados |
| 8 | Todas las tablas de multiplicar del 1 al 10 | Ciclos anidados |
| 9 | Desglose de billetes de un monto en denominaciones | Arreglo y ciclo |

### 4.2 Propósito

Demostrar que puedes construir y probar funciones algorítmicas sobre los datos de tu propio proyecto.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de ciclo del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S08_ApellidoNombre.pdf
```

Cada captura de pantalla del informe debe mostrar, sin recortar, el reloj del sistema (fecha y hora) y tu usuario o foto de perfil (Windows, VS Code o navegador) visibles en pantalla.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas o salidas de consola con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿En qué situación elegirías una búsqueda lineal aunque exista la binaria? ¿Y una solución iterativa aunque exista la recursiva?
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
- El módulo tiene funciones de estadística, búsqueda y ordenamiento con pruebas en verde.
- Cada función se prueba con casos normales, de borde e inválidos.
- Una función recursiva está probada y con su traza a mano.
- Se compara una solución iterativa y una recursiva.
- Las funciones trabajan con los datos del proyecto del estudiante.
- Cada captura muestra reloj y usuario o perfil; las fechas son coherentes con los commits de GitHub.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Por qué elegiste esa búsqueda para tus datos?
2. ¿Qué pasa si aplicas búsqueda binaria a datos sin ordenar?
3. ¿Cuál es el caso base de tu función recursiva y cómo sabes que se alcanza?
4. ¿Qué algoritmo de ordenamiento usaste y qué costo tiene?
5. Cambia en vivo un dato de prueba y predice qué prueba fallaría.

### 4.6 Rúbrica de evaluación

**Tabla 8. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Procesamiento acumulativo* | 25 | Totales, promedios, máximos y mínimos correctos, con valores iniciales seguros y casos límite. | Resultados correctos con un caso límite sin probar. | Resultados correctos solo con datos normales. | Los resultados son incorrectos. | |
| 2. Búsqueda y ordenamiento* | 25 | Algoritmos correctos y probados, con la elección de búsqueda justificada. | Algoritmos correctos con una justificación parcial. | Algoritmos que fallan en algún caso. | No implementa los algoritmos. | |
| 3. Recursividad* | 25 | Función recursiva con caso base alcanzable, traza a mano y comparación con la iterativa. | Función correcta con traza o comparación parcial. | Función recursiva con caso base inadecuado. | No resuelve el algoritmo recursivo. | |
| 4. Pruebas y proyecto propio* | 25 | Pruebas completas ejecutadas sobre funciones del proyecto. | Pruebas correctas con casos parciales. | Pruebas que solo cubren casos normales. | No hay pruebas. | |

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

**Resumen breve:** construiste funciones probadas para totales, búsqueda y ordenamiento, resolviste algoritmos de forma recursiva y comparaste su costo con la solución iterativa.

**Dinámica participativa:** en una ronda, cada estudiante dice qué algoritmo le costó más y por qué.

**Metacognición:** ¿cómo decides entre una solución simple y una más rápida?

**Proyección:** en S9 usarás estas herramientas para consultar, actualizar y eliminar los productos de tu inventario.

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/
- Condori Coaquira, A. R. (2026). *Java Programming: recursividad* [Diapositivas del curso]. Universidad Peruana Unión.
- Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2022). *Introduction to algorithms* (4.ª ed.). The MIT Press.

