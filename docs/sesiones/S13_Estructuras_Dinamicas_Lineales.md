# S13 - Estructuras de datos dinámicas lineales

Semana 13: 30/05/2027 - 05/06/2027 · HAA: 2.5 h

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Un arreglo se fija al crearlo. Pero un catálogo crece, una fila de clientes cambia cada minuto y el historial de acciones no tiene tamaño previsto. Hoy aprendes estructuras que se adaptan: listas, pilas y colas.

### 1.2 Índice

1. Listas enlazadas.
2. Pilas y colas.
3. Estructuras lineales de Java (`ArrayList`, `LinkedList`, `ArrayDeque`).
4. Elección de la estructura según el problema.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Construir** una lista enlazada con pruebas, **aplicar** pilas y colas a casos del `market` y **justificar** la estructura dinámica de tu proyecto.

### 1.4 Producto de sesión

Programas `ListaEnlazada`, `ListaJava`, `PilaDeshacer`, `Balanceo` y `ColaTurnos`, verificados manualmente con casos válidos, de borde e inválidos, el [brief técnico](../proyecto-sello/brief.md) del equipo y la elección justificada de estructura.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión (estrategias VI del sílabo 2027-1)**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Revisar arreglos, funciones y recursividad de la Unidad II (S9-S11). | Guías de la Unidad II y esta guía. |
| Clase presencial (1.1 ABP, 1.2 Estudios de caso, 1.3 Proyectos) | El docente construye en vivo la lista y la pila; cada equipo las adapta a casos de su proyecto y delimita su problema real con beneficiarios. | Pasos 3.1 a 3.8 de esta guía y el [brief técnico](../proyecto-sello/brief.md). |
| Desarrollo incremental y verificación manual (1.4) | Se implementa por incrementos pequeños y se verifica el comportamiento en consola con casos válidos, inválidos y de borde. | Pasos 3.1 a 3.8 y actividad autónoma (4.1). |
| Desarrollo guiado por especificaciones (1.5) | Antes de codificar, se precisa qué problema resuelve la estructura y cómo se comprobará. | [Brief técnico](../proyecto-sello/brief.md) y justificación de estructura. |
| Aprendizaje servicio (1.6) | La estructura se elige para atender la necesidad de un beneficiario real, no para incorporarla de forma artificial. | [Brief técnico](../proyecto-sello/brief.md). |
| Evaluación formativa | Revisión de las ejecuciones y del brief del equipo. La evidencia se completa fuera del aula. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: la fila que no cabía en un arreglo

Una oficina de atención al público usaba un arreglo de 20 posiciones para sus turnos. El lunes llegaron 35 personas y el programa se detuvo con un error. Al cambiar el arreglo por una cola, el sistema atendió a todos en orden de llegada sin importar cuántos fueran.

**Activación de conocimientos previos**

¿Qué pasa con un arreglo de 20 posiciones cuando llega el dato número 21?

**Comprensión**

¿Por qué una cola atiende a las 35 personas en el orden en que llegaron?

### 1.7 Ubicación en el curso

- Unidad: U3 - Estructuras de datos e integración del producto.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Avance del producto en esta sesión: delimitación del problema real y del beneficiario, brief técnico del equipo y elección justificada de al menos una estructura dinámica lineal verificada con casos válidos, de borde e inválidos.

**Figura 1. Roadmap del producto de la unidad**

```mermaid
flowchart TB
    N13["S13: Dinámicas lineales"]
    N14["S14: No lineales"]
    N15["S15: Integración y Evaluación U3"]
    N16["S16: Continuación evaluación"]
    N13 --> N14 --> N15 --> N16
    classDef today fill:#ffe08a,stroke:#9a6b00,stroke-width:2px,color:#111;
    class N13 today;
```

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 2. Estructuras lineales dinámicas**

