# S7 - Estructuras repetitivas condicionales y menús

Semana 7: 18/04/2027 - 24/04/2027 · HAA: 2.5 h

## 1. Introducción

Tiempo: 20 min.

### 1.1 Presentación de la sesión

Una aplicación de consola no se cierra después de hacer una sola cosa: espera a que el usuario decida. Tampoco debería caerse si alguien escribe una letra donde se pedía un número. Hoy construyes el esqueleto de tu aplicación: un menú que se repite y datos de entrada que se validan.

### 1.2 Índice

1. Estructuras repetitivas condicionales: `while` y `do-while`.
2. Centinelas y condiciones de parada.
3. Validación de datos de entrada.
4. Menús repetitivos.

### 1.3 Propósito de aprendizaje

Al concluir la clase, estarás en condiciones de:

- **Construir** un menú repetitivo y **validar** opciones y datos de entrada con condiciones de salida que siempre se cumplen.

### 1.4 Producto de sesión

Programas `ContarDigitos`, `ValidacionEntrada`, `PromedioCentinela`, `MenuMarket` y `NumeroSecreto`, y el menú repetitivo del `market`.

### 1.5 Metodología

Se articulan las estrategias del apartado VI del sílabo: **Aprendizaje Basado en Problemas (ABP)**, **Estudios de caso**, **Proyectos**, **Desarrollo incremental y verificación manual**, **Desarrollo guiado por especificaciones** y **Aprendizaje servicio**, con el portafolio orientado a un beneficiario real y una reflexión sobre el impacto y la responsabilidad social.

**Tabla 1. Metodología de la sesión**

| Actividades a Realizar en el Periodo | Orientaciones generales (Orientaciones Metodológicas) | Material de estudio recomendado |
|---|---|---|
| Revisión previa individual | Revisar el portafolio de S6. Recordar cómo se usan contadores y acumuladores en ciclos definidos. | Guía de la sesión 6 y esta guía. |
| Clase presencial | Bajo **Aprendizaje Basado en Problemas (ABP)** y **Desarrollo incremental y verificación manual**, el docente escribe en vivo el menú y la validación; cada estudiante los replica y los adapta al menú de su proyecto. Se aplica **Desarrollo guiado por especificaciones**: primero se definen las opciones, la condición de salida y la secuencia con que se verificará el menú. | Pasos 3.1 a 3.7 de esta guía. |
| Evaluación formativa | Revisión del menú ejecutando con la secuencia de verificación manual. La evidencia se completa fuera del aula. | Indicaciones de entrega (4.3), rúbrica de evaluación (4.6). |

### 1.6 Motivación de la sesión

#### 1.6.1 Caso: el cajero que se cerraba solo

El programa de caja de una tienda se cerraba cada vez que el cajero escribía una letra por error, y los datos del día se perdían. Otro cierre ocurría al terminar una venta: no había menú, el programa atendía una sola compra. Con un menú repetitivo y entradas validadas, el cajero trabaja todo el turno sin reiniciar nada.

**Activación de conocimientos previos**

¿Qué ocurre en un programa que pide un número si el usuario escribe una letra?

**Comprensión**

¿Qué dos cambios permiten al cajero trabajar todo el turno sin reiniciar el programa?

### 1.7 Ubicación en el curso

- Unidad: U2 - Estructuras repetitivas y operaciones algorítmicas.
- Producto del curso: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
- Producto de unidad: Portafolio de Soluciones Modulares y Procesamiento Iterativo de Datos.
- Avance del producto en esta sesión: menú repetitivo con validación de datos.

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
    class N7 today;
```

## 2. Explica

Tiempo: 25 min.

### 2.1 Arquitectura de la sesión

**Figura 2. `while` y `do-while`**

```mermaid
flowchart TB
    subgraph W["while: evalúa antes"]
        W1{"¿Condición?"} -->|Sí| W2["Cuerpo"] --> W1
        W1 -->|No| W3["Sigue"]
    end
    subgraph DW["do-while: evalúa después"]
        D1["Cuerpo"] --> D2{"¿Condición?"}
        D2 -->|Sí| D1
        D2 -->|No| D3["Sigue"]
    end
