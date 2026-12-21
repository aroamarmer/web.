// practica7.js - Estructura condicional if / else 
var edadUsuario = parseInt(prompt("Dime tu edad: "));

if (edadUsuario >= 18) {
    document.write("Acceso concedido: Eres mayor de edad.");
} else{
    document.write("Acceso restringido: Eres menor de edad.");
}