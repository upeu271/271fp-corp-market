# Fundamentos de Programación 2027-1

Curso del primer ciclo de Ingeniería de Sistemas: el estudiante aprende a construir algoritmos eficientes en Java, desde la secuencia hasta una aplicación de consola completa con datos que se conservan entre ejecuciones.

**Repositorio:** [upeu271/271fp-corp-market](https://github.com/upeu271/271fp-corp-market)

**Referencia (ciclo 2026-2):** [262fp.github.io/market-cli](https://262fp.github.io/market-cli/)

## Producto del curso

Producto del curso = Producto U3:

```text
Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.
```

Resultado esperado del curso: Al finalizar el curso el alumno desarrolla una aplicación de consola aplicando lógica computacional, estructuras de control, subprogramas y estructuras básicas de datos, para resolver un problema de negocio simple mediante programación estructurada.

## Contenido

### U1: Estructuras secuenciales y condicionales

Producto U1: Portafolio de Soluciones Algorítmicas: de la secuencia a la toma de decisiones.

Resultado esperado U1: El estudiante construye un portafolio de soluciones algorítmicas organizado en tres niveles, con pruebas y documentación breve.

| Sesión | Tema (sílabo) | Parte del producto | Trabajo principal |
|---|---|---|---|
| [S1](sesiones/S01_Introduccion_Programacion.md) | Introducción a la programación | Algoritmo, pseudocódigo y modelo Entrada-Proceso-Salida | Representar y ejecutar los primeros algoritmos. |
| [S2](sesiones/S02_Programacion_Secuencial.md) | Programación secuencial | Cálculos con operadores y conversiones | Resolver problemas secuenciales con casos calculados a mano. |
| [S3](sesiones/S03_Programacion_Condicional.md) | Programación condicional | Decisiones y validaciones | Condicionales simples, compuestas, múltiples y anidadas con valores frontera. |
| [S4](sesiones/S04_Funciones_Desarrollo_Pruebas.md) | Funciones y desarrollo guiado por pruebas | Funciones y pruebas | Reorganizar las soluciones en funciones con pruebas escritas primero. |
| [S5](sesiones/S05_Evaluacion_Unidad_1.md) | Evaluación de la Unidad I | Portafolio de la Unidad I | Examen teórico-práctico y sustentación del portafolio. |

### U2: Estructuras repetitivas y operaciones algorítmicas

Producto U2: Portafolio de Soluciones Modulares y Procesamiento Iterativo de Datos.

Resultado esperado U2: El estudiante construye un portafolio de soluciones modulares que procesa datos con ciclos y arreglos y conserva su estado en un archivo.

| Sesión | Tema (sílabo) | Parte del producto | Trabajo principal |
|---|---|---|---|
| [S6](sesiones/S06_Repetitivas_Definidas_Arreglos.md) | Estructuras repetitivas definidas y arreglos unidimensionales | Ciclos y primer arreglo | Contadores, acumuladores, series y registro en un arreglo. |
| [S7](sesiones/S07_Repetitivas_Condicionales_Menus.md) | Estructuras repetitivas condicionales y menús | Menú y validación de entradas | Centinelas, `while`, `do-while` y menú repetitivo. |
| [S8](sesiones/S08_Anidados_Recursividad_Acumulativo.md) | Ciclos anidados, recursividad y procesamiento acumulativo | Algoritmos de procesamiento | Totales, búsqueda, ordenamiento y recursividad, con pruebas. |
| [S9](sesiones/S09_Operaciones_Arreglos.md) | Operaciones con arreglos | Gestión de datos en arreglos | Registrar, consultar, actualizar y eliminar con control de duplicados. |
| [S10](sesiones/S10_Refactorizacion_Persistencia.md) | Refactorización, optimización y persistencia básica | Calidad y persistencia | Refactorizar, medir la complejidad y guardar y cargar el estado. |
| [S11](sesiones/S11_Evaluacion_Unidad_2.md) | Evaluación de la Unidad II | Portafolio de la Unidad II | Examen teórico-práctico y sustentación del portafolio. |

### U3: Estructuras de datos e integración del producto

Producto U3: Proyecto Integrador Final: solución CLI funcional para un problema real y acotado.

Resultado esperado U3: El estudiante entrega una solución CLI funcional para un problema real y acotado, la demuestra con entradas inválidas y la sustenta.

| Sesión | Tema (sílabo) | Parte del producto | Trabajo principal |
|---|---|---|---|
| [S12](sesiones/S12_Estructuras_Estaticas.md) | Estructuras de datos estáticas | Estructuras de datos del producto | Matrices y arreglos paralelos; elegir con criterio. |
| [S13](sesiones/S13_Estructuras_Dinamicas_Lineales.md) | Estructuras de datos dinámicas lineales | Estructuras de datos del producto | Listas, pilas y colas; integrar al menos una dinámica lineal. |
| [S14](sesiones/S14_Estructuras_No_Lineales.md) | Estructuras de datos dinámicas no lineales | Evidencia de comprensión | Árboles y grafos con una práctica guiada. |
| [S15](sesiones/S15_Integracion_Solucion_CLI.md) | Integración de una solución CLI | Producto final | Integrar, documentar, probar y sustentar la solución CLI. |
| [S16](sesiones/S16_Continuacion_Evaluacion.md) | Continuación de la evaluación de la Unidad III | Producto final | Completar sustentaciones y entregar la versión final. |

## Arquitectura

La solución de referencia `market` separa responsabilidades en cuatro clases pequeñas, que se construyen a lo largo del curso:

```mermaid
flowchart TB
    U["Usuario en consola"] --> CLI["MarketCli: menú y flujo principal"]
    CLI --> ENT["Entrada: lectura y validación"]
    CLI --> CAT["Catalogo: reglas del negocio"]
    CLI --> ARC["ArchivoCsv: carga y guardado completo"]
    CAT --> PRO["Producto"]
    ARC --> PRO
    ARC --> F[("data/productos.csv")]
```

## Recursos

- [Laboratorio interactivo de métodos de ordenamiento](assets/lab-ordenamiento/index.html) (S8)

## Enlaces

- [Sílabo 2026-2](silabo_fp_2026_2.md)
- [Guía de Proyecto Sello](proyecto-sello/index.md)