```mermaid
flowchart TB
    A["Arreglo: tamaño fijo"] --> B["¿Cuántos datos habrá? No se sabe"]
    B --> C["Lista enlazada: nodos que se encadenan"]
    B --> D["ArrayList / LinkedList de Java"]
    C --> E["Pila: último en entrar, primero en salir"]
    C --> F["Cola: primero en entrar, primero en salir"]
```

Lectura del diagrama: cuando no se sabe cuántos datos habrá, se usa una estructura que crece con la necesidad. La lista enlazada es la idea base; la pila y la cola son listas con una regla estricta de entrada y salida.

### 2.2 Estructuras dinámicas lineales

Una **estructura dinámica** puede crecer y encogerse mientras el programa se ejecuta. Es **lineal** cuando sus elementos forman una secuencia: cada uno tiene un anterior y un siguiente.

Una **lista enlazada** guarda sus datos en **nodos**. Cada nodo contiene el dato y una **referencia** al nodo siguiente; el último apunta a `null`. Para recorrerla se parte del primer nodo y se avanza de referencia en referencia.

**Tabla 2. Arreglo frente a estructuras dinámicas**

| Aspecto | Arreglo | Lista enlazada |
|---|---|---|
| Tamaño | Fijo, se decide al crear | Crece y se encoge |
| Acceso por posición | Inmediato | Hay que recorrer desde el inicio |
| Insertar al inicio | Hay que mover todos los datos | Cambiar una referencia |
| Memoria | Un bloque continuo | Nodos dispersos con una referencia extra |

**`ListaEnlazada.java`**

```java
public class ListaEnlazada {

    // Cada nodo guarda un dato y la referencia al siguiente nodo.
    private static class Nodo {
        String dato;
        Nodo siguiente;

        Nodo(String dato) {
            this.dato = dato;
        }
    }

    private Nodo primero;
    private int tamanio;

    public void agregarAlInicio(String dato) {
        Nodo nuevo = new Nodo(dato);
        nuevo.siguiente = primero;
        primero = nuevo;
        tamanio++;
    }

    public void agregarAlFinal(String dato) {
        Nodo nuevo = new Nodo(dato);
        if (primero == null) {
            primero = nuevo;
        } else {
            Nodo actual = primero;
            while (actual.siguiente != null) {
                actual = actual.siguiente;
            }
            actual.siguiente = nuevo;
        }
        tamanio++;
    }

    public boolean contiene(String dato) {
        Nodo actual = primero;
        while (actual != null) {
            if (actual.dato.equals(dato)) {
                return true;
            }
            actual = actual.siguiente;
        }
        return false;
    }

    // Elimina la primera aparición del dato. Devuelve false si no existía.
    public boolean eliminar(String dato) {
        if (primero == null) {
            return false;
        }
        if (primero.dato.equals(dato)) {
            primero = primero.siguiente;
            tamanio--;
            return true;
        }
        Nodo actual = primero;
        while (actual.siguiente != null) {
            if (actual.siguiente.dato.equals(dato)) {
                actual.siguiente = actual.siguiente.siguiente;
                tamanio--;
                return true;
            }
            actual = actual.siguiente;
        }
        return false;
    }

    public int tamanio() {
        return tamanio;
    }

    @Override
    public String toString() {
        StringBuilder sb = new StringBuilder("[");
        Nodo actual = primero;
        while (actual != null) {
            sb.append(actual.dato);
            if (actual.siguiente != null) {
                sb.append(" -> ");
            }
            actual = actual.siguiente;
        }
        return sb.append("]").toString();
    }
}
```

### 2.3 Listas, pilas y colas de Java

Java ya trae estas estructuras en `java.util`. En proyectos reales se usan estas, no las hechas a mano; construir una lista enlazada sirve para entender cómo funcionan por dentro.

**Tabla 3. Estructuras lineales de Java**

