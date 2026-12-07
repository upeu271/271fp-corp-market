# Fundamentos de Programación - Producto de Unidad 1

**Plantilla-ejemplo del producto.** La estructura es exigible; el contenido de `market` (inventario de una tienda de barrio) es el ejemplo, y cada estudiante lo reemplaza por el de su problema ([brief](brief.md)).

## Producto

**Portafolio de Soluciones Algorítmicas: de la secuencia a la toma de decisiones.**

Portafolio digital presentado como repositorio de código y acompañado de documentación breve, con problemas organizados en tres niveles: inicial, con soluciones secuenciales; intermedio, con condicionales simples y compuestas; y avanzado, con condicionales múltiples y anidadas organizadas mediante funciones. Las soluciones corresponden a operaciones únicas, sin utilizar todavía ciclos.

## 1. Componentes del producto

**Tabla 1. Componentes mínimos**

| Componente | Rol | Sesión |
|---|---|---|
| Nivel inicial | Soluciones secuenciales con el modelo Entrada-Proceso-Salida y pseudocódigo. | S1, S2 |
| Nivel intermedio | Soluciones con condicionales simples y compuestas, con validación de datos. | S3 |
| Nivel avanzado | Condicionales múltiples y anidadas organizadas en funciones, con sus pruebas. | S3, S4 |
| Documentación breve | README del portafolio con el índice de problemas y cómo ejecutarlos. | S1-S4 |

**Figura 1. Producto de la unidad completo**

```mermaid
flowchart TB
    N0["Nivel inicial: secuenciales"]
    N1["Nivel intermedio: condicionales"]
    N2["Nivel avanzado: funciones y pruebas"]
    N3["Portafolio U1 sustentado"]
    N0 --> N1 --> N2 --> N3
```

## 2. Rúbrica de evaluación

**Tabla 2. Rúbrica de evaluación**

| Criterio | Peso | CE / Nivel | A (20 pts) | B (15 pts) | C (10 pts) | D (5 pts) | Calificación obtenida |
|---|---:|---|---|---|---|---|---:|
| 1. Representación correcta del algoritmo mediante pseudocódigo y el modelo Entrada-Proceso-Salida. | 16% | CE023-N1 | Cada solución tiene su modelo Entrada-Proceso-Salida y su pseudocódigo, coherentes con el programa. | Modelo y pseudocódigo presentes, con una incoherencia menor. | Representación incompleta o poco coherente con el programa. | No representa los algoritmos. | |
| 2. Uso adecuado de variables, tipos de datos, operadores y conversiones. | 16% | CE023-N1 | Tipos y operadores adecuados; conversiones correctas, comprobadas con casos calculados a mano. | Uso adecuado, con un error menor de tipo o conversión. | Errores frecuentes de tipo, precedencia o conversión. | Los programas no calculan lo pedido. | |
| 3. Aplicación correcta de condicionales simples, compuestas, múltiples y anidadas. | 16% | CE023-N1 | Usa la condicional adecuada a cada caso y prueba los valores frontera. | Condicionales correctas, con un valor frontera sin probar. | Condicionales con errores en casos frontera o anidados. | No aplica condicionales. | |
| 4. Validación de datos y coherencia entre el problema, el algoritmo y los resultados. | 16% | CE023-N1 | Valida las entradas y los resultados coinciden con el problema y el algoritmo. | Valida lo principal con una incoherencia menor. | Validación parcial; resultados que no siempre coinciden con el problema. | No valida datos. | |
| 5. Organización de las soluciones mediante funciones, con legibilidad y progresión verificable entre los niveles del portafolio. | 16% | CE023-N1 | Soluciones en funciones legibles; la progresión entre niveles se verifica con pruebas. | Funciones correctas con legibilidad o pruebas mejorables. | Funciones sin pruebas o con responsabilidades mezcladas. | No organiza en funciones. | |
| 6. Sustentación | 20% | CG | Sustenta con claridad su aporte individual y responde con precisión. | Sustenta con solvencia, con detalles menores de claridad u orden. | Sustenta con dificultad; precisión insuficiente. | No sustenta ni demuestra su aporte individual. | |

Nota final = suma de (`Peso` / 100 × `Puntos de la calificación obtenida`) = ____ / 20.

**Tabla 3. Subaspectos de la sustentación**

| Subaspecto | Qué observa |
|---|---|
| 1. Aporte individual | El estudiante demuestra lo que construyó. |
| 2. Comunicación y orden | Claridad, estructura, tiempo y lenguaje técnico. |
| 3. Presentación personal y actitud | Puntualidad, vestimenta adecuada, actitud profesional, honestidad y coherencia con los valores institucionales. |
| 4. Repositorio y estándares | Topics académicos, organización y commits ([guía](index.md)). |
| 5. MkDocs o equivalente | Documentación publicada, navegable y alineada. |
| 6. Pitch o demo ejecutiva | Introducción breve del producto y su avance. |

## 3. Trazabilidad

Los criterios 1 a 5 son cita literal de los criterios de evaluación del producto de la Unidad 1 del sílabo. El criterio 6 se agrega porque el sílabo exige presentar y sustentar el producto (sesión 5); evalúa la competencia general, no CE023.
