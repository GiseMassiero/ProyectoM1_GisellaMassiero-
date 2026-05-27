# 🎨 Colorfly Studio
# Consigna...

Debes construir una aplicación web estática e interactiva que permita generar paletas de colores aleatorias a partir de un único botón principal.

La aplicación debe permitir:

Seleccionar el tamaño de la paleta (6, 8 o 9 colores).

Generar colores aleatorios en dos formatos: HSL y HEX/RGBA (elegir uno de estos últimos).

Visualizar cada color junto a su código HEX.

Funcionar correctamente en desktop

Alcance funcional mínimo (obligatorio).Para considerar el challenge completo, la aplicación debe cumplir con todos los siguientes puntos:


Botón “Generar paleta” operativo.

Generación correcta de colores aleatorios. 

Render dinámico según el tamaño seleccionado.

Microfeedback visible (tooltip, toast u otro equivalente).

Uso de HTML semántico.

Consideraciones básicas de accesibilidad (labels asociados, contraste suficiente, foco visible).

## 📌 Descripción del proyecto realizado

**Colorfly Studio** es una aplicación web que permite generar paletas de colores de forma aleatoria. El usuario puede elegir la cantidad de colores que desea ver (6, 8 o 9)
seleccionar el formato de visualización (HEX o HSL), bloquear colores que quiere conservar antes de regenerar la paleta, y copiar cada valor de color al portapapeles con un solo clic.

---
Éste proyecto ofrece una experiencia visual moderna y funcional para cualquier persona que necesite inspiración de colores.

<img width="1475" height="916" alt="Captura de pantalla_26-5-2026_223432_gisemassiero github io" src="https://github.com/user-attachments/assets/f318b870-4180-4966-a6e5-471eb47d3c62" />



