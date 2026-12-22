# S14 - Estructuras de datos dinámicas no lineales

Semana 14: 06/06/2027 - 12/06/2027 · HAA: 2.5 h

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

No todos los datos forman una fila. Las categorías de un catálogo se ramifican; las rutas de reparto se conectan en cualquier dirección. Hoy conoces dos estructuras para esos casos: los árboles y los grafos, con una práctica guiada para entender cómo se recorren.

### 1.2 Índice

1. Árboles: raíz, hijos y hojas.
2. Árbol binario de búsqueda y sus recorridos.
3. Grafos: vértices, aristas y lista de adyacencia.
4. Recorridos en anchura y en profundidad.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Comprender** cómo se organizan y recorren los árboles y los grafos mediante una práctica guiada, y **decidir** con criterio si aportan valor a tu producto.

### 1.4 Producto de sesión

Programas `ArbolBinario`, `CategoriasArbol`, `Grafo` y `RutasMarket`, verificados manualmente con casos válidos, inválidos y de borde, y tu decisión justificada sobre su integración.

### 1.5 Metodología

**Tabla 1. Metodología de la sesión (estrategias VI del sílabo 2027-1)**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Revisar recursividad (S11) y listas, pilas y colas (S13). | Guías de S11 y S13 y esta guía. |
| Clase presencial (1.1 ABP, 1.2 Estudios de caso, 1.3 Proyectos) | El docente guía la práctica del árbol y del grafo; cada equipo los recorre y decide con criterio si aportan valor a su caso. | Pasos 3.1 a 3.7 de esta guía y el [brief técnico](../proyecto-sello/brief.md). |
| Desarrollo incremental y verificación manual (1.4) | Se ejecutan los recorridos y se comprueban en consola con casos válidos, inválidos y de borde. | Pasos 3.2 y 3.4, actividad autónoma (4.1). |
| Desarrollo guiado por especificaciones (1.5) | Se contrasta la forma de los datos del problema con la estructura elegida antes de integrarla. | [Brief técnico](../proyecto-sello/brief.md) y decisión de integración (3.6). |
| Aprendizaje servicio (1.6) | La integración se evalúa por el valor real que aporta al beneficiario, nunca por incorporación artificial. | [Brief técnico](../proyecto-sello/brief.md). |
| Evaluación formativa | Revisión de las ejecuciones y de la decisión justificada. La evidencia se completa fuera del aula. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: las rutas del repartidor

Un repartidor de un mercado debía saber a qué zonas podía llegar desde el almacén y cuál era la ruta con menos calles. Dibujó las zonas como puntos y las calles como líneas. Ese dibujo es un grafo, y recorrerlo permitió responder ambas preguntas sin probar caminos al azar.

**Activación de conocimientos previos**

¿Cómo le describirías el mapa de tu barrio a alguien que no lo conoce?

**Comprensión**

¿Qué representan los puntos y las líneas en el dibujo del repartidor?

### 1.7 Ubicación en el curso

- Unidad: U3 - Estructuras de datos e integración del producto.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Avance del producto en esta sesión: una práctica guiada de árboles y grafos con decisión de integración.

**Figura 1. Roadmap del producto de la unidad**

```mermaid
flowchart TB
    N13["S13: Dinámicas lineales"]
    N14["S14: No lineales"]
    N15["S15: Integración y Evaluación U3"]
    N16["S16: Continuación evaluación"]
    N13 --> N14 --> N15 --> N16
    classDef today fill:#ffe08a,stroke:#9a6b00,stroke-width:2px,color:#111;
    class N14 today;
```

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 2. Del arreglo al árbol y al grafo**

```mermaid
flowchart TB
    A["Estructura lineal: fila de datos"] --> B["¿Hay jerarquía entre los datos?"]
    B -->|Sí| C["Árbol: raíz, hijos y hojas"]
    B -->|"Hay conexiones en cualquier dirección"| D["Grafo: vértices y aristas"]
    C --> E["Árbol binario de búsqueda: ordenado"]
    D --> F["Recorridos: anchura y profundidad"]
```