| Estructura | Regla | Operaciones principales | Uso típico |
|---|---|---|---|
| `ArrayList` | Lista con acceso por posición | `add`, `get`, `remove`, `size` | Catálogo que crece |
| `LinkedList` | Lista de nodos | `add`, `remove`, `size` | Historial |
| Pila (`ArrayDeque`) | Último en entrar, primero en salir | `push`, `pop`, `peek` | Deshacer, revisar paréntesis |
| Cola (`ArrayDeque`) | Primero en entrar, primero en salir | `offer`, `poll`, `peek` | Turnos de atención |

Un `record` es una clase corta que solo agrupa datos: `record Producto(String codigo, String nombre, double precio, int stock)` crea el constructor y los métodos `codigo()`, `nombre()`, `precio()` y `stock()` automáticamente. Reemplaza a los cuatro arreglos paralelos de las sesiones anteriores.

**`ListaJava.java`**

```java
import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.Locale;

public class ListaJava {

    record Producto(String codigo, String nombre, double precio, int stock) { }

    public static void main(String[] args) {
        Locale.setDefault(Locale.US);
        List<Producto> productos = new ArrayList<>();       // crece sola: no hay capacidad fija
        productos.add(new Producto("P01", "Teclado mecánico", 180.50, 25));
        productos.add(new Producto("P02", "Mouse óptico", 45.00, 60));
        productos.add(new Producto("P03", "Audífonos", 99.90, 12));

        System.out.println("Cantidad: " + productos.size());
        productos.remove(1);                                // elimina la posición 1
        for (Producto p : productos) {
            System.out.printf("%s  %-18s S/ %7.2f  stock %d%n", p.codigo(), p.nombre(), p.precio(), p.stock());
        }

        double valor = 0;
        for (Producto p : productos) {
            valor += p.precio() * p.stock();
        }
        System.out.printf("Valor del inventario: S/ %.2f%n", valor);

        List<String> historial = new LinkedList<>();        // misma interfaz List, otra estructura por dentro
        historial.add("Registrar P01");
        historial.add("Registrar P03");
        System.out.println("Historial: " + historial);
    }
}
```

Salida esperada:

```text
Cantidad: 3
P01  Teclado mecánico   S/  180.50  stock 25
P03  Audífonos          S/   99.90  stock 12
Valor del inventario: S/ 5711.30
Historial: [Registrar P01, Registrar P03]
```

**Error frecuente:** `ConcurrentModificationException` al eliminar elementos de una lista mientras la recorres con `for`. Para eliminar, usa un ciclo por índice (de atrás hacia adelante) o `removeIf`.

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** construir una lista enlazada con pruebas, usar las estructuras de Java y aplicar una pila y una cola al `market` (Producto de la sesión en 1.4).

**Propósito de la actividad:** entender cómo funciona una estructura dinámica por dentro y decidir qué estructura de Java usa tu proyecto.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: una necesidad, poco código y una prueba. Compila los archivos de cada paso juntos: `javac -d out *.java`.

**Actividades para realizar:**

- **3.1** Construir una lista enlazada.
- **3.2** Probar la lista enlazada.
- **3.3** Usar `ArrayList` en lugar de arreglos paralelos.
- **3.4** Deshacer acciones con una pila.
- **3.5** Revisar paréntesis balanceados con una pila.
- **3.6** Atender turnos con una cola.
- **3.7** Delimitar el problema real, identificar beneficiarios y preparar el brief técnico del equipo.
- **3.8** Elegir la estructura de tu proyecto y subir el avance.

### 3.1 Construir una lista enlazada

**Necesidad:** guardar códigos sin fijar una capacidad. Revisa `ListaEnlazada.java` (2.2) y dibuja en papel cómo quedan los nodos después de `agregarAlFinal("P02")`, `agregarAlFinal("P03")` y `agregarAlInicio("P01")`.

**Producto del paso:** tu dibujo de los tres nodos y sus referencias.

### 3.2 Probar la lista enlazada

**Necesidad:** estar seguro de que agregar, buscar y eliminar funcionan, incluidos los casos de borde.