```

Lectura del diagrama: `while` puede no ejecutar el cuerpo ni una vez; `do-while` lo ejecuta **siempre al menos una vez**. Por eso `do-while` es natural para un menú: primero se muestra y luego se decide si se repite.

### 2.2 Estructuras repetitivas condicionales

Una estructura repetitiva **condicional** repite mientras se cumpla una condición, sin saber de antemano cuántas vueltas serán. Depende de lo que haga el usuario o de los datos.

**Tabla 2. Diferencias entre `while` y `do-while`**

| | `while` | `do-while` |
|---|---|---|
| Evalúa la condición | Antes del cuerpo | Después del cuerpo |
| Mínimo de ejecuciones | Cero | Una |
| Ejemplo | Contar los dígitos de un número | Menú que se muestra al menos una vez |

**`ContarDigitos.java`**

```java
import java.util.Scanner;

public class ContarDigitos {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Número entero positivo: ");
        int numero = sc.nextInt();

        int digitos = 0;
        int resto = numero;
        while (resto > 0) {      // no se sabe cuántas vueltas: depende del número
            resto = resto / 10;
            digitos++;
        }
        System.out.println(numero + " tiene " + digitos + " dígitos");
    }
}
```

**Error frecuente:** olvidar actualizar la variable de la condición dentro del cuerpo: el ciclo no termina. Antes de ejecutar, pregúntate: ¿qué línea del cuerpo acerca la condición a ser falsa?

### 2.3 Centinelas y condiciones de parada

Un **centinela** es un valor especial que indica "terminé" (por ejemplo `-1` al ingresar notas). La **condición de parada** es la que decide cuándo sale el ciclo. Todo ciclo condicional necesita una condición de parada que **pueda** cumplirse.

**Tabla 3. Condiciones de parada más comunes**

| Condición de parada | Ejemplo |
|---|---|
| Centinela | Se ingresan notas hasta escribir `-1` |
| Dato válido | Se repite la pregunta hasta que el dato cumpla las reglas |
| Opción de salida | El menú se repite hasta elegir `3. Salir` |
| Límite de intentos | Se permiten tres intentos de contraseña |

**`PromedioCentinela.java`**

```java
import java.util.Locale;
import java.util.Scanner;

public class PromedioCentinela {
    public static void main(String[] args) {
        Locale.setDefault(Locale.US);
        Scanner sc = new Scanner(System.in);

        final int CENTINELA = -1;       // valor que indica "terminé"
        double suma = 0;
        int cantidad = 0;

        System.out.print("Nota (-1 para terminar): ");
        double nota = sc.nextDouble();
        while (nota != CENTINELA) {
            suma += nota;
            cantidad++;
            System.out.print("Nota (-1 para terminar): ");
            nota = sc.nextDouble();
        }

        if (cantidad == 0) {
            System.out.println("No se ingresaron notas.");
        } else {
            System.out.printf("Notas ingresadas: %d%n", cantidad);
            System.out.printf("Promedio: %.2f%n", suma / cantidad);
        }
    }
}
```

Salida esperada:

```text
Nota (-1 para terminar): 14
Nota (-1 para terminar): 16
Nota (-1 para terminar): 12
Nota (-1 para terminar): -1
Notas ingresadas: 3
Promedio: 14.00
```

Observa que el programa también contempla el caso límite en que el usuario escribe `-1` de inmediato: no divide entre cero.

### 2.4 Validación de datos de entrada

**Validar** es comprobar que un dato sirve antes de usarlo. Un ciclo de validación repite la pregunta hasta recibir un dato correcto. Para no fallar cuando el usuario escribe texto en lugar de un número, el dato se lee como texto (`nextLine()`) y se convierte dentro de un `try ... catch`: si la conversión falla, Java lanza un `NumberFormatException` que se captura y se vuelve a pedir el dato.

**`ValidacionEntrada.java`**

```java
import java.util.Scanner;

public class ValidacionEntrada {

