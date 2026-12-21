//completa frase
function comprobar() {
      const texto = document.getElementById("respuesta").value.trim().toLowerCase();
      const mensaje = document.getElementById("mensaje");

      if (texto === "tuesday") {
        mensaje.textContent = "✅ ¡Correcto!";
      } else {
        mensaje.textContent = "❌ Inténtalo de nuevo.";
         }
    }