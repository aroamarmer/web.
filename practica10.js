// practica10.js - Lectura de campos de texto de formularios HTML 
function escribe() {
   var textoIngresado = document.getElementsByName("cuadrado1")[0].value;
   document.write("Has iniciado que tu asignatura favorita es: " + textoIngresado);
}
