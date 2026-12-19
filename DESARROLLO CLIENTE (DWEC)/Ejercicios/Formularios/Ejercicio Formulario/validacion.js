// Validación del formulario de registro
var formulario = document.getElementById('formulario');

formulario.addEventListener('submit', function (event) {
  // Evitamos que se envíe para validar antes
  event.preventDefault();

  var nombre = document.getElementById('nombre');
  var correo = document.getElementById('correo');
  var telefono = document.getElementById('telefono');
  var fecha = document.getElementById('fecha');
  var terminos = document.getElementById('terminos');

  var campos = [nombre, correo, telefono, fecha, terminos];
  var mensajes = ['errorNombre', 'errorCorreo', 'errorTelefono', 'errorFecha', 'errorTerminos'];

  // Quitamos los errores anteriores
  for (var i = 0; i < campos.length; i++) {
    campos[i].classList.remove('error');
    document.getElementById(mensajes[i]).textContent = '';
  }

  var correcto = true;
  var regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var regexTelefono = /^[0-9]+$/;

  // Nombre obligatorio
  if (nombre.value.trim() === '') {
    nombre.classList.add('error');
    document.getElementById('errorNombre').textContent = 'El nombre es obligatorio';
    correcto = false;
  }

  // Correo obligatorio y con formato válido
  if (correo.value.trim() === '') {
    correo.classList.add('error');
    document.getElementById('errorCorreo').textContent = 'El correo es obligatorio';
    correcto = false;
  } else if (!regexCorreo.test(correo.value.trim())) {
    correo.classList.add('error');
    document.getElementById('errorCorreo').textContent = 'El correo no tiene un formato válido';
    correcto = false;
  }

  // Teléfono opcional: solo se valida si no está vacío
  if (telefono.value.trim() !== '' && !regexTelefono.test(telefono.value.trim())) {
    telefono.classList.add('error');
    document.getElementById('errorTelefono').textContent = 'El teléfono solo puede tener números';
    correcto = false;
  }

  // Fecha obligatoria
  if (fecha.value === '') {
    fecha.classList.add('error');
    document.getElementById('errorFecha').textContent = 'La fecha de nacimiento es obligatoria';
    correcto = false;
  }

  // Términos obligatorios
  if (!terminos.checked) {
    terminos.classList.add('error');
    document.getElementById('errorTerminos').textContent = 'Debes aceptar los términos y condiciones';
    correcto = false;
  }

  if (correcto) {
    alert('Formulario enviado correctamente');
  }
});
