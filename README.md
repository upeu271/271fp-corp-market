<!-- Logo: guarda la imagen en docs/assets/logo.png y quita este comentario.
<p align="center">
  <img src="docs/assets/logo.png" alt="market" width="300" />
</p>
-->

<h1 align="center">market</h1>

<h3 align="center">Aplicación de consola para gestionar el inventario<br />de una tienda de barrio</h3>

<p align="center">Proyecto Sello del curso Fundamentos de Programación<br />Docente: Condori Coaquira Angel Rosendo</p>

<p align="center">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/java/java-original.svg" alt="Java" height="40" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/git/git-original.svg" alt="Git" height="40" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/github/github-original.svg" alt="GitHub" height="40" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/vscode/vscode-original.svg" alt="Visual Studio Code" height="40" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/markdown/markdown-original.svg" alt="Markdown" height="40" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-21-ED8B00?style=flat-square&logo=openjdk&logoColor=white" alt="Java 21" />
  <img src="https://img.shields.io/badge/Interfaz-Consola_(CLI)-1F2937?style=flat-square" alt="Interfaz de consola" />
  <img src="https://img.shields.io/badge/Datos-Archivo_CSV-2E7D32?style=flat-square" alt="Datos en archivo CSV" />
  <img src="https://img.shields.io/badge/Documentaci%C3%B3n-MkDocs_Material-526CFE?style=flat-square&logo=materialformkdocs&logoColor=white" alt="MkDocs Material" />
  <a href="https://github.com/upeu271/271fp-corp-market/actions/workflows/deploy.yml"><img src="https://github.com/upeu271/271fp-corp-market/actions/workflows/deploy.yml/badge.svg" alt="Publicación del sitio" /></a>
</p>

<p align="center">
  <a href="#descripción-general">Descripción</a> &nbsp;·&nbsp;
  <a href="#funciones-principales">Funciones</a> &nbsp;·&nbsp;
  <a href="#menú-de-la-aplicación">Menú</a> &nbsp;·&nbsp;
  <a href="#arquitectura">Arquitectura</a> &nbsp;·&nbsp;
  <a href="#instalación">Instalación</a> &nbsp;·&nbsp;
  <a href="#entregables">Entregables</a> &nbsp;·&nbsp;
  <a href="#autor">Autor</a> &nbsp;·&nbsp;
  <a href="https://upeu271.github.io/271fp-corp-market/">Documentación</a>
</p>

---

## Descripción general

**market** es una aplicación de consola para llevar el inventario de una tienda de barrio, hecha en Java con estructuras básicas de programación:

- **Registro y consulta:** el dueño registra productos con código, nombre, precio y stock, y los busca por código o los lista por precio.
- **Ventas y control:** cada venta descuenta el stock y el programa rechaza las cantidades que no hay; el reporte muestra el valor del inventario, el producto más caro y lo que está por agotarse.
- **Datos que no se pierden:** al abrir, el programa carga el archivo `data/productos.csv`; al salir, lo reemplaza con el estado completo.

<table>
  <tr>
    <td align="center" width="25%"><b>7</b><br /><sub>opciones de menú</sub></td>
    <td align="center" width="25%"><b>4</b><br /><sub>clases con una sola responsabilidad</sub></td>
    <td align="center" width="25%"><b>28</b><br /><sub>pruebas automáticas</sub></td>
    <td align="center" width="25%"><b>0</b><br /><sub>dependencias externas</sub></td>
  </tr>
</table>

<sub>Este repositorio es el **ejemplo guía** del curso: cada estudiante construye su propia aplicación para un problema real y acotado, con la misma estructura.</sub>

---

## Funciones principales

| # | Función | Qué hace | Estado |
|:---:|---|---|:---:|
| 1 | **Registrar** | Agrega un producto y rechaza códigos repetidos, precios no positivos y stock negativo | ⬜ |
| 2 | **Listar por precio** | Muestra el catálogo ordenado del más barato al más caro | ⬜ |
| 3 | **Buscar** | Encuentra un producto por su código | ⬜ |
| 4 | **Vender** | Descuenta el stock y rechaza cantidades mayores a las disponibles | ⬜ |
| 5 | **Deshacer registro** | Elimina el último producto registrado (usa una pila) | ⬜ |
| 6 | **Reporte** | Cantidad, valor del inventario, producto más caro y stock bajo | ⬜ |
| 7 | **Guardar y salir** | Reemplaza `data/productos.csv` con el estado completo | ⬜ |

<sub>⬜ Pendiente &nbsp;·&nbsp; 🟨 En desarrollo &nbsp;·&nbsp; ✅ Terminado</sub>

---

## Menú de la aplicación

```text
MARKET - Productos cargados: 2
1. Registrar  2. Listar por precio  3. Buscar  4. Vender  5. Deshacer registro  6. Reporte  7. Guardar y salir
Opción: 2
  P02   Mouse óptico       S/    45.00  stock  50
  P01   Teclado mecánico   S/   180.50  stock  25
```

