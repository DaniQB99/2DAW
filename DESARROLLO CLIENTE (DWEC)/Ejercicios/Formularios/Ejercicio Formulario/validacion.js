// Validación del formulario de registro
var formulario = document.getElementById('formulario'); // var: declara variable; document.getElementById(): busca el elemento por su id

formulario.addEventListener('submit', function (event) {

  // Evitamos que se envíe para validar antes
  event.preventDefault(); // event.preventDefault(): evita el comportamiento por defecto (enviar el formulario)

  alert('Formulario enviado correctamente'); // alert(): muestra una ventana emergente con el mensaje

});
