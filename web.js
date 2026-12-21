// practica1.js - Código JavaScript en archivo independiente 
alert("Esto es JavaScript");
// practica3.js - Declaración de variables y tipos de datos
var edad = 17; // Variable numérica (sin comillas)
var saludo= "Tengo 17 años"; // Variable de texto / String (con comillas)
var esEstudiante = true; // Variable booleana ( true o false)

document.write(saludo);

// practica5.js - Captura de datos del usuario mediante prompt 
var nopmbreUsuario = prompt("Por favor, introduce tu nombre");
var mensajeBienvenida = "Bienvenido/a a nuestra web" + nombreUsuario;

document.write(mensajeBienvenida);
// practica7.js - Estructura condicional if / else 
var edadUsuario = parseInt(prompt("Dime tu edad: "));

if (edadUsuario >= 18) {
    document.write("Acceso concedido: Eres mayor de edad.");
} else{
    document.write("Acceso restringido: Eres menor de edad.");
}

// practica9.js - Definición de función ejecutada por evento onclik 
function ejecutarMensaje() {
  alert("¡Estupendo! El botón ha ejecutado la función corrrectamente.");
}
// practica10.js - Lectura de campos de texto de formularios HTML 
function escribe() {
   var textoIngresado = document.getElementsByName("cuadrado1")[0].value;
   document.write("Has iniciado que tu asignatura favorita es: " + textoIngresado);
}
