# S11 - Recursividad

Semana 11: 16/05/2027 - 22/05/2027 · HAA: 2.5 h

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Hasta ahora repetiste procesos con ciclos. Hay otra forma de repetir: una función que se llama a sí misma para resolver un problema más pequeño del mismo tipo. La recursividad permite escribir soluciones elegantes para problemas que se definen a sí mismos, siempre que se garantice una condición de parada. Hoy diseñas algoritmos recursivos y los comparas con su versión iterativa para tu proyecto integrador.

### 1.2 Índice

1. Concepto, caso base y caso recursivo.
2. Pila de llamadas y traza de ejecución.
3. Ejemplos: factorial, Fibonacci, suma de dígitos, MCD y búsqueda.
4. Iteración frente a recursividad y errores frecuentes.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Diseñar** algoritmos utilizando los conceptos de recursividad, identificando caso base y caso recursivo, y **comparar** su comportamiento con soluciones iterativas.

### 1.4 Producto de sesión

Programas `Recursividad`, `BusquedaRecursiva`, `VerificacionRecursividad` y `CompararFibonacci`, con la traza a mano de una llamada recursiva y la evidencia aplicada al proyecto integrador.

### 1.5 Metodología

Se articulan las estrategias del apartado VI del sílabo: **Aprendizaje Basado en Problemas (ABP)**, **Estudios de caso**, **Proyectos**, **Desarrollo incremental y verificación manual**, **Desarrollo guiado por especificaciones** y **Aprendizaje servicio**, con el portafolio orientado a un beneficiario real y una reflexión sobre el impacto y la responsabilidad social.

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Revisar los módulos de S10 y recordar cómo se define un método con parámetros y retorno. | Guía de la sesión 10 y esta guía. |
| Clase presencial | Bajo **Aprendizaje Basado en Problemas (ABP)**, **Proyectos** y **Desarrollo incremental y verificación manual**, el docente escribe en vivo los algoritmos recursivos; cada estudiante los replica, traza y adapta a su proyecto integrador. Se aplica **Desarrollo guiado por especificaciones** al definir primero el caso base y la reducción del problema. | Pasos 3.1 a 3.6 de esta guía. |
| Evaluación formativa | Revisión de las ejecuciones y de la traza a mano. La evidencia se completa fuera del aula. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: la suma que se define a sí misma

Un estudiante necesitaba sumar los dígitos de un número grande y no quería repetir la misma división entre `10` en un ciclo. Observó que la suma de los dígitos de `1234` es `4 + suma de los dígitos de 123`, y la de `123` es `3 + suma de los dígitos de 12`, hasta llegar a un número de un solo dígito. El problema se resuelve a sí mismo con una condición que detiene la cadena.

**Activación de conocimientos previos**

¿Qué condición debe cumplirse para que una función que se llama a sí misma no siga llamándose para siempre?

**Comprensión**

¿Cuál sería el caso más simple de la suma de dígitos y cómo reduce un número de varios dígitos?

### 1.7 Ubicación en el curso

- Unidad: U2 - Estructuras repetitivas y operaciones algorítmicas.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Portafolio de Soluciones Modulares y Procesamiento Iterativo de Datos.
- Avance del producto en esta sesión: evidencias introductorias de recursividad para el proyecto integrador.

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
    class N11 today;
```

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 2. Descenso hasta el caso base y retorno**

```mermaid
flowchart TB
    A["factorial(4)"] --> B["4 × factorial(3)"]
    B --> C["3 × factorial(2)"]
    C --> D["2 × factorial(1)"]
    D --> E["Caso base: factorial(1) = 1"]
    E --> F["Retorno: 2 → 6 → 24 → 24"]
```

Lectura del diagrama: cada llamada queda en espera en la **pila de llamadas** hasta que la siguiente le devuelve su resultado. El **caso base** es la única salida: sin él, las llamadas nunca terminan.

### 2.2 Concepto, caso base y caso recursivo

La **recursividad** es una técnica en la que una función se llama a sí misma para resolver un problema dividiéndolo en uno más pequeño del mismo tipo.

**Tabla 2. Partes de una función recursiva**

| Parte | Qué es | Ejemplo en `factorial` |
|---|---|---|
| Caso base | La condición que detiene la recursión | `n <= 1` devuelve `1` |
| Llamada recursiva | La función se llama con un problema más pequeño | `n * factorial(n - 1)` |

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

### 2.3 Pila de llamadas y traza de ejecución

Cada llamada recursiva se apila con sus propios parámetros y se resuelve al regresar desde el caso base. Por ejemplo, para `sumaDigitos(1234)`:

```text
sumaDigitos(1234) = 4 + sumaDigitos(123)
                  = 4 + 3 + sumaDigitos(12)
                  = 4 + 3 + 2 + sumaDigitos(1)   <- caso base (1 < 10)
                  = 4 + 3 + 2 + 1 = 10