El programa no se rompe ante entradas inválidas: una letra donde se espera un número, un código inexistente o una opción fuera del menú reciben un mensaje claro y el menú continúa.

---

## Arquitectura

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

Programación estructurada en Java 21, sin frameworks ni base de datos, con persistencia por **reemplazo completo** de un archivo CSV.

| Clase | Responsabilidad | Estructura de datos |
|---|---|---|
| `MarketCli` | Menú y flujo principal | - |
| `Entrada` | Lectura y validación de lo que escribe el usuario | - |
| `Catalogo` | Reglas del negocio, sin imprimir nada (se prueba sin teclado) | `ArrayList` de productos y pila de registros |
| `ArchivoCsv` | Carga inicial y guardado completo | - |
| `Producto` | Datos de un producto | `record` |

<details open>
<summary><b>Estructura del repositorio</b></summary>
<br />

```text
.
|-- .github/workflows/   publica el sitio en GitHub Pages
|-- docs/
|   |-- index.md         página principal del curso
|   |-- silabo_fp_*.md   sílabos del curso
|   |-- proyecto-sello/  guía, brief, productos U1-U3 y matriz
|   |-- sesiones/        S1 a S16
|   `-- assets/          laboratorio de ordenamiento
|-- overrides/
`-- mkdocs.yml
```

</details>

---

## Instalación

### Requisitos previos

- JDK 21 (`java -version` debe mostrar la versión 21).
- Git.
- Un editor de texto o Visual Studio Code.

### 1. Clonar el repositorio

```powershell
git clone https://github.com/upeu271/271fp-corp-market.git
cd 271fp-corp-market
```

### 2. Compilar y ejecutar la aplicación

<details>
<summary><b>Ver pasos</b></summary>
<br />

El código de la aplicación se construye paso a paso en las sesiones del curso (la solución completa está en la [sesión 15](docs/sesiones/S15_Integracion_Solucion_CLI.md)). Con los archivos en `src/`:

```powershell
javac -d out src/*.java
java -cp out MarketCli
```

- Los datos se guardan en `data/productos.csv`. Agrega `data/*.csv` al `.gitignore`: el archivo con datos reales no se versiona.

</details>

### 3. Ejecutar las pruebas

<details>
<summary><b>Ver pasos</b></summary>
<br />

```powershell
javac -d out src/*.java test/*.java
java -cp out MarketTest
```

- Debe terminar con `28 de 28 pruebas correctas`.

</details>

---

## Capturas

<!-- Guarda las capturas en docs/assets/ y reemplaza las direcciones de las imágenes. -->

<table>
  <tr>
    <td align="center" width="50%">
      <img src="https://placehold.co/600x340?text=Menu+principal" alt="Menú principal" width="100%" /><br />
      <sub><b>Menú principal</b></sub>
    </td>
    <td align="center" width="50%">
      <img src="https://placehold.co/600x340?text=Reporte" alt="Reporte del inventario" width="100%" /><br />
      <sub><b>Reporte del inventario</b></sub>
    </td>
  </tr>
</table>

**Video de demostración:** {{ENLACE_VIDEO}}

---

## Entregables

| Entregable | Descripción | Documento |
|---|---|---|
| Brief técnico | Problema real y acotado, beneficiarios y funciones previstas | [Ver documento](docs/proyecto-sello/brief.md) |
| Producto de la Unidad I | Portafolio de soluciones algorítmicas en tres niveles | [Ver documento](docs/proyecto-sello/u1-producto.md) |
| Producto de la Unidad II | Portafolio de soluciones modulares con una solución CLI que carga y guarda sus datos | [Ver documento](docs/proyecto-sello/u2-producto.md) |
| Producto final (Unidad III) | Solución CLI funcional para un problema real y acotado, con estructuras justificadas | [Ver documento](docs/proyecto-sello/u3-producto.md) |

---

## Autor

<!-- Reemplaza "ghost" por tu usuario de GitHub (foto y enlace). -->

<div align="center">
<table>
  <tr>
    <td align="center" width="200">
      <a href="https://github.com/ghost">
        <img src="https://github.com/ghost.png?size=100" width="90" alt="{{ESTUDIANTE}}" /><br />
        <sub><b>{{ESTUDIANTE}}</b></sub>
      </a><br />
      <sub>@{{USUARIO}}</sub>
    </td>
  </tr>
</table>
</div>

### Beneficiario y patrocinador

| Rol | Nombre | Organización o cargo | Participación |
|---|---|---|---|
| **Beneficiario principal** | {{BENEFICIARIO}} | {{ORGANIZACION}} | Usa la aplicación y valida que resuelva su necesidad |
| **Patrocinador (opcional)** | {{PATROCINADOR}} | {{ORGANIZACION}} | Respalda el proyecto |

<sub>Publica nombres de personas externas solo con su autorización.</sub>

---

<p align="center"><sub>¿Vas a crear tu repositorio? Sigue la <a href="PLANTILLA.md">guía de la plantilla</a>.</sub></p>
