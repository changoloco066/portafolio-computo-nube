# Portafolio de Evidencias — Cómputo en la Nube

Portafolio de evidencias del curso **Cómputo en la Nube**, elaborado por **Josue** en el
**Instituto Tecnológico de Saltillo (TecNM)**.

El portafolio reúne, por unidad, la descripción de la actividad, los resultados obtenidos,
una reflexión personal, los documentos PDF de cada práctica y, cuando corresponde, el video
demostrativo.

---

## Guía rápida para el profesor

El proyecto es un **sitio web estático**: no necesita instalar nada, ni base de datos, ni
servidor especial. Solo se abre en el navegador.

Tiene dos formas de revisarlo:

### Opción 1 — Ver el portafolio en línea (recomendada)

Si el repositorio tiene **GitHub Pages** habilitado, abre directamente:

```
https://changoloco066.github.io/portafolio-computo-nube/
```

> Si ese enlace no responde, usa la Opción 2 o pida que se active GitHub Pages
> (ver la sección [Publicar en línea](#publicar-en-línea-github-pages)).

### Opción 2 — Descargar y abrir en su computadora

1. Entra al repositorio: <https://github.com/changoloco066/portafolio-computo-nube>
2. Pulsa el botón verde **`Code` → `Download ZIP`**.
3. Descomprime el archivo ZIP.
4. Abre el archivo **`index.html`** con doble clic (se abre en el navegador).

No se requiere conexión a internet, salvo para cargar las tipografías de Google Fonts;
sin conexión el sitio sigue funcionando y solo cambia la tipografía.

> **Recomendación:** usa Chrome, Edge o Firefox actualizados. Los PDF se muestran
> incrustados en la página; si algún navegador no los muestra, cada documento incluye el
> enlace **"Abrir ... en pestaña nueva"**.

---

## Cómo navegar el portafolio

La barra lateral izquierda está organizada en tres grupos:

| Grupo | Contenido |
|---|---|
| **General** | Introducción y Objetivos |
| **Unidades / Evidencias** | Unidad 1 a Unidad 5 |
| **Cierre** | Reflexión final y Conclusión |

Al seleccionar una unidad se muestra:

- **Descripción** de la actividad.
- **Resultados** obtenidos.
- **Reflexión personal**.
- **Video** (solo en las unidades que lo incluyen).
- **Documentos / Anexos**: PDFs incrustados con enlace de respaldo.

---

## Contenido por unidad

| Unidad | Tema | Evidencias |
|---|---|---|
| **Unidad 1** | Fundamentos del cómputo en la nube | Modelos de servicio y despliegue, mapa mental, análisis de empresas reales y actividad "Elige la nube adecuada". 5 PDFs. |
| **Unidad 2** | Exploración de plataformas cloud | Exploración de AWS, Google Cloud y Microsoft Azure, renta de servidor Ubuntu, GitHub y Azure DB. Incluye **video** y 5 PDFs. |
| **Unidad 3** | Consideraciones para el desarrollo | Dockerización con Nginx, migración de Windows a Ubuntu Server y Azure Maps. Incluye **video** y 3 PDFs. |
| **Unidad 4** | Seguridad | Hardening de Apache, escalada de privilegios, inyección SQL, Wireshark y protección de archivos en la nube. 6 PDFs. |
| **Unidad 5** | Diseño y desarrollo de una aplicación en la nube | Actividad final. Sección creada; contenido en proceso de integración. |

---

## Estructura del proyecto

```
portafolio/
├── index.html              # Página principal (estructura del sitio)
├── styles.css              # Estilos y diseño responsivo
├── app.js                  # Contenido del portafolio y lógica de navegación
├── README.md               # Este archivo
└── src/
    ├── logos/              # Logos institucionales (TecNM e ITS)
    ├── pdf/
    │   ├── Unidad1/        # Documentos de la Unidad 1
    │   ├── Unidad2/        # Documentos de la Unidad 2
    │   ├── Unidad3/        # Documentos de la Unidad 3
    │   └── Unidad4/        # Documentos de la Unidad 4
    └── mp4/                # Videos demostrativos
```

El contenido de las unidades (textos, PDFs y videos) se define en el arreglo `UNITS`
dentro de **`app.js`**. La estructura visual está en `index.html` y `styles.css`.

---

## Tecnologías utilizadas

- **HTML5** — estructura del sitio.
- **CSS3** — diseño, variables de color y adaptación a pantallas pequeñas.
- **JavaScript (vanilla)** — renderizado dinámico de secciones y navegación.
- **Google Fonts** — tipografías Space Grotesk, Inter e IBM Plex Mono.

No se utilizan frameworks, gestores de paquetes ni procesos de compilación.

---

## Ejecutar localmente (opcional)

Abrir `index.html` directamente es suficiente. Si se prefiere servirlo por HTTP
(por ejemplo, para probar el comportamiento de un servidor real):

```bash
# Con Python 3 instalado
python -m http.server 8000
```

Después abre <http://localhost:8000> en el navegador.

---

## Publicar en línea (GitHub Pages)

Para que el profesor pueda abrir el portafolio con un solo enlace:

1. En GitHub, entra a **Settings → Pages**.
2. En **Source**, selecciona **Deploy from a branch**.
3. Elige la rama **`main`** y la carpeta **`/ (root)`**.
4. Guarda y espera uno o dos minutos.
5. El sitio quedará disponible en `https://changoloco066.github.io/portafolio-computo-nube/`.

---

## Notas

- La **Unidad 5** ya tiene su sección en el menú; sus resultados, reflexión y evidencias se
  irán agregando conforme avance la actividad final.
- Los nombres de archivo con espacios o acentos están codificados en las rutas (por ejemplo
  `%20` para espacios) para que funcionen correctamente en cualquier navegador.
- Para agregar un documento nuevo basta con copiar el PDF a la carpeta de su unidad y
  registrar su entrada en el arreglo `pdfs` de la unidad correspondiente en `app.js`.