```

Y para `potencia(2, 3)`:

```text
potencia(2, 3) = 2 × potencia(2, 2)
               = 2 × 2 × potencia(2, 1)
               = 2 × 2 × 2 × potencia(2, 0)      <- caso base (exponente == 0)
               = 2 × 2 × 2 × 1 = 8
```

### 2.4 Búsqueda recursiva

La recursividad también sirve para buscar: en cada llamada se reduce el tramo del arreglo que falta revisar. La **búsqueda binaria recursiva** exige el arreglo ordenado y descarta la mitad en cada paso.

**`BusquedaRecursiva.java`**

```java
public class BusquedaRecursiva {

    // Búsqueda lineal recursiva sobre el tramo [inicio..fin].
    public static int buscarLineal(int[] datos, int objetivo, int inicio) {
        if (inicio >= datos.length) {       // caso base: no quedan elementos
            return -1;
        }
        if (datos[inicio] == objetivo) {
            return inicio;
        }
        return buscarLineal(datos, objetivo, inicio + 1);
    }

    // Búsqueda binaria recursiva sobre el tramo [bajo..alto]. El arreglo debe estar ordenado.
    public static int buscarBinaria(int[] datos, int objetivo, int bajo, int alto) {
        if (bajo > alto) {                  // caso base: tramo vacío
            return -1;
        }
        int medio = (bajo + alto) / 2;
        if (datos[medio] == objetivo) {
            return medio;
        } else if (datos[medio] < objetivo) {
            return buscarBinaria(datos, objetivo, medio + 1, alto);
        } else {
            return buscarBinaria(datos, objetivo, bajo, medio - 1);
        }
    }
}
```

### 2.5 Iteración frente a recursividad y errores frecuentes

**Tabla 3. Iteración frente a recursividad**

| | Iteración | Recursividad |
|---|---|---|
| Cómo repite | `for`, `while` | La función se llama a sí misma |
| Cuándo para | La condición del ciclo es falsa | Se llega al caso base |
| Memoria | Constante | Cada llamada ocupa espacio en la pila |
| Conviene si | Importa la eficiencia | El problema se define a sí mismo |

**Errores comunes:** olvidar el caso base (Java lanza `StackOverflowError`), un caso base inalcanzable (por ejemplo, reducir de `n` a `n - 2` cuando `n` es impar y el caso base es `0`) o no reducir el problema en cada llamada. **Regla de oro:** cada llamada recursiva debe acercarse al caso base.

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** diseñar algoritmos utilizando los conceptos de recursividad (Producto de la sesión en 1.4).

**Propósito de la actividad:** identificar caso base y caso recursivo, trazar la pila de llamadas y contrastar el resultado con soluciones iterativas.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: un problema, su caso base, la reducción y una verificación manual en consola. Compila los archivos de cada paso juntos: `javac -d out *.java`.

**Actividades para realizar:**

- **3.1** Identificar caso base y caso recursivo.
- **3.2** Trazar la pila de llamadas.
- **3.3** Diseñar una búsqueda recursiva.
- **3.4** Comparar iteración y recursividad.
- **3.5** Revisar los errores frecuentes.
- **3.6** Documentar y subir el avance.

### 3.1 Identificar caso base y caso recursivo

**Necesidad:** verificar los algoritmos de `Recursividad.java` (2.2) con casos representativos.

**`VerificacionRecursividad.java`**

```java
public class VerificacionRecursividad {
    public static void main(String[] args) {
        System.out.println("factorial(5) = " + Recursividad.factorial(5) + " (esperado 120)");
        System.out.println("factorial(0) = " + Recursividad.factorial(0) + " (esperado 1)");
        System.out.println("sumaHasta(4) = " + Recursividad.sumaHasta(4) + " (esperado 10)");
        System.out.println("potencia(2, 3) = " + Recursividad.potencia(2, 3) + " (esperado 8)");
        System.out.println("potencia(5, 0) = " + Recursividad.potencia(5, 0) + " (esperado 1)");
        System.out.println("sumaDigitos(1234) = " + Recursividad.sumaDigitos(1234) + " (esperado 10)");
        System.out.println("mcd(48, 18) = " + Recursividad.mcd(48, 18) + " (esperado 6)");
        System.out.println("fibonacciRec(10) = " + Recursividad.fibonacciRec(10) + " (esperado 55)");
        System.out.println("fibonacciIter(10) = " + Recursividad.fibonacciIter(10) + " (esperado 55)");
    }
}
```

**Producto del paso:** la salida de consola y una tabla con el caso base y la reducción de cada método.

### 3.2 Trazar la pila de llamadas

**Necesidad:** explicar cómo se resuelven las llamadas en espera. Toma `sumaDigitos(1234)` de 2.3 y haz la traza a mano de `sumaHasta(4)`, anotando el valor devuelto en cada retorno.

**Producto del paso:** la traza a mano de `sumaHasta(4)` y su comparación con la salida de consola.

### 3.3 Diseñar una búsqueda recursiva

**Necesidad:** buscar un código en una lista ordenada reduciendo el tramo en cada llamada. Ejecuta `BusquedaRecursiva.java` (2.4) sobre `int[] codigos = {10, 20, 30, 40, 50, 60, 70}` con un código presente, uno ausente y un arreglo vacío.

**`VerificacionBusquedaRecursiva.java`**

```java
public class VerificacionBusquedaRecursiva {
    public static void main(String[] args) {
        int[] codigos = {10, 20, 30, 40, 50, 60, 70};
        System.out.println("Lineal busca 40 (esperado 3): "
                + BusquedaRecursiva.buscarLineal(codigos, 40, 0));
        System.out.println("Lineal busca 35 (esperado -1): "
                + BusquedaRecursiva.buscarLineal(codigos, 35, 0));
        System.out.println("Binaria busca 70 (esperado 6): "
                + BusquedaRecursiva.buscarBinaria(codigos, 70, 0, codigos.length - 1));
        System.out.println("Binaria busca 35 (esperado -1): "
                + BusquedaRecursiva.buscarBinaria(codigos, 35, 0, codigos.length - 1));
        System.out.println("Binaria en vacío (esperado -1): "
                + BusquedaRecursiva.buscarBinaria(new int[0], 5, 0, -1));
    }
}
```

**Producto del paso:** las cinco ejecuciones con sus resultados esperados y la explicación del caso base de cada búsqueda.

### 3.4 Comparar iteración y recursividad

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
        long iterativo = (int) Recursividad.fibonacciIter(n);
        long msIterativo = (System.nanoTime() - inicio) / 1_000_000;

        System.out.println("fib(" + n + ") recursivo = " + recursivo + " en " + msRecursivo + " ms");
        System.out.println("fib(" + n + ") iterativo = " + iterativo + " en " + msIterativo + " ms");
    }
}
```