Lectura del diagrama: una fila (lista, pila, cola) basta cuando los datos se siguen uno tras otro. Si hay una jerarquía (categorías y subcategorías) se usa un árbol; si hay conexiones libres (zonas conectadas por calles) se usa un grafo.

### 2.2 Árboles

Un **árbol** es una estructura jerárquica formada por **nodos**. Parte de un nodo **raíz**; cada nodo puede tener **hijos**, y los nodos sin hijos se llaman **hojas**.

**Tabla 2. Vocabulario de árboles**

| Término | Significado |
|---|---|
| Raíz | El nodo de arriba, sin padre |
| Hoja | Nodo sin hijos |
| Hijo, padre | Nodo conectado hacia abajo o hacia arriba |
| Nivel y altura | Cantidad de niveles del árbol |

Un **árbol binario** limita a dos los hijos de cada nodo (izquierdo y derecho). Un **árbol binario de búsqueda** (ABB) agrega una regla: todo dato **menor** que un nodo va a su izquierda y todo dato **mayor** va a su derecha. Gracias a esa regla, buscar un dato exige recorrer un solo camino de la raíz hacia abajo.

**Figura 3. Árbol binario de búsqueda con siete datos**

```mermaid
flowchart TB
    N50(("50")) --> N30(("30"))
    N50 --> N70(("70"))
    N30 --> N20(("20"))
    N30 --> N40(("40"))
    N70 --> N60(("60"))
    N70 --> N80(("80"))
```

**Tabla 3. Recorridos de un árbol binario**

| Recorrido | Orden de visita | Resultado con el árbol de la figura |
|---|---|---|
| En orden | Izquierdo, nodo, derecho | `20 30 40 50 60 70 80` (queda ordenado) |
| Pre-orden | Nodo, izquierdo, derecho | `50 30 20 40 70 60 80` |
| Post-orden | Izquierdo, derecho, nodo | `20 40 30 60 80 70 50` |

**`ArbolBinario.java`**

```java
import java.util.ArrayList;
import java.util.List;

public class ArbolBinario {

    private static class Nodo {
        int dato;
        Nodo izquierdo;
        Nodo derecho;

        Nodo(int dato) {
            this.dato = dato;
        }
    }

    private Nodo raiz;
    private int cantidad;

    // Inserta el dato. Devuelve false si ya existía (no se admiten repetidos).
    public boolean insertar(int dato) {
        if (buscar(dato)) {
            return false;
        }
        raiz = insertar(raiz, dato);
        cantidad++;
        return true;
    }

    private Nodo insertar(Nodo nodo, int dato) {
        if (nodo == null) {
            return new Nodo(dato);
        }
        if (dato < nodo.dato) {
            nodo.izquierdo = insertar(nodo.izquierdo, dato);
        } else {
            nodo.derecho = insertar(nodo.derecho, dato);
        }
        return nodo;
    }

    public boolean buscar(int dato) {
        Nodo actual = raiz;
        while (actual != null) {
            if (dato == actual.dato) {
                return true;
            }
            actual = dato < actual.dato ? actual.izquierdo : actual.derecho;
        }
        return false;
    }

    public int cantidad() {
        return cantidad;
    }

    // Altura: cantidad de niveles. Un árbol vacío tiene altura 0.
    public int altura() {
        return altura(raiz);
    }

    private int altura(Nodo nodo) {
        if (nodo == null) {
            return 0;
        }
        return 1 + Math.max(altura(nodo.izquierdo), altura(nodo.derecho));
    }

    public List<Integer> enOrden() {
        List<Integer> resultado = new ArrayList<>();
        enOrden(raiz, resultado);
        return resultado;
    }

    private void enOrden(Nodo nodo, List<Integer> resultado) {
        if (nodo != null) {
            enOrden(nodo.izquierdo, resultado);
            resultado.add(nodo.dato);
            enOrden(nodo.derecho, resultado);
        }
    }

    public List<Integer> preOrden() {
        List<Integer> resultado = new ArrayList<>();
        preOrden(raiz, resultado);
        return resultado;
    }

    private void preOrden(Nodo nodo, List<Integer> resultado) {
        if (nodo != null) {
            resultado.add(nodo.dato);
            preOrden(nodo.izquierdo, resultado);
            preOrden(nodo.derecho, resultado);
        }
    }

    public List<Integer> postOrden() {
        List<Integer> resultado = new ArrayList<>();
        postOrden(raiz, resultado);
        return resultado;
    }

    private void postOrden(Nodo nodo, List<Integer> resultado) {
        if (nodo != null) {
            postOrden(nodo.izquierdo, resultado);
            postOrden(nodo.derecho, resultado);
            resultado.add(nodo.dato);
        }
    }
}
```