    // Pide un entero entre min y max; repite hasta que el dato sea válido.
    public static int leerEntero(Scanner sc, String mensaje, int min, int max) {
        while (true) {
            System.out.print(mensaje);
            String linea = sc.nextLine().trim();
            try {
                int valor = Integer.parseInt(linea);
                if (valor >= min && valor <= max) {
                    return valor;
                }
                System.out.println("  Debe estar entre " + min + " y " + max + ".");
            } catch (NumberFormatException e) {
                System.out.println("  \"" + linea + "\" no es un número entero.");
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int stock = leerEntero(sc, "Stock (0 a 1000): ", 0, 1000);
        System.out.println("Stock registrado: " + stock);
    }
}
```

Salida esperada:

```text
Stock (0 a 1000): abc
  "abc" no es un número entero.
Stock (0 a 1000): -3
  Debe estar entre 0 y 1000.
Stock (0 a 1000): 5000
  Debe estar entre 0 y 1000.
Stock (0 a 1000): 250
Stock registrado: 250
```

### 2.5 Menús repetitivos

Un **menú repetitivo** es el corazón de una aplicación de consola: muestra opciones, lee una, ejecuta la acción y vuelve a mostrar, hasta que el usuario elige salir.

**Tabla 4. Estructura de un menú repetitivo**

| Parte | Cómo se resuelve |
|---|---|
| Mostrar las opciones | Un procedimiento `mostrarMenu()` |
| Leer y validar la opción | Una función `leerOpcion(...)` que devuelve el número |
| Ejecutar la acción | Un `switch` que llama a una función por opción |
| Repetir hasta salir | Un `do-while` con la condición `opcion != SALIR` |

## 3. Aplica: actividad práctica guiada

Tiempo: 2h.

**Actividad:** programación guiada de ciclos condicionales, validación y el menú repetitivo del `market` (Producto de la sesión en 1.4).

**Propósito de la actividad:** construir la navegación de la aplicación y blindarla contra datos inválidos.

**Orientaciones metodológicas:** se avanza por incrementos pequeños: una necesidad, poco código y una prueba. Si te atrasas, copia de la guía lo que te falta y continúa con el grupo.

**Actividades para realizar:**

- **3.1** Repetir mientras se cumpla una condición.
- **3.2** Parar con un centinela.
- **3.3** Validar datos de entrada.
- **3.4** Construir el menú repetitivo.
- **3.5** Probar el flujo completo.
- **3.6** Jugar con el número secreto.
- **3.7** Documentar y subir el avance.

### 3.1 Repetir mientras se cumpla una condición

**Necesidad:** contar los dígitos de un número sin saber cuántos tiene. Ejecuta `ContarDigitos.java` (2.2) con `7`, `12345` y `1000000`. Luego haz una **traza**: para `345`, anota el valor de `resto` y `digitos` al final de cada vuelta.

**Tabla 5. Traza de `ContarDigitos` con el número 345**

| Vuelta | `resto` | `digitos` |
|---|---|---|
| Inicio | 345 | 0 |
| 1 | 34 | 1 |
| 2 | 3 | 2 |
| 3 | 0 | 3 |

**Producto del paso:** tu traza para otro número, como `9087`.

### 3.2 Parar con un centinela

**Necesidad:** calcular el promedio de cuantas notas ingrese el usuario. Ejecuta `PromedioCentinela.java` (2.3) con `14, 16, 12, -1`. Después escribe `-1` de inmediato y comprueba que el programa no falla.

**Producto del paso:** las dos ejecuciones y su explicación de por qué no hay división entre cero.

### 3.3 Validar datos de entrada

**Necesidad:** que el programa no acepte un stock con letras ni fuera de rango. Ejecuta `ValidacionEntrada.java` (2.4) con las entradas `abc`, `-3`, `5000` y `250`. Reutilizarás `leerEntero` en todo el proyecto: guárdala en tu portafolio.

**Producto del paso:** la ejecución con los cuatro datos y la lista de lo que el programa rechazó.

**Error frecuente:** `InputMismatchException` al usar `nextInt()` con texto. La función `leerEntero` lo evita porque lee texto y convierte dentro de `try ... catch`.

### 3.4 Construir el menú repetitivo

**Necesidad:** el cajero del `market` registra y lista productos sin reiniciar el programa. El programa separa **mostrar**, **leer**, **registrar** y **listar** en funciones, y `main` solo coordina.

**`MenuMarket.java`**

```java
import java.util.Locale;
import java.util.Scanner;

public class MenuMarket {
    static final int CAPACIDAD = 10;

    public static void mostrarMenu() {
        System.out.println();
        System.out.println("=== MARKET ===");
        System.out.println("1. Registrar producto");
        System.out.println("2. Listar productos");
        System.out.println("3. Salir");
    }

    public static int leerOpcion(Scanner sc, int min, int max) {
        while (true) {
            System.out.print("Opción: ");
            String linea = sc.nextLine().trim();
            try {
                int opcion = Integer.parseInt(linea);
                if (opcion >= min && opcion <= max) {
                    return opcion;
                }
            } catch (NumberFormatException e) {
                // se ignora: se vuelve a pedir
            }
            System.out.println("Opción inválida. Elige entre " + min + " y " + max + ".");
        }
    }

    // Registra un producto y devuelve la nueva cantidad de productos.
    public static int registrar(Scanner sc, String[] nombres, double[] precios, int cantidad) {
        if (cantidad == CAPACIDAD) {
            System.out.println("No hay espacio: capacidad máxima alcanzada.");
            return cantidad;
        }
        System.out.print("  Nombre: ");
        nombres[cantidad] = sc.nextLine().trim();
        System.out.print("  Precio: ");
        precios[cantidad] = Double.parseDouble(sc.nextLine().trim());
        System.out.println("  Producto registrado.");
        return cantidad + 1;
    }

    public static void listar(String[] nombres, double[] precios, int cantidad) {
        if (cantidad == 0) {
            System.out.println("No hay productos registrados.");
            return;
        }
        for (int i = 0; i < cantidad; i++) {
            System.out.printf("  %d. %-12s S/ %.2f%n", i + 1, nombres[i], precios[i]);
        }
    }

    public static void main(String[] args) {
        Locale.setDefault(Locale.US);
        Scanner sc = new Scanner(System.in);
        String[] nombres = new String[CAPACIDAD];
        double[] precios = new double[CAPACIDAD];
        int cantidad = 0;

        int opcion;
        do {
            mostrarMenu();
            opcion = leerOpcion(sc, 1, 3);
            switch (opcion) {
                case 1:
                    cantidad = registrar(sc, nombres, precios, cantidad);
                    break;
                case 2:
                    listar(nombres, precios, cantidad);
                    break;
                default:
                    System.out.println("¡Hasta pronto!");
            }
        } while (opcion != 3);
    }
}
```

Compila y ejecuta:

```powershell
java MenuMarket.java
```

Salida esperada:

```text
=== MARKET ===
1. Registrar producto
2. Listar productos
3. Salir
Opción: 2
No hay productos registrados.

Opción: x
Opción inválida. Elige entre 1 y 3.
...
```

**Producto del paso:** el menú funcionando con las opciones 1, 2 y 3.

**Error frecuente:** el menú se muestra una vez y se cierra. Revisa que el `do-while` tenga la condición `opcion != 3`.

### 3.5 Probar el flujo completo

Un flujo se prueba con una **secuencia**, no con un solo dato. Ejecuta esta secuencia y anota si cada paso se comporta como esperas:

**Tabla 6. Secuencia de prueba del menú**

| Entrada | Resultado esperado |
|---|---|
| `2` | "No hay productos registrados." |
| `x` | "Opción inválida" y vuelve a pedir |
| `7` | "Opción inválida" y vuelve a pedir |
| `1`, `Arroz`, `4.50` | "Producto registrado." |
| `1`, `Leche`, `3.80` | "Producto registrado." |
| `2` | Lista los dos productos |
| `3` | "¡Hasta pronto!" y termina |

**Producto del paso:** la secuencia ejecutada, con una marca de aprobado o fallido en cada fila.

### 3.6 Jugar con el número secreto

**Necesidad:** practicar un ciclo condicional con un dato aleatorio. El programa elige un número del 1 al 10 y pide intentos hasta que el usuario acierte.

**`NumeroSecreto.java`**

```java
import java.util.Random;
import java.util.Scanner;

public class NumeroSecreto {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int secreto = new Random().nextInt(10) + 1;     // de 1 a 10

        int intentos = 0;
        int intento;
        do {
            System.out.print("Adivina (1 a 10): ");
            intento = sc.nextInt();
            intentos++;
            if (intento < secreto) {
                System.out.println("  Es mayor.");
            } else if (intento > secreto) {
                System.out.println("  Es menor.");
            }
        } while (intento != secreto);

        System.out.println("¡Acertaste en " + intentos + " intentos!");
    }
}
```

**Producto del paso:** el juego ejecutado hasta acertar.

**Reto para quien termina antes** (elige uno; no está resuelto en la guía):

1. Limita el juego a cinco intentos y avisa si pierde.
2. Agrega al menú del `market` la opción "Salir" con confirmación ("¿Seguro? s/n").
3. Simula un cajero: pide un PIN y permite solo tres intentos antes de bloquear.

### 3.7 Documentar y subir el avance

Guarda los programas en `portafolio/u2/nivel2-intermedio/`, actualiza el `README.md` y sube el avance:

```powershell
git add .
git commit -m "S7: ciclos condicionales, validacion y menu repetitivo"
git tag s07
git push origin main --tags
```

**Producto del paso:** portafolio actualizado con la etiqueta `s07`.

**Evidencia de aprendizaje:** programas con `while` y `do-while`, centinela, validación con `try ... catch`, menú repetitivo del `market` y la secuencia de prueba ejecutada.

## 4. Crea: actividad autónoma

Tiempo: 2 h 30 min fuera del aula (HAA 2.5 h).

### 4.1 Actividad

Mejorar la navegación, las condiciones de salida y la validación del menú.

Toma el menú de tu proyecto y mejóralo: al menos **tres opciones y una de salida**, validación de la opción y de los datos de entrada, condiciones de salida que siempre se cumplan y una función por opción. Entrega también la **secuencia de verificación manual** del menú, como la de 3.5, ejecutada contra tu programa con entradas válidas, inválidas y la de salida.

Además, resuelve **dos problemas** del banco siguiente.

**Tabla 7. Banco de problemas con ciclos condicionales**

| N.º | Problema | Idea clave |
|---|---|---|
| 1 | Promedio con centinela | Condición de parada con valor especial |
| 2 | Validador de número positivo | `do-while` y mensaje de error |
| 3 | Cajero automático con PIN y tres intentos | Contador de intentos |
| 4 | Menú de operaciones matemáticas (sumar, restar, salir) | Menú repetitivo |
| 5 | Mayor y menor de una cantidad de números dada | Variables de comparación |
| 6 | Conjetura de Collatz | `while` con dos caminos |
| 7 | Máximo común divisor (Euclides) | `while` con residuo |
| 8 | Suma separada de números pares e impares | Dos acumuladores |

### 4.2 Propósito

Demostrar que puedes construir la navegación de una aplicación y blindar sus entradas, sobre el menú de tu propio proyecto.

Esta actividad autónoma se desarrolla sobre el proyecto de fin de ciclo del equipo. El producto de la unidad se construye por acumulación de los avances de cada sesión; por eso, la evidencia de esta sesión debe incorporarse a la documentación del proyecto.

### 4.3 Indicaciones

Entrega un PDF con el siguiente nombre:

```text
S07_ApellidoNombre.pdf
```

Cada captura o salida de consola del informe debe mostrar las entradas y los resultados obtenidos, sin recortar la ejecución.

#### 4.3.1 Estructura del informe

**Datos del estudiante:** nombre, equipo, sesión, rol o aporte realizado, link de GitHub.

**Evidencia técnica:** capturas o salidas de consola con una breve explicación, organizadas en los mismos bloques de la rúbrica (4.6).

**Error o hallazgo:** un error real diagnosticado.

**Reflexión técnica breve** (5 a 8 líneas):

```text
¿Qué entrada inválida te hizo fallar el programa y cómo lo corregiste?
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
- El menú del proyecto tiene al menos tres opciones y una de salida.
- La opción se valida con una función y el programa no se cierra con entradas inválidas.
- Cada opción usa una función y `main` solo coordina.
- Se entrega la secuencia de verificación manual del menú ejecutada con entradas válidas, inválidas y la de salida.
- Las condiciones de salida se cumplen y el menú no produce repeticiones infinitas.
- Dos problemas del banco están resueltos con condiciones de parada correctas.
- Incluye un error o hallazgo, la reflexión y el Anexo de feedback.

### 4.5 Preguntas de defensa

1. ¿Cuándo usarías `while` y cuándo `do-while`?
2. ¿Cuál es la condición de parada de tu menú?
3. ¿Qué pasa si el usuario escribe una letra donde pides un número?
4. ¿Por qué cada opción es una función?
5. Escribe en vivo una entrada inválida y muestra qué hace tu programa.

### 4.6 Rúbrica de evaluación

**Tabla 8. Rúbrica de evaluación**

| Criterio | Peso (%) | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Nivel obtenido |
|---|---:|---|---|---|---|---:|
| 1. Control de ciclos condicionales* | 25 | Las condiciones de parada son correctas y nunca producen repeticiones infinitas. | Condiciones correctas con un caso límite mejorable. | Un ciclo puede no terminar en algún caso. | Los ciclos no controlan su parada. | |
| 2. Validación de entradas* | 25 | Valida tipo y rango, y vuelve a pedir el dato sin cerrarse. | Valida el rango pero no el tipo, o al revés. | La validación falla con algunas entradas. | No valida. | |
| 3. Menú repetitivo del proyecto* | 25 | Menú con función por opción, opción de salida y navegación sin errores. | Menú correcto con detalles menores. | Menú que no se repite o mezcla las funciones. | No hay menú. | |
| 4. Verificación manual del flujo* | 25 | Secuencia completa con entradas válidas, inválidas y la salida. | Secuencia correcta con casos incompletos. | Verificación con un solo camino. | No verifica el flujo. | |

\* Agregado manual (el criterio no es cita literal del sílabo).

Nota final = suma de (`Peso` / 100 × `Puntos del nivel obtenido`) = ____ / 20.

Para usar la rúbrica con IA, solicita:

```text
Evalúa el PDF usando la rúbrica de la sesión (A=20, B=15, C=10, D=5).
Justifica cada nivel y comprueba la coherencia entre entradas, condiciones de parada y resultados.
Calcula la nota: suma de (Peso/100 × Puntos). Indica 2 fortalezas y 2 recomendaciones.
```

## 5. Cierre

Tiempo: 5 min.

**Resumen breve:** tu aplicación ya tiene un menú que se repite hasta salir y entradas que no la hacen fallar.

**Dinámica participativa:** en una ronda, cada estudiante dice la entrada inválida más rara que probó.

**Metacognición:** ¿cómo decides qué datos validar y cuáles no?

**Proyección:** en S8 trabajarás ciclos anidados, procesamiento acumulativo, búsqueda y ordenamiento básico.

## Bibliografía

- Joyanes Aguilar, L. (2020). *Fundamentos de programación: algoritmos, estructura de datos y objetos* (5.ª ed.). McGraw-Hill.
- De la Cueva Hernández, V. M., González Guerra, L. H., & Salinas Gurrión, E. G. (2024). *Estructuras de datos y algoritmos fundamentales*. Editorial Digital del Tecnológico de Monterrey.
- Lévano Rodríguez, D., & Cerdán León, F. E. (2025). *Fundamentos de programación con Java*. Universidad Peruana Unión.
- Oracle. (s. f.). *Java Platform, Standard Edition 21 documentation*. https://docs.oracle.com/en/java/javase/21/
- PSeInt: https://pseint.sourceforge.net/