**Tabla 4. Casos de prueba de la lista enlazada**

| Caso | Resultado esperado |
|---|---|
| Lista nueva | Tamaño `0` y se muestra `[]` |
| Agregar al inicio y al final | Se conserva el orden |
| Buscar un dato existente y uno ausente | `true` y `false` |
| Eliminar el primero, uno del medio y el último | `true` y la lista se reconecta |
| Eliminar en una lista vacía o un dato ausente | `false` |

**`ListaEnlazadaTest.java`**

```java
public class ListaEnlazadaTest {
    public static void main(String[] args) {
        ListaEnlazada lista = new ListaEnlazada();
        Pruebas.verificar("lista nueva vacía", 0, lista.tamanio());
        Pruebas.verificar("lista vacía se muestra", "[]", lista.toString());

        lista.agregarAlFinal("P02");
        lista.agregarAlFinal("P03");
        lista.agregarAlInicio("P01");
        Pruebas.verificar("tamaño con 3 datos", 3, lista.tamanio());
        Pruebas.verificar("orden de los datos", "[P01 -> P02 -> P03]", lista.toString());

        Pruebas.verificar("contiene un dato existente", true, lista.contiene("P02"));
        Pruebas.verificar("no contiene un dato ausente", false, lista.contiene("P09"));

        Pruebas.verificar("eliminar el del medio", true, lista.eliminar("P02"));
        Pruebas.verificar("queda sin el del medio", "[P01 -> P03]", lista.toString());
        Pruebas.verificar("eliminar el primero", true, lista.eliminar("P01"));
        Pruebas.verificar("eliminar el último", true, lista.eliminar("P03"));
        Pruebas.verificar("queda vacía", "[]", lista.toString());
        Pruebas.verificar("eliminar en lista vacía", false, lista.eliminar("P01"));
        Pruebas.verificar("eliminar un dato ausente", false, lista.eliminar("P99"));
        Pruebas.verificar("tamaño final", 0, lista.tamanio());

        Pruebas.resumen();
    }
}
```

```powershell
javac -d out Pruebas.java ListaEnlazada.java ListaEnlazadaTest.java
java -cp out ListaEnlazadaTest
```

Salida esperada:

```text
OK    lista nueva vacía
OK    lista vacía se muestra
OK    tamaño con 3 datos
   ...
14 de 14 pruebas correctas
```

**Producto del paso:** las 14 pruebas correctas.

**Error frecuente:** `NullPointerException` al recorrer. Se produce al pedir `actual.siguiente` cuando `actual` ya es `null`; por eso los ciclos preguntan primero si el nodo existe.

### 3.3 Usar `ArrayList` en lugar de arreglos paralelos

**Necesidad:** registrar productos sin preocuparte por la capacidad. Ejecuta `ListaJava.java` (2.3) y compara: ¿cuántas líneas del manejo de capacidad de la sesión 9 desaparecen?

**Producto del paso:** una frase que compare el registro con arreglos y con `ArrayList`.

### 3.4 Deshacer acciones con una pila

**Necesidad:** volver atrás en el orden inverso al que se hicieron las acciones. Cada acción se apila con `push`; deshacer es `pop`.

**`PilaDeshacer.java`**

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class PilaDeshacer {
    public static void main(String[] args) {
        Deque<String> acciones = new ArrayDeque<>();        // pila: el último en entrar es el primero en salir
        acciones.push("Registrar P01");
        acciones.push("Registrar P02");
        acciones.push("Eliminar P01");

        System.out.println("Última acción: " + acciones.peek());
        System.out.println("Acciones guardadas: " + acciones.size());
        while (!acciones.isEmpty()) {
            System.out.println("Deshacer: " + acciones.pop());
        }
        System.out.println("Pila vacía: " + acciones.isEmpty());
    }
}
```

Salida esperada:

```text
Última acción: Eliminar P01
Acciones guardadas: 3
Deshacer: Eliminar P01
Deshacer: Registrar P02
Deshacer: Registrar P01
Pila vacía: true
```

**Producto del paso:** la salida y una frase que explique por qué "deshacer" es una pila y no una cola.

### 3.5 Revisar paréntesis balanceados con una pila

**Necesidad:** comprobar que una expresión como `precio * (cantidad + 1)` cierra bien todos sus paréntesis. Cada apertura se apila y cada cierre debe coincidir con la última apertura.

**`Balanceo.java`**

```java
import java.util.ArrayDeque;
import java.util.Deque;