**Limitación consciente:** si los datos llegan ya ordenados (1, 2, 3, 4, 5), el ABB se convierte en una cadena y buscar vuelve a costar `n` pasos. Existen árboles que se reequilibran solos, que quedan fuera de este curso.

### 2.3 Grafos

Un **grafo** es un conjunto de **vértices** conectados por **aristas**. A diferencia del árbol, no hay raíz ni jerarquía: cualquier vértice puede conectarse con cualquier otro. Sirve para modelar mapas, redes y relaciones.

**Figura 4. Grafo de zonas de reparto**

```mermaid
flowchart TB
    A["Almacén"] --- C["Centro"]
    A --- N["Norte"]
    C --- S["Sur"]
    N --- S
    S --- P["Puerto"]
    I["Isla"] --- F["Faro"]
```

Se representa con una **lista de adyacencia**: para cada vértice, la lista de sus vecinos. Hay dos recorridos básicos:

| Recorrido | Cómo avanza | Estructura auxiliar | Sirve para |
|---|---|---|---|
| Anchura | Visita primero a todos los vecinos cercanos, nivel por nivel | Cola | Encontrar el camino con menos aristas |
| Profundidad | Sigue un camino hasta el final y luego retrocede | Recursión (pila) | Explorar todo lo alcanzable |

**`Grafo.java`**

```java
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class Grafo {

    // Lista de adyacencia: para cada vértice, la lista de sus vecinos.
    private final Map<String, List<String>> vecinos = new LinkedHashMap<>();

    public void agregarVertice(String vertice) {
        vecinos.putIfAbsent(vertice, new ArrayList<>());
    }

    // Conexión en ambos sentidos (grafo no dirigido).
    public void agregarArista(String a, String b) {
        agregarVertice(a);
        agregarVertice(b);
        if (!vecinos.get(a).contains(b)) {
            vecinos.get(a).add(b);
            vecinos.get(b).add(a);
        }
    }

    public int cantidadVertices() {
        return vecinos.size();
    }

    // Recorrido en anchura: visita primero todos los vecinos cercanos.
    public List<String> anchura(String inicio) {
        List<String> visitados = new ArrayList<>();
        if (!vecinos.containsKey(inicio)) {
            return visitados;
        }
        Deque<String> cola = new ArrayDeque<>();
        cola.offer(inicio);
        visitados.add(inicio);
        while (!cola.isEmpty()) {
            String actual = cola.poll();
            for (String vecino : vecinos.get(actual)) {
                if (!visitados.contains(vecino)) {
                    visitados.add(vecino);
                    cola.offer(vecino);
                }
            }
        }
        return visitados;
    }

    // Recorrido en profundidad: avanza por un camino hasta el final antes de volver.
    public List<String> profundidad(String inicio) {
        List<String> visitados = new ArrayList<>();
        if (vecinos.containsKey(inicio)) {
            profundidad(inicio, visitados);
        }
        return visitados;
    }

    private void profundidad(String actual, List<String> visitados) {
        visitados.add(actual);
        for (String vecino : vecinos.get(actual)) {
            if (!visitados.contains(vecino)) {
                profundidad(vecino, visitados);
            }
        }
    }

    public boolean hayCamino(String origen, String destino) {
        return anchura(origen).contains(destino);
    }
}
```

