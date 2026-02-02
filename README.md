# Control de Calidad - Vivimontoya.com

Sistema de control de calidad para la migración y verificación de páginas web de Vivimontoya.com

## 📋 Descripción

Este proyecto contiene:
- **CSV simplificado** con listado de páginas a verificar
- **Script de Apps Script** para gestión de checkmarks en Google Sheets
- Sistema de seguimiento para versiones móvil y desktop

## 📁 Archivos

### `quality_check_simplified.csv`
Archivo CSV con la estructura simplificada de páginas a verificar.

**Columnas:**
- `Nombre`: Nombre de la página o sección
- `Tipo`: Categoría (Header, Footer, Programa, Sesión, Club, etc.)
- `Link`: URL directa de la página
- `Check Móvil`: Casilla de verificación para versión móvil
- `Check Desktop`: Casilla de verificación para versión desktop

## 🚀 Instalación

### 1. Importar CSV a Google Sheets

1. Abre Google Sheets
2. Ve a **Archivo → Importar**
3. Sube el archivo `quality_check_simplified.csv`
4. Selecciona **Reemplazar hoja de cálculo actual** o **Insertar hoja(s) nueva(s)**
5. Haz clic en **Importar datos**

### 2. Agregar Checkboxes

1. Selecciona las celdas de las columnas **D** y **E** (desde D2 hasta E88 o hasta donde termine tu lista)
2. Ve a **Insertar → Casilla de verificación**
3. O usa el atajo: `Ctrl + Alt + Shift + X` (Windows) o `⌘ + Option + Shift + X` (Mac)

### 3. Instalar el Script de Apps Script

1. En Google Sheets, ve a **Extensions → Apps Script**
2. Borra todo el código predeterminado
3. Copia y pega el código del archivo `script.js` (ver sección de código abajo)
4. Guarda el proyecto con `Ctrl + S` (nómbralo "Control de Calidad")
5. **Cierra y vuelve a abrir** tu Google Sheet

## 💻 Código del Script

```javascript
// Función que se ejecuta al abrir la hoja de cálculo
function onOpen() {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('🔄 Control de Calidad')
      .addItem('Desmarcar todos los checks', 'desmarcarCheckmarks')
      .addItem('Marcar todos los checks', 'marcarCheckmarks')
      .addSeparator()
      .addItem('Desmarcar solo Móvil', 'desmarcarMovil')
      .addItem('Desmarcar solo Desktop', 'desmarcarDesktop')
      .addToUi();
}

// Función principal para desmarcar todos los checkmarks
function desmarcarCheckmarks() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var lastRow = sheet.getLastRow();
  
  var rangeMovil = sheet.getRange(2, 4, lastRow - 1, 1);
  rangeMovil.uncheck();
  
  var rangeDesktop = sheet.getRange(2, 5, lastRow - 1, 1);
  rangeDesktop.uncheck();
  
  SpreadsheetApp.getUi().alert('✓ Todos los checkmarks han sido desmarcados');
}

// Función para marcar todos los checkmarks
function marcarCheckmarks() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var lastRow = sheet.getLastRow();
  
  var rangeMovil = sheet.getRange(2, 4, lastRow - 1, 1);
  rangeMovil.check();
  
  var rangeDesktop = sheet.getRange(2, 5, lastRow - 1, 1);
  rangeDesktop.check();
  
  SpreadsheetApp.getUi().alert('✓ Todos los checkmarks han sido marcados');
}

// Función para desmarcar solo columna Móvil
function desmarcarMovil() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var lastRow = sheet.getLastRow();
  
  var rangeMovil = sheet.getRange(2, 4, lastRow - 1, 1);
  rangeMovil.uncheck();
  
  SpreadsheetApp.getUi().alert('✓ Checkmarks de Móvil desmarcados');
}

// Función para desmarcar solo columna Desktop
function desmarcarDesktop() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var lastRow = sheet.getLastRow();
  
  var rangeDesktop = sheet.getRange(2, 5, lastRow - 1, 1);
  rangeDesktop.uncheck();
  
  SpreadsheetApp.getUi().alert('✓ Checkmarks de Desktop desmarcados');
}
```

## 📱 Uso

### Menú de Control de Calidad

Una vez instalado el script, verás un nuevo menú **"🔄 Control de Calidad"** con las siguientes opciones:

- **Desmarcar todos los checks**: Limpia todas las casillas (Móvil y Desktop)
- **Marcar todos los checks**: Marca todas las casillas (Móvil y Desktop)
- **Desmarcar solo Móvil**: Limpia únicamente la columna "Check Móvil"
- **Desmarcar solo Desktop**: Limpia únicamente la columna "Check Desktop"

### Flujo de Trabajo Recomendado

1. **Inicial**: Todas las casillas desmarcadas
2. **Verificación**: Abre cada link y verifica la página en móvil y desktop
3. **Marcar**: Haz clic en el checkbox correspondiente cuando verifiques:
   - ✅ Columna D: Si la versión móvil está correcta
   - ✅ Columna E: Si la versión desktop está correcta
4. **Reset**: Usa el menú para desmarcar todo cuando inicies una nueva ronda de QA

## 🔧 Personalización

### Modificar el Script

Si necesitas ajustar el script:

1. Ve a **Extensions → Apps Script**
2. Modifica las funciones según necesites
3. Guarda con `Ctrl + S`
4. Recarga el Google Sheet

### Añadir Más Funciones

Puedes agregar nuevas opciones al menú modificando la función `onOpen()`:

```javascript
function onOpen() {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('🔄 Control de Calidad')
      .addItem('Tu nueva función', 'nombreDeLaFuncion')
      .addToUi();
}

function nombreDeLaFuncion() {
  // Tu código aquí
}
```

## 📊 Estructura de Datos

| Nombre | Tipo | Link | Check Móvil | Check Desktop |
|--------|------|------|-------------|---------------|
| Inicio | Header | https://... | ☐ | ☐ |
| Sobre mi | Footer | https://... | ☐ | ☐ |
| ... | ... | ... | ☐ | ☐ |

## ⚡ Atajos de Teclado

- **Insertar checkbox**: `Ctrl + Alt + Shift + X` (Windows) / `⌘ + Option + Shift + X` (Mac)
- **Marcar/desmarcar checkbox**: `Espacio` (con la celda seleccionada)
- **Guardar**: `Ctrl + S` / `⌘ + S`

## 🐛 Solución de Problemas

### El menú no aparece
1. Cierra y vuelve a abrir el Google Sheet
2. Verifica que el script esté guardado correctamente
3. Revisa los permisos de Apps Script

### Los checkmarks no se desmarcan
1. Verifica que las columnas sean D y E
2. Asegúrate de que las casillas sean de tipo "checkbox" de Google Sheets
3. Revisa que el script tenga permisos de ejecución

### Error de permisos
1. La primera vez que ejecutes el script, Google pedirá autorización
2. Haz clic en **Revisar permisos**
3. Selecciona tu cuenta de Google
4. Haz clic en **Permitir**

## 📝 Notas

- Las casillas están en las columnas **D (Móvil)** y **E (Desktop)**
- El script funciona desde la fila 2 hacia abajo (la fila 1 son los encabezados)
- Los cambios se guardan automáticamente en Google Sheets

## 👥 Equipo

- **Proyecto**: Migración Vivimontoya.com
- **Control de Calidad**: Verificación de páginas web

## 📄 Licencia

Uso interno - Vivimontoya.com

---

**Versión**: 1.0  
**Última actualización**: Febrero 2025