public class Balanceo {

    // Devuelve true si cada paréntesis, corchete o llave se abre y se cierra en el orden correcto.
    public static boolean esBalanceado(String texto) {
        Deque<Character> pila = new ArrayDeque<>();
        for (char c : texto.toCharArray()) {
            if (c == '(' || c == '[' || c == '{') {
                pila.push(c);
            } else if (c == ')' || c == ']' || c == '}') {
                if (pila.isEmpty()) {
                    return false;
                }
                char abierto = pila.pop();
                if (!(abierto == '(' && c == ')') && !(abierto == '[' && c == ']') && !(abierto == '{' && c == '}')) {
                    return false;
                }
            }
        }
        return pila.isEmpty();
    }
}
```

**`BalanceoTest.java`**

```java
public class BalanceoTest {
    public static void main(String[] args) {
        Pruebas.verificar("vacío es balanceado", true, Balanceo.esBalanceado(""));
        Pruebas.verificar("un par simple", true, Balanceo.esBalanceado("()"));
        Pruebas.verificar("mezcla correcta", true, Balanceo.esBalanceado("{[()]}"));
        Pruebas.verificar("con texto en medio", true, Balanceo.esBalanceado("precio * (cantidad + 1)"));
        Pruebas.verificar("falta cerrar", false, Balanceo.esBalanceado("(()"));
        Pruebas.verificar("cierra sin abrir", false, Balanceo.esBalanceado("())"));
        Pruebas.verificar("orden incorrecto", false, Balanceo.esBalanceado("([)]"));
        Pruebas.verificar("solo cierre", false, Balanceo.esBalanceado("}"));
        Pruebas.resumen();
    }
}
```

```powershell
javac -d out Pruebas.java Balanceo.java BalanceoTest.java
java -cp out BalanceoTest
```

Salida esperada:

```text
OK    vacío es balanceado
OK    un par simple
OK    mezcla correcta
   ...
8 de 8 pruebas correctas
```

**Producto del paso:** las 8 pruebas correctas.

### 3.6 Atender turnos con una cola

**Necesidad:** atender a los clientes del `market` en el orden en que llegaron.

**`ColaTurnos.java`**

```java
import java.util.ArrayDeque;
import java.util.Queue;
import java.util.Scanner;