**Error frecuente:** recorrer sin marcar los vértices visitados: el programa da vueltas por siempre en un ciclo. Por eso ambos recorridos consultan la lista `visitados` antes de avanzar.

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** construir un árbol binario de búsqueda y un grafo con sus recorridos, y evaluar si aportan valor al producto del `market` (Producto de la sesión en 1.4).

**Propósito de la actividad:** comprender cómo se organizan y recorren estas estructuras con una práctica guiada, sin obligación de integrarlas al producto final.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: una necesidad, poco código y una prueba. Compila los archivos de cada paso juntos: `javac -d out *.java`.

**Actividades para realizar:**

- **3.1** Dibujar un árbol binario de búsqueda.
- **3.2** Probar el árbol.
- **3.3** Mostrar una jerarquía de categorías.
- **3.4** Dibujar y probar un grafo.
- **3.5** Recorrer un mapa de reparto.
- **3.6** Decidir si aportan valor a tu producto.
- **3.7** Documentar y subir el avance.

### 3.1 Dibujar un árbol binario de búsqueda

**Necesidad:** entender dónde cae cada dato. Dibuja en papel el árbol que resulta de insertar `50, 30, 70, 20, 40, 60, 80` en ese orden. Compáralo con la figura de 2.2. Luego dibuja el que resulta de insertar `20, 30, 40, 50, 60, 70, 80`.

**Producto del paso:** tus dos dibujos y una frase que explique por qué el segundo es peor para buscar.

### 3.2 Probar el árbol

**Necesidad:** estar seguro de la inserción, la búsqueda y los tres recorridos.

**Tabla 4. Casos de prueba del árbol y del grafo**

| Caso | Resultado esperado |
|---|---|
| Árbol vacío | Cantidad `0`, altura `0`, no encuentra nada |
| Insertar siete datos balanceados | Altura `3` |
| Recorrido en orden | Los datos quedan ordenados |
| Pre-orden y post-orden | Los órdenes de la tabla de 2.2 |
| Insertar un repetido | Se rechaza y la cantidad no cambia |
| Datos ya ordenados | El árbol se vuelve una cadena (altura igual a la cantidad) |
| Grafo: anchura y profundidad | Los órdenes esperados desde `A` |
| Grafo: caminos | Hay camino dentro de la misma componente; no entre componentes |

**`ArbolBinarioTest.java`**

```java
public class ArbolBinarioTest {
    public static void main(String[] args) {
        ArbolBinario arbol = new ArbolBinario();
        Pruebas.verificar("árbol vacío: cantidad", 0, arbol.cantidad());
        Pruebas.verificar("árbol vacío: altura", 0, arbol.altura());
        Pruebas.verificar("árbol vacío no encuentra", false, arbol.buscar(10));

        int[] datos = {50, 30, 70, 20, 40, 60, 80};
        for (int d : datos) {
            arbol.insertar(d);
        }
        Pruebas.verificar("cantidad tras insertar 7", 7, arbol.cantidad());
        Pruebas.verificar("altura con 7 datos balanceados", 3, arbol.altura());
        Pruebas.verificar("recorrido en orden queda ordenado", "[20, 30, 40, 50, 60, 70, 80]", arbol.enOrden().toString());
        Pruebas.verificar("recorrido pre-orden", "[50, 30, 20, 40, 70, 60, 80]", arbol.preOrden().toString());
        Pruebas.verificar("recorrido post-orden", "[20, 40, 30, 60, 80, 70, 50]", arbol.postOrden().toString());

        Pruebas.verificar("busca un dato existente", true, arbol.buscar(60));
        Pruebas.verificar("busca un dato ausente", false, arbol.buscar(65));
        Pruebas.verificar("rechaza un repetido", false, arbol.insertar(40));
        Pruebas.verificar("la cantidad no cambia con el repetido", 7, arbol.cantidad());

        ArbolBinario lineal = new ArbolBinario();
        for (int d = 1; d <= 5; d++) {
            lineal.insertar(d);
        }
        Pruebas.verificar("datos ya ordenados forman una cadena", 5, lineal.altura());

        Pruebas.resumen();
    }
}
```

