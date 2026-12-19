// Validación del formulario de registro
var formulario = document.getElementById('formulario'); // var: declara variable; document.getElementById(): busca el elemento por su id

formulario.addEventListener('submit', function (event) {
  
  // Evitamos que se envíe para validar antes
  event.preventDefault(); // event.preventDefault(): evita el comportamiento por defecto (enviar el formulario)

  var nombre = document.getElementById('nombre'); // guarda el campo nombre con document.getElementById()
  var correo = document.getElementById('correo'); // guarda el campo correo con document.getElementById()
  var telefono = document.getElementById('telefono'); // guarda el campo teléfono con document.getElementById()
  var fecha = document.getElementById('fecha'); // guarda el campo fecha con document.getElementById()
  var terminos = document.getElementById('terminos'); // guarda el checkbox de términos con document.getElementById()

  var campos = [nombre, correo, telefono, fecha, terminos]; // array (lista) con todos los campos
  // array con los ids de los elementos donde se escriben los mensajes de error
  var mensajes = ['errorNombre', 'errorCorreo', 'errorTelefono', 'errorFecha', 'errorTerminos'];

  // Quitamos los errores anteriores
  for (var i = 0; i < campos.length; i++) { // bucle for: recorre el array; .length = número de elementos
    campos[i].classList.remove('error'); // classList.remove(): quita la clase CSS 'error' del campo
    document.getElementById(mensajes[i]).textContent = ''; // textContent: vacía el texto del mensaje de error
  }

  var correcto = true; // variable booleana: empieza en true (todo correcto)
  // regex del correo, pieza por pieza:
  // ^ inicio del texto | [^\s@]+ uno o más caracteres que no sean espacio ni @ | @ la arroba literal
  // [^\s@]+ uno o más caracteres que no sean espacio ni @ (dominio) | \. un punto literal
  // [^\s@]+ uno o más caracteres que no sean espacio ni @ (ej. com) | $ final del texto
  var regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // expresión regular (regex) para validar el correo
  // regex del teléfono: ^ inicio | [0-9] un dígito del 0 al 9 | + uno o más | $ final (solo números)
  var regexTelefono = /^[0-9]+$/; // expresión regular (regex) para validar el teléfono

  // Nombre obligatorio
  if (nombre.value.trim() === '') { // if: condición; .value = texto del campo; .trim() quita espacios (NO VISTO EN APUNTES); === compara si está vacío
    nombre.classList.add('error'); // classList.add(): añade la clase CSS 'error' al campo
    document.getElementById('errorNombre').textContent = 'El nombre es obligatorio'; // textContent: escribe el mensaje de error
    correcto = false; // marcamos que el formulario no es correcto
  }

  // Correo obligatorio y con formato válido
  if (correo.value.trim() === '') { // if: .trim() quita espacios (NO VISTO EN APUNTES); comprueba si el correo está vacío
    correo.classList.add('error'); // classList.add(): añade la clase 'error'
    document.getElementById('errorCorreo').textContent = 'El correo es obligatorio'; // textContent: escribe el mensaje de error
    correcto = false; // marcamos que el formulario no es correcto
  } else if (!regexCorreo.test(correo.value.trim())) { // else if; ! = negación; regex.test() devuelve true si el texto cumple la regex; .trim() (NO VISTO EN APUNTES)
    correo.classList.add('error'); // classList.add(): añade la clase 'error'
    document.getElementById('errorCorreo').textContent = 'El correo no tiene un formato válido'; // textContent: escribe el mensaje de error
    correcto = false; // marcamos que el formulario no es correcto
  }

  // Teléfono opcional: solo se valida si no está vacío
  // if: && = "y" (las dos condiciones); !== = distinto; regex.test() comprueba el formato; .trim() (NO VISTO EN APUNTES)
  if (telefono.value.trim() !== '' && !regexTelefono.test(telefono.value.trim())) {
    telefono.classList.add('error'); // classList.add(): añade la clase 'error'
    document.getElementById('errorTelefono').textContent = 'El teléfono solo puede tener números'; // textContent: escribe el mensaje de error
    correcto = false; // marcamos que el formulario no es correcto
  }

  // Fecha obligatoria
  if (fecha.value === '') { // if: .value = valor del campo; comprueba si está vacío
    fecha.classList.add('error'); // classList.add(): añade la clase 'error'
    document.getElementById('errorFecha').textContent = 'La fecha de nacimiento es obligatoria'; // textContent: escribe el mensaje de error
    correcto = false; // marcamos que el formulario no es correcto
  }

  // Términos obligatorios
  if (!terminos.checked) { // if: .checked = true si el checkbox está marcado; ! lo niega (no marcado)
    terminos.classList.add('error'); // classList.add(): añade la clase 'error'
    document.getElementById('errorTerminos').textContent = 'Debes aceptar los términos y condiciones'; // textContent: escribe el mensaje de error
    correcto = false;
  }

  if (correcto) {
    alert('Formulario enviado correctamente'); // alert(): muestra una ventana emergente con el mensaje
  }
});
