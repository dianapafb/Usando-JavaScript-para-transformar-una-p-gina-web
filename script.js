// Interactividad de presentación
const btnPresentacion = document.getElementById('btn-presentacion');
btnPresentacion.addEventListener('click', () => {
  alert("Nuestra misión es ayudarte a crecer con soluciones digitales interactivas 💻✨");
});

// Interactividad de contacto
const btnContacto = document.getElementById('btn-contacto');
btnContacto.addEventListener('click', () => {
  const nombre = document.getElementById('nombre').value;
  const mensaje = document.getElementById('mensaje').value;

  if(nombre === "" || mensaje === "") {
    alert("Por favor completa tu nombre y mensaje antes de enviar.");
  } else {
    alert(`Gracias, ${nombre}! Hemos recibido tu mensaje: "${mensaje}"`);
  }
});
