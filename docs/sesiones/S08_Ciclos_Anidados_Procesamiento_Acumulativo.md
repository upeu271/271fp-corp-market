# S8 - Ciclos anidados y procesamiento acumulativo

Semana 8: 25/04/2027 - 01/05/2027 · HAA: 2.5 h

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Cuando una tienda tiene cinco productos, cualquier forma de buscarlos sirve. Con cincuenta mil, la forma de buscar y ordenar decide si la respuesta llega en un instante o en minutos. Hoy implementas algoritmos de búsqueda y un ordenamiento básico, y calculas totales, promedios, máximos y mínimos, comparando distintos enfoques iterativos con casos de entrada representativos.

### 1.2 Índice

1. Ciclos anidados.
2. Procesamiento acumulativo: totales, promedios, máximos y mínimos.
3. Algoritmos de búsqueda.
4. Algoritmos básicos de ordenamiento.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Implementar** métodos auxiliares para realizar búsquedas y un ordenamiento básico, **calcular** totales, promedios, máximos y mínimos, y **comparar** resultados de distintos enfoques iterativos con casos representativos.

### 1.4 Producto de sesión

Programas `Anidados`, `Estadisticas`, `Busqueda`, `Ordenamiento`, `VerificacionIterativa` y `CompararEnfoques`, con sus ejecuciones comprobadas en consola con casos válidos, de borde e inválidos.

### 1.5 Metodología

Se articulan las estrategias del apartado VI del sílabo: **Aprendizaje Basado en Problemas (ABP)**, **Estudios de caso**, **Proyectos**, **Desarrollo incremental y verificación manual**, **Desarrollo guiado por especificaciones** y **Aprendizaje servicio**, con el portafolio orientado a un beneficiario real y una reflexión sobre el impacto y la responsabilidad social.

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Revisar el portafolio de S6 y S7 y repasar el uso de ciclos y arreglos. | Guías de las sesiones 6 y 7 y esta guía. |
| Clase presencial | Bajo **Aprendizaje Basado en Problemas (ABP)** y **Desarrollo incremental y verificación manual**, el docente escribe en vivo los algoritmos; cada estudiante los replica y los adapta a los datos de su proyecto. Se aplica **Desarrollo guiado por especificaciones** al definir primero la entrada, la salida esperada y los casos de comprobación. | Pasos 3.1 a 3.6 de esta guía. |
| Evaluación formativa | Revisión de las ejecuciones en consola frente a los casos representativos. La evidencia se completa fuera del aula. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: buscar una aguja entre cincuenta mil productos

Un mayorista tenía un catálogo de cincuenta mil productos y buscaba cada código revisándolos uno por uno. Cada consulta tardaba varios segundos y la cola del mostrador crecía. Al ordenar el catálogo y usar búsqueda binaria, la misma consulta pasó a requerir unas dieciséis comparaciones.

**Activación de conocimientos previos**

¿Cómo buscas una palabra en un diccionario impreso: página por página o abriendo por el medio?

**Comprensión**

¿Por qué el mayorista tuvo que ordenar el catálogo antes de usar la búsqueda binaria?

### 1.7 Ubicación en el curso

- Unidad: U2 - Estructuras repetitivas y operaciones algorítmicas.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Portafolio de Soluciones Modulares y Procesamiento Iterativo de Datos.
- Avance del producto en esta sesión: algoritmos de búsqueda, ordenamiento básico y procesamiento acumulativo en el nivel intermedio.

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

El **procesamiento acumulativo** recorre un conjunto de datos y va acumulando un resultado: el total, el promedio, el mayor o el menor. Se programa como métodos auxiliares que reciben el arreglo y devuelven el valor, para poder verificarlos por separado con casos representativos.

**Tabla 2. Métodos de procesamiento acumulativo**

| Método | Idea | Valor inicial |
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

**Error frecuente:** iniciar el máximo en `0`. Si todos los precios fueran negativos, el resultado sería incorrecto; inicia en el primer elemento. Además, `maximo` y `minimo` suponen al menos un elemento: quien las llama debe comprobar que el arreglo no esté vacío.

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
| Burbuja | Compara pares vecinos y los intercambia; el mayor «sube» | `n × n` |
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

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** implementar métodos auxiliares para realizar búsquedas y un ordenamiento básico, y calcular totales, promedios, máximos y mínimos (Producto de la sesión en 1.4).