public class ColaTurnos {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Queue<String> turnos = new ArrayDeque<>();          // cola: el primero en entrar es el primero en salir
        int contador = 0;
        int opcion;
        do {
            System.out.print("1. Nuevo turno  2. Atender  3. Ver en espera  4. Salir: ");
            opcion = Integer.parseInt(sc.nextLine().trim());
            if (opcion == 1) {
                contador++;
                String turno = String.format("T%03d", contador);
                turnos.offer(turno);
                System.out.println("  Turno asignado: " + turno);
            } else if (opcion == 2) {
                String atendido = turnos.poll();            // devuelve null si la cola está vacía
                System.out.println(atendido == null ? "  No hay turnos en espera." : "  Atendiendo: " + atendido);
            } else if (opcion == 3) {
                System.out.println("  En espera (" + turnos.size() + "): " + turnos);
            }
        } while (opcion != 4);
    }
}
```

```powershell
javac -d out ColaTurnos.java
java -cp out ColaTurnos
```

Salida esperada:

```text
1. Nuevo turno  2. Atender  3. Ver en espera  4. Salir:   No hay turnos en espera.
1. Nuevo turno  2. Atender  3. Ver en espera  4. Salir:   Turno asignado: T001
1. Nuevo turno  2. Atender  3. Ver en espera  4. Salir:   Turno asignado: T002
1. Nuevo turno  2. Atender  3. Ver en espera  4. Salir:   Turno asignado: T003
1. Nuevo turno  2. Atender  3. Ver en espera  4. Salir:   En espera (3): [T001, T002, T003]
1. Nuevo turno  2. Atender  3. Ver en espera  4. Salir:   Atendiendo: T001
1. Nuevo turno  2. Atender  3. Ver en espera  4. Salir:   En espera (2): [T002, T003]
1. Nuevo turno  2. Atender  3. Ver en espera  4. Salir: 
```

El primer intento de atender ocurre con la cola vacía, y el programa lo informa sin fallar: `poll` devuelve `null` en lugar de lanzar una excepción.

**Producto del paso:** la ejecución con un intento de atender en cola vacía.

**Reto para quien termina antes** (elige uno; no está resuelto en la guía):

1. Agrega a `ListaEnlazada` un método `agregarEn(posicion, dato)`.
2. Haz que la pila de acciones registre de verdad el último producto registrado y lo elimine al deshacer.
3. Cambia `ColaTurnos` para que los turnos preferentes (opción 5) se atiendan antes.

### 3.7 Delimitar el problema real, identificar beneficiarios y preparar el brief técnico del equipo

**Necesidad:** el sílabo ubica en esta semana el hito de delimitación del problema, porque las estructuras se aplican «en casos del proyecto» y la [S15](S15_Integracion_Solucion_CLI.md) exige la especificación de la solución CLI.

**Actividad del equipo:** completen el [brief técnico del proyecto](../proyecto-sello/brief.md) con el problema real y acotado (microempresa, actividad productiva, entorno universitario o comunidad), los beneficiarios, el entorno, los datos que se gestionarán, el alcance y las funciones previstas. Cada integrante registra su aporte para la posterior defensa individual.

**Producto del paso:** el [brief técnico](../proyecto-sello/brief.md) del equipo, validado por el docente, con el problema, los beneficiarios y el alcance acotado.

### 3.8 Elegir la estructura de tu proyecto y subir el avance

**Tabla 5. Qué estructura dinámica usar en tu proyecto**

| Si tu proyecto necesita... | Usa |
|---|---|
| Un catálogo que crece | `ArrayList` de un `record` |
| Deshacer o revisar anidamiento | Pila |
| Atender en orden de llegada | Cola |
| Entender cómo funciona por dentro | Lista enlazada propia |

Guarda los archivos en `portafolio/u3/s13/`.

```powershell
git add .
git commit -m "S13: estructuras dinamicas lineales"
git tag s13
git push origin main --tags
```

**Producto del paso:** portafolio actualizado con la etiqueta `s13`, el [brief técnico](../proyecto-sello/brief.md) del equipo y tu elección de estructura dinámica escrita en 3 a 5 líneas.

**Evidencia de aprendizaje:** la verificación manual de la lista, del balanceo y de la cola con casos válidos, de borde e inválidos, el brief y la justificación escrita de tu elección.

## 4. Crea: actividad autónoma

Tiempo: 2 h 30 min fuera del aula (HAA 2.5 h).

### 4.1 Actividad

Actividad autónoma literal del sílabo: «Integrar al menos una estructura dinámica lineal al producto, justificarla y comprobarla con casos válidos, de borde e inválidos». Entrega:

- El módulo con la estructura (lista de Java, pila o cola, o una lista enlazada propia) integrado a la gestión de tu proyecto.
- La **verificación manual** de sus operaciones con casos válidos, de borde e inválidos (las pruebas automatizadas del ejemplo `market` son un recurso opcional de apoyo, no una exigencia del sílabo).
- La **justificación escrita**: qué problema resuelve y por qué no bastaba un arreglo.
- Una **ejecución** con datos propios.

La rúbrica del producto final pide **al menos una** estructura dinámica lineal con uso justificado; no se admite la incorporación artificial.

### 4.2 Propósito

Demostrar que puedes elegir e integrar una estructura dinámica lineal en tu proyecto, justificando su uso.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de ciclo del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S13_ApellidoNombre.pdf
```

