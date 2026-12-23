# Guía de instalación: Docs Dark Mode (Brave en Arch Linux)

Esta extensión pone **Google Docs** (`docs.google.com`) en modo oscuro, gratis, sin anuncios y sin pedir permisos raros. No hace falta saber programar para instalarla.

---

## Paso 1: Descargar la extensión

Elegí **una sola** de las dos opciones:

### Opción A — Sin usar la terminal (la más fácil)

1. Abrí en Brave: `https://github.com/Juan-Martin-Cerezo/google-docs-dark-mode`
2. Hacé clic en el botón verde **`<> Code`** y después en **`Download ZIP`**.
3. Buscá el archivo `.zip` en tu carpeta de **Descargas** y descomprimilo (clic derecho -> **Extraer aquí**).
4. **Muy importante:** mové la carpeta descomprimida (`google-docs-dark-mode-main`) a un lugar fijo que **no vayas a borrar ni mover nunca**, por ejemplo dentro de tu carpeta `Documentos` o tu carpeta personal (`Home`).
   > Brave lee la extensión directamente desde esa carpeta. Si la borrás o la cambiás de lugar, la extensión deja de funcionar.

### Opción B — Con la terminal (recomendada en Arch Linux para actualizar fácil)

Si tenés `git` instalado, abrí una terminal, pegá este comando y presioná `Enter`:

```bash
mkdir -p ~/.local/share/brave-extensions && cd ~/.local/share/brave-extensions && git clone https://github.com/Juan-Martin-Cerezo/google-docs-dark-mode.git
```

La carpeta quedará guardada de forma permanente en `~/.local/share/brave-extensions/google-docs-dark-mode`.

---

## Paso 2: Activar el Modo Desarrollador en Brave

1. Abrí una pestaña nueva en Brave.
2. En la barra de direcciones escribí exactamente:
   ```text
   brave://extensions
   ```
   y presioná `Enter`.
3. Arriba a la derecha, activá el interruptor **Modo de desarrollador** (*Developer mode*).

---

## Paso 3: Cargar la extensión

1. Apenas actives el Modo de desarrollador, van a aparecer tres botones arriba a la izquierda. Hacé clic en **Cargar extensión sin empaquetar** (*Load unpacked*).
2. Se abrirá el selector de carpetas. Buscá y seleccioná la carpeta de la extensión (**la que tiene adentro el archivo `manifest.json`**):
   - Si usaste la Opción A: `google-docs-dark-mode-main` (donde la guardaste).
   - Si usaste la Opción B: `~/.local/share/brave-extensions/google-docs-dark-mode`.
   *(Tip: si no ves la carpeta `.local` en el selector de archivos, apretá `Ctrl + H` para mostrar carpetas ocultas.)*
3. Hacé clic en **Seleccionar** (*Open* / *Select*).
4. Listo: ya deberías ver la tarjeta **Docs Dark Mode** activada en la lista.

---

## Paso 4: Usarla y personalizarla en Google Docs

1. Entrá a `https://docs.google.com` (si ya tenías un documento abierto, refrescalo con `Ctrl + Shift + R`).
2. Para tener el botón siempre a mano: hacé clic en el ícono de la **pieza de rompecabezas** (arriba a la derecha en Brave) y tocá el **pin** al lado de **Docs Dark Mode**.
3. Al hacer clic en el ícono de la extensión vas a encontrar:
   - **Dark Mode:** prende o apaga el modo oscuro en todo `docs.google.com`.
   - **Dark Document Page:** oscurece también la hoja donde escribís (Docs y Sheets). Si lo apagás, queda oscura la interfaz pero blanca la hoja.
   - **Theme:** elegí entre **Obsidian** (negro neutro), **Midnight** (azulado) o **Warm** (cálido, ideal de noche).
   - **Page Brightness:** ajustá el brillo de la página entre **70%** y **110%**.
4. **Atajo rápido:** apretando **`Alt + Shift + D`** en cualquier pestaña de Google Docs podés prender o apagar el modo oscuro al instante.

---

## Paso 5: Cómo actualizarla cuando haya mejoras

- **Si usaste la Opción B (terminal):**
  1. Corré este comando:
     ```bash
     git -C ~/.local/share/brave-extensions/google-docs-dark-mode pull
     ```
  2. Entrá a `brave://extensions` y tocá el botón de **recargar** (flecha circular) en **Docs Dark Mode**.
  3. Refrescá tu pestaña de Google Docs con **`Ctrl + Shift + R`**.

- **Si usaste la Opción A (ZIP):**
  1. Descargá el nuevo ZIP desde GitHub y descomprimilo.
  2. Reemplazá el contenido de tu carpeta fija por los archivos nuevos.
  3. Entrá a `brave://extensions`, tocá **recargar** (flecha circular) en **Docs Dark Mode** y refrescá Google Docs con **`Ctrl + Shift + R`**.

---

## Dudas rápidas

- **¿Mis PDFs o impresiones salen negros?** No. Al imprimir o exportar a PDF, la extensión se desactiva automáticamente para ese momento y el archivo sale con hoja blanca y letra negra normal.
- **¿Instalar la extensión pero no cambia una pestaña que ya tenía abierta?** Apretá **`Ctrl + Shift + R`** en esa pestaña para recargarla por completo.
- **¿Cambia los colores de las presentaciones en Google Slides?** No. En Slides oscurece la interfaz, pero deja la diapositiva con sus colores reales.