```powershell
javac -d out Pruebas.java ArbolBinario.java ArbolBinarioTest.java
java -cp out ArbolBinarioTest
```

Salida esperada:

```text
OK    árbol vacío: cantidad
OK    árbol vacío: altura
OK    árbol vacío no encuentra
   ...
13 de 13 pruebas correctas
```

**Producto del paso:** las 13 pruebas correctas.

### 3.3 Mostrar una jerarquía de categorías

**Necesidad:** mostrar las categorías del `market` con sus subcategorías. Aquí un nodo puede tener **cualquier cantidad de hijos**, así que es un árbol general: cada categoría guarda una lista de categorías hijas, y una función recursiva las recorre aumentando la sangría.

**`CategoriasArbol.java`**

```java
import java.util.ArrayList;
import java.util.List;

public class CategoriasArbol {

    // Un nodo de árbol general: puede tener cualquier cantidad de hijos.
    static class Categoria {
        String nombre;
        List<Categoria> hijas = new ArrayList<>();

        Categoria(String nombre) {
            this.nombre = nombre;
        }

        Categoria agregar(Categoria hija) {
            hijas.add(hija);
            return this;
        }
    }

    static void mostrar(Categoria categoria, int nivel) {
        System.out.println("  ".repeat(nivel) + "- " + categoria.nombre);
        for (Categoria hija : categoria.hijas) {
            mostrar(hija, nivel + 1);
        }
    }

    static int contar(Categoria categoria) {
        int total = 1;
        for (Categoria hija : categoria.hijas) {
            total += contar(hija);
        }
        return total;
    }

    public static void main(String[] args) {
        Categoria raiz = new Categoria("Market")
                .agregar(new Categoria("Tecnología")
                        .agregar(new Categoria("Periféricos"))
                        .agregar(new Categoria("Audio")))
                .agregar(new Categoria("Hogar")
                        .agregar(new Categoria("Cocina")));
        mostrar(raiz, 0);
        System.out.println("Categorías en total: " + contar(raiz));
    }
}
```

Salida esperada:

```text
- Market
  - Tecnología
    - Periféricos
    - Audio
  - Hogar
    - Cocina
Categorías en total: 6
```

**Producto del paso:** la salida y una frase que explique por qué la recursión es natural en un árbol.

### 3.4 Dibujar y probar un grafo

**Necesidad:** modelar zonas de reparto conectadas por calles. Dibuja el grafo de la figura de 2.3 y escribe a mano el recorrido en anchura y el recorrido en profundidad que esperas desde `Almacén`. Luego prueba la clase `Grafo`.

**`GrafoTest.java`**

```java
public class GrafoTest {
    public static void main(String[] args) {
        Grafo g = new Grafo();
        Pruebas.verificar("grafo vacío", 0, g.cantidadVertices());

        g.agregarArista("A", "B");
        g.agregarArista("A", "C");
        g.agregarArista("B", "D");
        g.agregarArista("C", "D");
        g.agregarArista("D", "E");
        g.agregarArista("X", "Y");

        Pruebas.verificar("cantidad de vértices", 7, g.cantidadVertices());
        Pruebas.verificar("anchura desde A", "[A, B, C, D, E]", g.anchura("A").toString());
        Pruebas.verificar("profundidad desde A", "[A, B, D, C, E]", g.profundidad("A").toString());
        Pruebas.verificar("hay camino de A a E", true, g.hayCamino("A", "E"));
        Pruebas.verificar("hay camino en sentido contrario", true, g.hayCamino("E", "A"));
        Pruebas.verificar("no hay camino a otra componente", false, g.hayCamino("A", "X"));
        Pruebas.verificar("inicio inexistente", "[]", g.anchura("Z").toString());

        g.agregarArista("A", "B");
        Pruebas.verificar("una arista repetida no duplica vecinos", "[A, B, C, D, E]", g.anchura("A").toString());

        Pruebas.resumen();
    }
}
```