Adjunta las salidas de consola o capturas de la verificación manual, con la ejecución de casos válidos, de borde e inválidos.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas o salidas de consola con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Qué problema de tu proyecto resuelve mejor una estructura dinámica que un arreglo?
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
- La estructura dinámica elegida resuelve un problema real del proyecto.
- La justificación explica por qué no bastaba un arreglo.
- La verificación manual cubre casos válidos, de borde e inválidos con resultados esperados comprobados en consola.
- Se manejan los casos de estructura vacía.
- La ejecución muestra datos propios del proyecto.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Por qué elegiste esta estructura y no un arreglo?
2. ¿Qué pasa si intentas sacar un dato de la estructura vacía?
3. ¿Qué regla de entrada y salida sigue?
4. ¿Cómo la probaste?
5. Muestra la verificación manual de un caso válido y del caso de estructura vacía.

### 4.6 Rúbrica de evaluación

**Tabla 6. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Elección y justificación* | 25 | Justifica con el problema del proyecto y compara con el arreglo. | Justificación correcta sin comparación. | Elige la estructura sin explicar el motivo. | No justifica. | |
| 2. Funcionamiento de la estructura* | 25 | Agrega, consulta y elimina correctamente, incluidos casos de borde. | Funciona con un caso de borde sin cubrir. | Funciona solo en el caso normal. | No funciona. | |
| 3. Manejo de la estructura vacía* | 25 | Detecta y comunica el caso vacío sin fallar. | Lo maneja con un mensaje poco claro. | Lo maneja en algunos casos. | Falla al estar vacía. | |
| 4. Verificación manual* | 25 | Casos válidos, de borde e inválidos verificados en consola. | Verificación correcta con casos parciales. | Solo el caso normal. | No verifica. | |

\* Agregado manual (rúbrica formativa de la sesión; la evaluación del producto se rige por [u3-producto.md](../proyecto-sello/u3-producto.md)).

Nota final = suma de (`Peso` / 100 × `Puntos del nivel obtenido`) = ____ / 20.

Para usar la rúbrica con IA, solicita:

```text
Evalúa el PDF usando la rúbrica de la sesión (A=20, B=15, C=10, D=5).
Justifica cada nivel y verifica la coherencia con las salidas de consola y los commits.
Calcula la nota: suma de (Peso/100 × Puntos). Indica 2 fortalezas y 2 recomendaciones.
```

## 5. Cierre

Tiempo: 5 min.

**Resumen breve:** construiste una lista enlazada, usaste las estructuras de Java y aplicaste una pila y una cola a casos reales.

**Dinámica participativa:** en una ronda, cada estudiante dice qué estructura dinámica eligió y qué problema resuelve.

**Metacognición:** ¿cómo decides entre un arreglo y una estructura dinámica?

**Proyección:** en S14 verás estructuras donde los datos no forman una fila, sino una jerarquía o una red.

## Bibliografía

Fuentes del sílabo 2027-1 (sección IX):

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill. ISBN 978-607-15-1468-4.
- De la Cueva Hernández, V. M., González Guerra, L. H., & Salinas Gurrión, E. G. (2024). *Estructuras de datos y algoritmos fundamentales*. Editorial Digital del Tecnológico de Monterrey. ISBN 978-607-501-622-1.
- Lévano Rodríguez, D., & Cerdán León, F. E. (2025). *Fundamentos de programación con Java*. Universidad Peruana Unión. ISBN 978-612-304-792-4.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. <https://docs.oracle.com/en/java/javase/21/>
- PSeInt: <https://pseint.sourceforge.net/>