**Propósito de la actividad:** construir las herramientas algorítmicas que tu aplicación usará para consultar y procesar sus datos.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: una necesidad, poco código y una verificación manual en consola con casos de entrada representativos (válidos, inválidos y de borde). Compila los archivos de cada paso juntos: `javac -d out *.java`.

**Actividades para realizar:**

- **3.1** Recorrer con ciclos anidados.
- **3.2** Calcular totales, promedios, máximos y mínimos.
- **3.3** Buscar un dato.
- **3.4** Ordenar un arreglo.
- **3.5** Comparar enfoques iterativos.
- **3.6** Documentar y subir el avance.

### 3.1 Recorrer con ciclos anidados

**Necesidad:** dibujar patrones y tablas, y entender el costo de un ciclo dentro de otro. Ejecuta `Anidados.java` (2.2) y modifica `n` a `6`. Después escribe un cuadrado hueco de asteriscos, usando un `if` dentro del ciclo interno para decidir si se escribe `*` o un espacio.

**Producto del paso:** el triángulo y el cuadrado hueco de tamaño `5`.

### 3.2 Calcular totales, promedios, máximos y mínimos

**Necesidad:** estadística de los precios del `market`. Ejecuta `VerificacionIterativa.java` (3.2) y comprueba cada salida a mano.

**`VerificacionIterativa.java`**

```java
import java.util.Locale;

public class VerificacionIterativa {
    public static void main(String[] args) {
        Locale.setDefault(Locale.US);
        double[] precios = {180.50, 45.00, 8.90, 22.50, 12.00};

        System.out.printf("Suma    : %.2f%n", Estadisticas.suma(precios));
        System.out.printf("Promedio: %.2f%n", Estadisticas.promedio(precios));
        System.out.printf("Máximo  : %.2f%n", Estadisticas.maximo(precios));
        System.out.printf("Mínimo  : %.2f%n", Estadisticas.minimo(precios));

        double[] uno = {7};
        System.out.println("Un solo elemento -> máximo: " + Estadisticas.maximo(uno)
                + ", mínimo: " + Estadisticas.minimo(uno));
        System.out.println("Arreglo vacío -> promedio: " + Estadisticas.promedio(new double[0]));
    }
}
```

Salida esperada:

```text
Suma    : 268.90
Promedio: 53.78
Máximo  : 180.50
Mínimo  : 8.90
Un solo elemento -> máximo: 7.0, mínimo: 7.0
Arreglo vacío -> promedio: 0.0
```

**Producto del paso:** la salida verificada con los cálculos manuales, incluidos el caso de un solo elemento y el arreglo vacío.

### 3.3 Buscar un dato

**Necesidad:** hallar un producto por su código. Compara la búsqueda lineal y la binaria con casos normales, extremos y un dato inexistente.

**`VerificacionBusqueda.java`**

```java
public class VerificacionBusqueda {
    public static void main(String[] args) {
        int[] codigos = {10, 20, 30, 40, 50, 60, 70};

        System.out.println("Lineal busca 40 (esperado 3): " + Busqueda.buscarLineal(codigos, 40));
        System.out.println("Lineal busca 70 (esperado 6): " + Busqueda.buscarLineal(codigos, 70));
        System.out.println("Lineal busca 35 (esperado -1): " + Busqueda.buscarLineal(codigos, 35));
        System.out.println("Binaria busca 40 (esperado 3): " + Busqueda.buscarBinaria(codigos, 40));
        System.out.println("Binaria busca 10 (esperado 0): " + Busqueda.buscarBinaria(codigos, 10));
        System.out.println("Binaria busca 35 (esperado -1): " + Busqueda.buscarBinaria(codigos, 35));
        System.out.println("Binaria en vacío (esperado -1): " + Busqueda.buscarBinaria(new int[0], 5));
    }
}
```

**Producto del paso:** la ejecución con los siete casos y la explicación de por qué la búsqueda binaria requiere datos ordenados.