Ejecútalo en tu equipo. Los tiempos dependen de tu computadora, pero el recursivo es muchísimo más lento que el iterativo.

**Producto del paso:** tus dos tiempos y una explicación, en tus palabras, de por qué difieren.

### 3.5 Revisar los errores frecuentes

**Necesidad:** reconocer qué falla cuando el caso base falta o es inalcanzable. Observa el mensaje `StackOverflowError` solo en un programa de prueba controlado, no en tu proyecto, y corrígelo definiendo el caso base y la reducción correcta.

**Producto del paso:** la lista de errores frecuentes con la corrección de cada uno.

**Reto para quien termina antes** (elige uno; no está resuelto en la guía):

1. Escribe `invertir(String)` de forma recursiva con `charAt(0)` y `substring(1)`.
2. Escribe `contarOcurrencias(int[] datos, int objetivo, int inicio)` de forma recursiva.
3. Compara `sumaHasta(n)` iterativa y recursiva para `n = 10 000` y explica el resultado.

### 3.6 Documentar y subir el avance

Guarda los archivos en `portafolio/u2/nivel3-avanzado/`, con un `README.md` que registre el caso base, el caso recursivo y la verificación de cada algoritmo.

```powershell
git add .
git commit -m "S11: recursividad y evidencias para el proyecto integrador"
git tag s11
git push origin main --tags
```

**Producto del paso:** portafolio actualizado con la etiqueta `s11`.

**Evidencia de aprendizaje:** algoritmos recursivos verificados, traza a mano de la pila de llamadas, búsqueda recursiva y comparación entre iteración y recursividad.

## 4. Crea: actividad autónoma

Tiempo: 2 h 30 min fuera del aula (HAA 2.5 h).

### 4.1 Actividad

Diseña algoritmos utilizando los conceptos de recursividad para tu proyecto integrador.

Incluye al menos **dos algoritmos recursivos** vinculados a los datos de tu proyecto (por ejemplo, búsqueda recursiva por código, cálculo recursivo de totales o conteo recursivo de registros) y uno del banco siguiente. Para cada uno documenta el caso base, el caso recursivo, la traza de una llamada representativa y la verificación en consola frente a su versión iterativa.

**Tabla 4. Banco de ejercicios de recursividad**

