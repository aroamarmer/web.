// text grámatica
function comprobar(respuesta) {
      if (respuesta === 'do/does') {
        document.getElementById('resultado').innerText = '✅ ¡Correcto!';
      } else {
        document.getElementById('resultado').innerText = '❌ Incorrecto';
      }
    }