```powershell
javac -d out Pruebas.java Grafo.java GrafoTest.java
java -cp out GrafoTest
```

Salida esperada:

```text
OK    grafo vacío
OK    cantidad de vértices
OK    anchura desde A
   ...
9 de 9 pruebas correctas
```

**Producto del paso:** las 9 pruebas correctas y tu predicción comparada con el resultado.

### 3.5 Recorrer un mapa de reparto

**Necesidad:** saber a qué zonas puede llegar un repartidor que sale del almacén.

**`RutasMarket.java`**

```java
public class RutasMarket {
    public static void main(String[] args) {
        // Zonas de reparto conectadas por calles
        Grafo mapa = new Grafo();
        mapa.agregarArista("Almacén", "Centro");
        mapa.agregarArista("Almacén", "Norte");
        mapa.agregarArista("Centro", "Sur");
        mapa.agregarArista("Norte", "Sur");
        mapa.agregarArista("Sur", "Puerto");
        mapa.agregarArista("Isla", "Faro");

        System.out.println("Anchura desde el almacén:     " + mapa.anchura("Almacén"));
        System.out.println("Profundidad desde el almacén: " + mapa.profundidad("Almacén"));
        System.out.println("¿Llega al puerto?  " + mapa.hayCamino("Almacén", "Puerto"));
        System.out.println("¿Llega al faro?    " + mapa.hayCamino("Almacén", "Faro"));
    }
}
```

```powershell
javac -d out Grafo.java RutasMarket.java
java -cp out RutasMarket
```

Salida esperada:

```text
Anchura desde el almacén:     [Almacén, Centro, Norte, Sur, Puerto]
Profundidad desde el almacén: [Almacén, Centro, Sur, Norte, Puerto]
¿Llega al puerto?  true
¿Llega al faro?    false
```

La isla y el faro forman una zona separada: no hay camino hacia ellos desde el almacén.

**Producto del paso:** la salida y la comparación con tu predicción del paso 3.4.

**Reto para quien termina antes** (elige uno; no está resuelto en la guía):

1. Agrega a `ArbolBinario` un método `minimo()` que devuelva el dato más pequeño.
2. Haz que el grafo devuelva cuántas aristas hay entre dos vértices usando la anchura.
3. Agrega una categoría nueva a `CategoriasArbol` con tres niveles de profundidad.

### 3.6 Decidir si aportan valor a tu producto

**Necesidad:** decidir con criterio. La rúbrica pide **comprender** árboles y grafos con la práctica guiada; **integrarlos al producto solo se exige cuando aportan valor**.

**Tabla 5. ¿Integrar árboles o grafos a tu producto?**

| Pregunta | Si la respuesta es sí |
|---|---|
| ¿Mis datos tienen una jerarquía natural (categorías, organigrama, carpetas)? | Un árbol puede aportar |
| ¿Necesito buscar ordenado y rápido con muchos datos? | Un ABB puede aportar, con la limitación de 2.2 |
| ¿Mis datos son conexiones entre elementos (rutas, relaciones)? | Un grafo puede aportar |
| ¿Mi problema se resuelve bien con listas y arreglos? | No fuerces la integración |

**Producto del paso:** una decisión escrita de 3 a 5 líneas: integras o no, y por qué. Ambas decisiones son válidas si están justificadas.

### 3.7 Documentar y subir el avance

Guarda los archivos en `portafolio/u3/s14/`.

```powershell
git add .
git commit -m "S14: arboles y grafos"
git tag s14
git push origin main --tags
```

**Producto del paso:** portafolio actualizado con la etiqueta `s14`.

**Evidencia de aprendizaje:** los dibujos del árbol y del grafo, la verificación manual de los recorridos con casos válidos, inválidos y de borde, la jerarquía de categorías ejecutada y tu decisión de integrar o no.

## 4. Crea: actividad autónoma

Tiempo: 2 h 30 min fuera del aula (HAA 2.5 h).

### 4.1 Actividad

