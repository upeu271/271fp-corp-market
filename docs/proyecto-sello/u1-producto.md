# Fundamentos de Programación - Producto de Unidad 1

**Plantilla-ejemplo del producto.** La estructura es exigible; el contenido de `market` (inventario de una tienda de barrio) es el ejemplo, que cada estudiante reemplaza por el de su problema.

## Producto

**Portafolio de Soluciones Algorítmicas: de la secuencia a la toma de decisiones.**

Portafolio digital presentado como repositorio de código y acompañado de documentación breve, con problemas organizados en tres niveles: inicial, con soluciones secuenciales; intermedio, con condicionales simples y compuestas; y avanzado, con condicionales múltiples y anidadas. Las soluciones corresponden a operaciones únicas, sin utilizar todavía ciclos.

## 1. Componentes del producto

**Tabla 1. Componentes mínimos**

| Componente | Rol | Sesión |
|---|---|---|
| Nivel inicial | Soluciones secuenciales con el modelo Entrada-Proceso-Salida y pseudocódigo. | S1, S2 |
| Nivel intermedio | Soluciones con condicionales simples y compuestas, con validación de datos. | S3, S4 |
| Nivel avanzado | Condicionales múltiples y anidadas, con verificación de cada ruta lógica. | S4 |
| Documentación breve | README del portafolio con el índice de problemas y cómo ejecutarlos. | S1-S4 |

**Figura 1. Producto de la unidad completo**

```mermaid
flowchart TB
    N0["Nivel inicial: secuenciales"]
    N1["Nivel intermedio: condicionales"]
    N2["Nivel avanzado: condicionales múltiples y anidadas"]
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
| 5. Organización y legibilidad de las soluciones, con progresión verificable entre los niveles del portafolio. | 16% | CE023-N1 | Soluciones organizadas y legibles; la progresión entre niveles se verifica en el código y la documentación. | Soluciones legibles, con progresión verificable y detalles menores de organización. | Organización o legibilidad mejorables; la progresión entre niveles no es clara. | Soluciones desorganizadas o sin progresión entre niveles. | |
| 6. Defensa individual del aporte | 20% | CE023-N1 | Demuestra su aporte en la sustentación con claridad, dominio técnico y precisión en las preguntas. | Sustenta con solvencia, con detalles menores de claridad u orden. | Sustenta con dificultad; precisión técnica insuficiente. | No demuestra ni defiende su aporte individual. | |

Nota final = suma de (`Peso` / 100 × `Puntos de la calificación obtenida`) = ____ / 20.

**Tabla 3. Subaspectos de la sustentación**

| Subaspecto | Qué observa |
|---|---|
| 1. Aporte individual | El estudiante demuestra lo que construyó en el portafolio. |
| 2. Comunicación y orden | Claridad, estructura, tiempo y lenguaje técnico. |
| 3. Presentación personal y actitud | Puntualidad, vestimenta adecuada y actitud profesional. |
| 4. Repositorio y estándares | Convención `271fp-<campus>-<proyecto>`, organización y estructura del portafolio. |
| 5. MkDocs o equivalente | Documentación publicada, navegable y alineada. |
| 6. Pitch o demo ejecutiva | Introducción breve del producto y su avance. |

## 3. Trazabilidad

Los criterios 1 a 5 son cita literal de los criterios de evaluación del producto de la Unidad 1 del sílabo 2027-1. El criterio 6 corresponde a la defensa individual del 20% dentro de la rúbrica del producto y califica CE023; la competencia general Servicio y Misión se evalúa individualmente en S16 y no se pondera aquí.