| N.º | Ejercicio | Idea clave |
|---|---|---|
| 1 | Cuenta regresiva `imprimirRegresivo(n)` sin ciclos | Caso base `n == 0` |
| 2 | Suma de los dígitos de un número | `n % 10` y `n / 10` |
| 3 | Contar los dígitos de un número | Reducir entre `10` |
| 4 | Invertir una cadena con `charAt` y `substring` | Reducción de la cadena |
| 5 | Máximo común divisor por Euclides | `mcd(b, a % b)` |
| 6 | Potencia manual con un ciclo y con recursión | Comparación iterativa y recursiva |
| 7 | Búsqueda lineal recursiva en un arreglo | Reducir el índice `inicio + 1` |
| 8 | Búsqueda binaria recursiva en datos ordenados | Reducir el tramo `[bajo..alto]` |

### 4.2 Propósito

Demostrar que puedes diseñar y verificar algoritmos recursivos con caso base alcanzable, y que sabes decidir cuándo conviene la recursividad frente a la iteración en tu proyecto integrador.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de ciclo del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S11_ApellidoNombre.pdf
```

Cada captura o salida de consola del informe debe mostrar las entradas y los resultados obtenidos, sin recortar la ejecución.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** salidas de consola o capturas con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿En qué problema de tu proyecto la recursividad resulta clara y en cuál prefieres la iteración? ¿Por qué?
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
- Cada algoritmo recursivo identifica caso base y caso recursivo alcanzable.
- Se entrega la traza a mano de una llamada representativa.
- Se verifica el resultado en consola y se compara con su versión iterativa.
- Al menos dos algoritmos trabajan con los datos del proyecto integrador.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Cuál es el caso base de tu algoritmo y cómo sabes que se alcanza?
2. ¿Qué ocurre si eliminas el caso base?
3. ¿Cómo reduce el problema cada llamada recursiva?
4. ¿Qué diferencia de memoria o de tiempo observaste frente a la iteración?
5. Cambia en vivo un dato de entrada y predice la salida recursiva.

### 4.6 Rúbrica de evaluación

**Tabla 5. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Caso base y caso recursivo* | 25 | Caso base alcanzable y reducción correcta en cada llamada. | Caso base correcto con una reducción mejorable. | Caso base inadecuado o inalcanzable en algún caso. | No define caso base. | |
| 2. Traza y pila de llamadas* | 25 | Traza a mano correcta, coherente con la ejecución. | Traza correcta con algún paso incompleto. | Traza parcial o con errores. | No entrega traza. | |
| 3. Verificación y comparación con la iteración* | 25 | Resultados verificados en consola y comparación justificada con la versión iterativa. | Verificación correcta con comparación parcial. | Solo verifica el caso normal. | No verifica ni compara. | |
| 4. Aplicación al proyecto integrador* | 25 | Al menos dos algoritmos recursivos sobre los datos del proyecto. | Aplicación correcta con un solo algoritmo del proyecto. | Aplicación poco relacionada con el proyecto. | No aplica al proyecto. | |

\* Agregado manual (el criterio no es cita literal del sílabo).

Nota final = suma de (`Peso` / 100 × `Puntos del nivel obtenido`) = ____ / 20.

Para usar la rúbrica con IA, solicita:

```text
Evalúa el PDF usando la rúbrica de la sesión (A=20, B=15, C=10, D=5).
Justifica cada nivel y comprueba la coherencia entre caso base, traza y salida de consola.
Calcula la nota: suma de (Peso/100 × Puntos). Indica 2 fortalezas y 2 recomendaciones.
```

## 5. Cierre

Tiempo: 5 min.

**Resumen breve:** diseñaste algoritmos recursivos con caso base y caso recursivo, trazaste sus llamadas y comparaste su costo con la iteración.

**Dinámica participativa:** en una ronda, cada estudiante dice el caso base de su algoritmo y cómo se asegura de alcanzarlo.

**Metacognición:** ¿cómo decides entre ciclos y recursividad para un problema de tu proyecto?

**Proyección:** en S12 resolverás el examen teórico-práctico individual y presentarás y sustentarás el Portafolio de Soluciones Modulares y Procesamiento Iterativo de Datos.

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- De la Cueva Hernández, V. M., González Guerra, L. H., & Salinas Gurrión, E. G. (2024). *Estructuras de datos y algoritmos fundamentales*. Editorial Digital del Tecnológico de Monterrey.
- Lévano Rodríguez, D., & Cerdán León, F. E. (2025). *Fundamentos de programación con Java*. Universidad Peruana Unión.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/
- Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2022). *Introduction to Algorithms* (4.ª ed.). The MIT Press.
- PSeInt: https://pseint.sourceforge.net/