**Error frecuente:** usar la búsqueda binaria en un arreglo desordenado devuelve `-1` aunque el dato exista. Si no estás seguro de que está ordenado, usa la lineal.

### 3.4 Ordenar un arreglo

**Necesidad:** mostrar los productos de menor a mayor precio. Para comprobar tu algoritmo se usa `Arrays.sort` como referencia en seis casos: desordenado, ya ordenado, invertido, con repetidos, de un elemento y vacío.

**`VerificacionOrdenamiento.java`**

```java
import java.util.Arrays;

public class VerificacionOrdenamiento {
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

            int[] burbuja = caso.clone();
            Ordenamiento.burbuja(burbuja);
            System.out.println("burbuja   " + Arrays.toString(caso)
                    + " -> " + (Arrays.equals(esperado, burbuja) ? "OK" : "FALLA"));

            int[] seleccion = caso.clone();
            Ordenamiento.seleccion(seleccion);
            System.out.println("selección " + Arrays.toString(caso)
                    + " -> " + (Arrays.equals(esperado, seleccion) ? "OK" : "FALLA"));
        }
    }
}
```

**Producto del paso:** las doce comparaciones «OK» y la decisión de qué algoritmo básico de ordenamiento integrarás en tu proyecto.

### 3.5 Comparar enfoques iterativos

**Necesidad:** comprobar con números que un enfoque iterativo puede hacer menos trabajo que otro. Se cuentan las comparaciones de la búsqueda lineal y de la binaria sobre un arreglo ordenado.

**`CompararEnfoques.java`**

```java
public class CompararEnfoques {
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
        int[] datos = new int[1000];
        for (int i = 0; i < datos.length; i++) {
            datos[i] = i * 2;       // pares, ordenados
        }
        int ausente = -1;           // peor caso: el dato no existe
        System.out.println("Lineal (dato ausente): " + comparacionesLineal(datos, ausente) + " comparaciones");
        System.out.println("Binaria (dato ausente): " + comparacionesBinaria(datos, ausente) + " comparaciones");
    }
}
```

**Producto del paso:** el conteo de comparaciones de ambos enfoques y una frase que explique cuándo conviene cada uno.

**Reto para quien termina antes** (elige uno; no está resuelto en la guía):

1. Cuenta cuántas comparaciones hace la burbuja con 10, 100 y 1000 datos aleatorios.
2. Ordena una matriz de productos por precio, moviendo también sus nombres.
3. Calcula el total de cada fila y de cada columna de una tabla de ventas con ciclos anidados.

### 3.6 Documentar y subir el avance

Guarda los archivos en `portafolio/u2/nivel2-intermedio/`, con un `README.md` que explique cómo compilar y ejecutar cada verificación.

```powershell
git add .
git commit -m "S8: ciclos anidados, procesamiento acumulativo, busqueda y ordenamiento"
git tag s08
git push origin main --tags
```

**Producto del paso:** portafolio actualizado con la etiqueta `s08`.

**Evidencia de aprendizaje:** métodos de estadística, búsqueda y ordenamiento verificados en consola, y la comparación de dos enfoques iterativos con casos representativos.

## 4. Crea: actividad autónoma

Tiempo: 2 h 30 min fuera del aula (HAA 2.5 h).

### 4.1 Actividad

Comparar los resultados de distintos enfoques iterativos y comprobarlos con casos de entrada representativos.

Agrega a tu portafolio un módulo `Algoritmos` para **tu proyecto**: al menos uno de procesamiento acumulativo (total, promedio, máximo y mínimo), uno de búsqueda y un algoritmo básico de ordenamiento. Compara dos enfoques iterativos (por ejemplo, búsqueda lineal frente a binaria, o burbuja frente a selección) y documenta la ejecución con casos normales, de borde e inválidos.

Además, resuelve **dos ejercicios** del banco siguiente.

**Tabla 5. Banco de ejercicios de ciclos anidados y procesamiento**

| N.º | Ejercicio | Idea clave |
|---|---|---|
| 1 | Rombo de asteriscos | Ciclos anidados con dos condiciones |
| 2 | Todas las tablas de multiplicar del 1 al 10 | Ciclo externo por tabla, interno por factor |
| 3 | Desglose de billetes de un monto en denominaciones | Arreglo y ciclo |
| 4 | Totales por fila y por columna de una matriz de ventas | Recorrido anidado |
| 5 | Suma separada de pares e impares de `N` datos | Dos acumuladores |
| 6 | Conteo de coincidencias entre dos listas | Comparación anidada |

