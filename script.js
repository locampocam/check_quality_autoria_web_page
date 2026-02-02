// Script de Control de Calidad para Google Sheets
// Vivimontoya.com - Sistema de verificación de páginas web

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
  
  // Obtener la última fila con datos
  var lastRow = sheet.getLastRow();
  
  // Desmarcar columna D (Check Móvil) - desde fila 2 hasta la última
  var rangeMovil = sheet.getRange(2, 4, lastRow - 1, 1); // Columna D = 4
  rangeMovil.uncheck();
  
  // Desmarcar columna E (Check Desktop) - desde fila 2 hasta la última
  var rangeDesktop = sheet.getRange(2, 5, lastRow - 1, 1); // Columna E = 5
  rangeDesktop.uncheck();
  
  SpreadsheetApp.getUi().alert('✓ Todos los checkmarks han sido desmarcados');
}

// Función para marcar todos los checkmarks
function marcarCheckmarks() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  // Obtener la última fila con datos
  var lastRow = sheet.getLastRow();
  
  // Marcar columna D (Check Móvil)
  var rangeMovil = sheet.getRange(2, 4, lastRow - 1, 1);
  rangeMovil.check();
  
  // Marcar columna E (Check Desktop)
  var rangeDesktop = sheet.getRange(2, 5, lastRow - 1, 1);
  rangeDesktop.check();
  
  SpreadsheetApp.getUi().alert('✓ Todos los checkmarks han sido marcados');
}

// Función para desmarcar solo columna Móvil
function desmarcarMovil() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var lastRow = sheet.getLastRow();
  
  var rangeMovil = sheet.getRange(2, 4, lastRow - 1, 1); // Columna D
  rangeMovil.uncheck();
  
  SpreadsheetApp.getUi().alert('✓ Checkmarks de Móvil desmarcados');
}

// Función para desmarcar solo columna Desktop
function desmarcarDesktop() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var lastRow = sheet.getLastRow();
  
  var rangeDesktop = sheet.getRange(2, 5, lastRow - 1, 1); // Columna E
  rangeDesktop.uncheck();
  
  SpreadsheetApp.getUi().alert('✓ Checkmarks de Desktop desmarcados');
}