🌐 **Demo en vivo:** [https://gisemassiero.github.io/ProyectoM1_GisellaMassiero-/](https://gisemassiero.github.io/ProyectoM1_GisellaMassiero-/)

---

## 📋 Tabla de contenidos

- [Descripción](#-descripción)
- [Funcionalidades](#-funcionalidades)
- [Manual de usuario](#-manual-de-usuario)
- [Decisiones técnicas](#-decisiones-técnicas)
- [Manual técnico](#-manual-técnico)
- [Ejecutar en local](#-ejecutar-en-local)
- [Despliegue en GitHub Pages](#-despliegue-en-github-pages)

---



## ✨ Funcionalidades

- Generación aleatoria de paletas de colores
- Selección de cantidad de colores: 6, 8 o 9
- Formato de color configurable: HEX o HSL
- Bloqueo de colores individuales para conservarlos al regenerar
- Copia de valores de color al portapapeles con un clic
- Interfaz responsive adaptada a distintos tamaños de pantalla

---

## 📖 Manual de usuario

### Paso 1 — Configurar la paleta

Al abrir la aplicación, encontrarás dos controles en la parte superior:

**Cantidad de colores:** elegí entre 6, 8 o 9 colores para tu paleta.

**Formato principal:** seleccioná si querés ver los valores en formato `HEX` (por ejemplo `#A3F2C1`) o `HSL` (por ejemplo `hsl(145, 80%, 80%)`).


<img width="472" height="297" alt="image" src="https://github.com/user-attachments/assets/1a88f484-9c43-44b2-8059-45de4efac008" />


### Paso 2 — Generar la paleta

Hacé clic en el botón **⟳ Generar Paleta**. Se mostrará una fila de tarjetas de color, cada una con su valor correspondiente en el formato elegido.

### Paso 3 — Copiar un color

Hacé clic sobre cualquier tarjeta de color para copiar su valor al portapapeles. Verás una confirmación visual (✔) indicando que se copió correctamente.

<img width="370" height="326" alt="img3 jpg" src="https://github.com/user-attachments/assets/cddb8fa8-c9ad-4867-9193-46784ed2ce69" />



### Paso 4 — Bloquear colores

Si encontraste un color que te gusta y no querés que cambie la próxima vez que generes la paleta, hacé clic en el ícono 🔒 de esa tarjeta. Los colores bloqueados se conservan al volver a generar.

<img width="1056" height="433" alt="img4 jpg" src="https://github.com/user-attachments/assets/d1dc5abf-38a2-483b-afa7-fde8f97b1a29" />


### Paso 5 — Regenerar

Volvé a hacer clic en **⟳ Generar Paleta** para obtener nuevos colores. Los bloqueados permanecerán iguales; el resto se reemplazará aleatoriamente.

---

## 🧠 Decisiones técnicas

# 🛠️ Tecnologías Utilizadas

| HTML5 | Estructura semántica, sin necesidad de frameworks para este alcance |
| CSS3 | Estilos propios con variables CSS para mayor mantenibilidad |
| JavaScript (Vanilla) | Lógica de generación y manipulación del DOM sin dependencias externas |
| GitHub Pages | Despliegue gratuito, sencillo e integrado con el repositorio |

Se trabajó con archivos separados (`HTML`, `CSS` y `JavaScript`) para mejorar la organización del proyecto, facilitar el mantenimiento y permitir una mejor escalabilidad del código.
 
 Uso de variables CSS
 
Se utilizaron variables CSS para centralizar colores, tamaños y estilos reutilizables, permitiendo mantener consistencia visual y facilitar modificaciones futuras.

Uso de Flexbox y Grid

Se implementaron `Flexbox` y `CSS Grid` para construir una interfaz responsive y adaptable a diferentes tamaños de pantalla.

HTML Semántico

Se utilizó HTML semántico para mejorar la accesibilidad, la estructura del contenido y favorecer buenas prácticas de desarrollo web.

Diseño Responsive

La aplicación fue desarrollada utilizando técnicas responsive para garantizar una correcta visualización en dispositivos móviles, tablets y computadoras.

---
### Generación de colores

Se utilizó `Math.random()` para generar valores aleatorios en el espacio de color HSL, lo que permite obtener colores con buena saturación y luminosidad por defecto. La conversión a HEX se realiza mediante una función utilitaria.

### Estado de bloqueo

El estado de cada color (bloqueado o no) se maneja directamente en el DOM a través de atributos y clases CSS, evitando la necesidad de una capa de estado externa. Esto simplifica el código sin perder funcionalidad.

### Copia al portapapeles

Se utiliza la API nativa `navigator.clipboard.writeText()`, que es asíncrona y compatible con los navegadores modernos. Se maneja el feedback visual de la copia dentro de la promesa resultante.

### Responsive design

El layout de las tarjetas de color utiliza CSS Flexbox con `flex-wrap`, lo que permite que las tarjetas se reorganicen automáticamente en pantallas más pequeñas sin requerir media queries complejas.

---

## 🔧 Manual técnico

### Estructura del proyecto

```
ProyectoM1_GisellaMassiero-/
│
├── index.html          # Estructura principal de la aplicación
├── style.css           # Estilos globales y de componentes
├── script.js           # Lógica de generación, bloqueo y copia de colores
└── README.md           # Documentación del proyecto
```

### Funciones principales (`script.js`)

| Función | Descripción |
|---|---|
| `generarColor()` | Genera un color aleatorio en formato HSL |
| `hslToHex(h, s, l)` | Convierte un color HSL a su representación HEX |
| `generarPaleta()` | Construye las tarjetas de color en el DOM respetando los bloqueos |
| `copiarColor(valor)` | Copia el valor de color al portapapeles y muestra el feedback ✔ |
| `toggleBloqueo(tarjeta)` | Alterna el estado de bloqueo de una tarjeta de color |

### Flujo de datos

```
Usuario hace clic en "Generar Paleta"
        ↓
generarPaleta() recorre el array de colores
        ↓
Para cada color: ¿está bloqueado?
    Sí → mantiene el color actual
    No  → llama a generarColor() y obtiene uno nuevo
        ↓
Renderiza las tarjetas en el DOM con el formato seleccionado (HEX / HSL)
```

---

## 💻 Ejecutar en local

Este proyecto no requiere instalación de dependencias ni servidor especial, ya que está desarrollado con HTML, CSS y JavaScript puro.

**Pasos:**

1. Cloná el repositorio:
   ```bash
   git clone https://github.com/GiseMassiero/ProyectoM1_GisellaMassiero-.git
   ```

2. Ingresá a la carpeta del proyecto:
   ```bash
   cd ProyectoM1_GisellaMassiero-
   ```

3. Abrí el archivo `index.html` directamente en tu navegador:
   - Hacé doble clic en `index.html`, o
   - Si tenés la extensión **Live Server** en VS Code, hacé clic derecho sobre `index.html` → *Open with Live Server*

> ⚠️ La funcionalidad de copiado al portapapeles (`navigator.clipboard`) requiere que la página se sirva desde `localhost` o `https`. Si abrís el archivo directamente como `file://`, es posible que esa función no esté disponible en algunos navegadores.

---

## 🚀 Despliegue en GitHub Pages

El proyecto está desplegado automáticamente desde la rama `main` usando **GitHub Pages**.

**Pasos para replicar el despliegue:**

1. Subí tu proyecto a un repositorio en GitHub.

2. En el repositorio, andá a **Settings** → **Pages**.

3. En la sección *Source*, seleccioná:
   - Branch: `main`
   - Carpeta: `/ (root)`

4. Hacé clic en **Save**.

5. GitHub generará automáticamente una URL del tipo:
   ```
   https://<tu-usuario>.github.io/<nombre-del-repositorio>/
   ```

6. La URL de este proyecto es:
   ```
   https://gisemassiero.github.io/ProyectoM1_GisellaMassiero-/
   ```

> 💡 Cada vez que hacés un push a `main`, GitHub Pages actualiza el sitio automáticamente en unos minutos.

---
📈 Mejoras Futuras:

Exportar paletas

Modo oscuro/claro

Guardado local de paletas favoritas

Integración con APIs de colores

## 👩‍💻 Autora

**Gisella Massiero**
GitHub: [@GiseMassiero](https://github.com/GiseMassiero)

---

© 2026 - Todos los derechos reservados - Gisella Massiero.