### 4.2 Propósito

Demostrar que puedes implementar y comparar enfoques iterativos sobre los datos de tu propio proyecto, verificando los resultados con casos representativos.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de ciclo del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S08_ApellidoNombre.pdf
```

Cada captura o salida de consola del informe debe mostrar los casos de entrada y los resultados obtenidos, sin recortar la ejecución.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** salidas de consola o capturas con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿En qué situación elegirías una búsqueda lineal aunque exista la binaria? ¿Cómo lo comprobaste con tus datos?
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
- El módulo calcula totales, promedios, máximos y mínimos, y realiza una búsqueda y un ordenamiento básico.
- Se comparan dos enfoques iterativos con el conteo de operaciones o con resultados coincidentes.
- Los casos representativos incluyen entradas válidas, de borde e inválidas.
- Las funciones trabajan con los datos del proyecto del estudiante.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Por qué elegiste esa búsqueda para tus datos?
2. ¿Qué pasa si aplicas búsqueda binaria a datos sin ordenar?
3. ¿Qué algoritmo de ordenamiento usaste y qué costo tiene?
4. ¿Qué valor inicial elegiste para el máximo y por qué?
5. Cambia en vivo un caso de entrada y predice el resultado de ambos enfoques.

### 4.6 Rúbrica de evaluación

**Tabla 6. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Procesamiento acumulativo* | 25 | Totales, promedios, máximos y mínimos correctos, con valores iniciales seguros y casos límite. | Resultados correctos con un caso límite sin comprobar. | Resultados correctos solo con datos normales. | Los resultados son incorrectos. | |
| 2. Búsqueda y ordenamiento* | 25 | Algoritmos correctos y verificados, con la elección de búsqueda justificada. | Algoritmos correctos con una justificación parcial. | Algoritmos que fallan en algún caso. | No implementa los algoritmos. | |
| 3. Comparación de enfoques iterativos* | 25 | Compara dos enfoques con casos representativos y explica la diferencia de resultados o de costo. | Comparación correcta con casos parciales. | Comparación sin casos de comprobación. | No compara enfoques. | |
| 4. Aplicación al proyecto propio* | 25 | Los algoritmos procesan los datos reales del proyecto del estudiante. | Aplicación correcta con detalles menores. | Aplicación poco relacionada con el proyecto. | No aplica al proyecto. | |

\* Agregado manual (el criterio no es cita literal del sílabo).

Nota final = suma de (`Peso` / 100 × `Puntos del nivel obtenido`) = ____ / 20.

Para usar la rúbrica con IA, solicita:

```text
Evalúa el PDF usando la rúbrica de la sesión (A=20, B=15, C=10, D=5).
Justifica cada nivel y comprueba la coherencia entre entradas, proceso y resultados.
Calcula la nota: suma de (Peso/100 × Puntos). Indica 2 fortalezas y 2 recomendaciones.
```

## 5. Cierre

Tiempo: 5 min.

**Resumen breve:** construiste métodos para totales, promedios, máximos, mínimos, búsqueda y ordenamiento, y comparaste enfoques iterativos con casos representativos.

**Dinámica participativa:** en una ronda, cada estudiante dice qué algoritmo le costó más y por qué.

**Metacognición:** ¿cómo decides entre una solución simple y una más rápida?

**Proyección:** en S9 integrarás la búsqueda y el ordenamiento para consultar, actualizar y eliminar datos sobre arreglos.

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- De la Cueva Hernández, V. M., González Guerra, L. H., & Salinas Gurrión, E. G. (2024). *Estructuras de datos y algoritmos fundamentales*. Editorial Digital del Tecnológico de Monterrey.
- Lévano Rodríguez, D., & Cerdán León, F. E. (2025). *Fundamentos de programación con Java*. Universidad Peruana Unión.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/
- Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2022). *Introduction to Algorithms* (4.ª ed.). The MIT Press.
- PSeInt: https://pseint.sourceforge.net/