Actividad autónoma literal del sílabo: «Resolver ejercicios introductorios de representación y recorrido de estructuras no lineales». Trabájalos sobre un ejemplo propio relacionado con tu **Proyecto Integrador Final**. Entrega:

- Un ejemplo propio (una jerarquía de tu dominio o un mapa de conexiones) modelado con un árbol o un grafo.
- Los recorridos ejecutados y explicados.
- La verificación manual de sus operaciones con casos válidos, de borde e inválidos (las pruebas automatizadas del ejemplo `market` son apoyo opcional).
- La **decisión justificada** de integrarlo o no a tu producto final.

Recuerda: la rúbrica del producto final exige la **evidencia de comprensión mediante una práctica guiada**; la integración solo se exige cuando aporta valor al caso.

### 4.2 Propósito

Demostrar que comprendes árboles y grafos con un ejemplo propio y decidir con criterio su lugar en tu producto.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de ciclo del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S14_ApellidoNombre.pdf
```

Adjunta las salidas de consola o capturas de la verificación manual, con la ejecución de casos válidos, de borde e inválidos.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas o salidas de consola con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Tu proyecto se beneficia de un árbol o de un grafo, o resuelve mejor con listas y arreglos? ¿Por qué?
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
- El ejemplo propio se modela con una estructura adecuada a la forma de los datos.
- Los recorridos se ejecutan y se explican con claridad.
- La verificación manual cubre casos válidos, de borde e inválidos con resultados esperados comprobados en consola.
- La decisión de integrar o no está justificada con el valor para el caso.
- El código es legible y los nombres expresan su propósito.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Qué estructura elegiste para tu ejemplo y por qué?
2. ¿Qué orden visita el recorrido que ejecutaste?
3. ¿Qué pasa si los datos de un ABB llegan ya ordenados?
4. ¿Por qué el grafo necesita marcar los vértices visitados?
5. Muestra un caso de la verificación manual y justifica si integrarías la estructura a tu producto.

### 4.6 Rúbrica de evaluación

**Tabla 6. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Modelado del ejemplo* | 25 | Elige la estructura según la forma de los datos y lo justifica. | Estructura correcta con justificación parcial. | Estructura poco adecuada al ejemplo. | No modela el ejemplo. | |
| 2. Recorridos* | 25 | Ejecuta y explica los recorridos con el orden esperado. | Recorridos correctos con explicación parcial. | Recorridos con errores de orden. | No recorre la estructura. | |
| 3. Verificación manual* | 25 | Casos válidos, de borde e inválidos verificados en consola. | Verificación correcta con casos parciales. | Solo el caso normal. | No verifica. | |
| 4. Decisión de integración* | 25 | Decide con criterio de valor para el caso, sea que integre o no. | Decisión correcta con argumentos parciales. | Decide sin argumentos. | No decide. | |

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

**Resumen breve:** recorriste un árbol y un grafo, los probaste y decidiste con criterio si aportan valor a tu producto.

**Dinámica participativa:** en una ronda, cada estudiante dice si integrará un árbol o un grafo en su producto y por qué.

**Metacognición:** ¿cómo reconoces la forma de los datos antes de elegir la estructura?

**Proyección:** en S15 integrarás todo lo aprendido en la solución CLI final y la sustentarás.

## Bibliografía

Fuentes del sílabo 2027-1 (sección IX):

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill. ISBN 978-607-15-1468-4.
- De la Cueva Hernández, V. M., González Guerra, L. H., & Salinas Gurrión, E. G. (2024). *Estructuras de datos y algoritmos fundamentales*. Editorial Digital del Tecnológico de Monterrey. ISBN 978-607-501-622-1.
- Lévano Rodríguez, D., & Cerdán León, F. E. (2025). *Fundamentos de programación con Java*. Universidad Peruana Unión. ISBN 978-612-304-792-4.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. <https://docs.oracle.com/en/java/javase/21/>
- Lee, K. D., & Hubbard, S. (2024). *Data Structures and Algorithms with Python: With an Introduction to Multiprocessing* (2.ª ed.). Springer. ISBN 978-3-031-42208-9.

