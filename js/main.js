/* =========================================================
   MedicPlant | Comportamiento de la página
   1) Menú plegable en pantallas angostas
   2) Contador de caracteres del mensaje
   3) Validación del formulario con mensajes en español
   4) Año del pie de página
   ========================================================= */
(function () {
  'use strict';

  /* ---------- 1. Menú plegable ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var abierto = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!abierto));
      nav.classList.toggle('is-open', !abierto);
    });

    // Cierra el menú al elegir una sección o al presionar Escape
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        toggle.focus();
      }
    });
  }

  /* ---------- 2. Contador de caracteres ---------- */
  var mensaje = document.getElementById('mensaje');
  var contador = document.getElementById('contador');
  if (mensaje && contador) {
    var actualizar = function () { contador.textContent = mensaje.value.length; };
    mensaje.addEventListener('input', actualizar);
    actualizar();
  }

  /* ---------- 3. Validación del formulario ---------- */
  var form = document.getElementById('form-contacto');
  var estado = document.getElementById('estado-formulario');

  // Texto del error según la regla de HTML5 que falló
  function textoError(campo) {
    var v = campo.validity;
    if (v.valueMissing) {
      return campo.type === 'checkbox'
        ? 'Marca esta casilla para poder enviar el mensaje.'
        : 'Este campo es obligatorio.';
    }
    if (v.typeMismatch) return 'Escribe un correo válido, por ejemplo nombre@ejemplo.com.';
    if (v.tooShort) return 'Escribe al menos ' + campo.minLength + ' caracteres. Llevas ' + campo.value.length + '.';
    if (v.patternMismatch) return 'Usa solo letras y espacios.';
    if (v.tooLong) return 'Escribiste demasiado. El máximo es ' + campo.maxLength + ' caracteres.';
    return '';
  }

  function revisar(campo) {
    var caja = document.getElementById('error-' + campo.id);
    var contenedor = campo.closest('.field');
    var msg = campo.checkValidity() ? '' : textoError(campo);
    if (caja) caja.textContent = msg;
    if (contenedor) contenedor.classList.toggle('invalid', msg !== '');
    campo.setAttribute('aria-invalid', msg !== '' ? 'true' : 'false');
    return msg === '';
  }

  if (form) {
    var campos = form.querySelectorAll('input, textarea');

    // Valida al salir de cada campo y corrige en vivo cuando ya hay un error
    campos.forEach(function (campo) {
      campo.addEventListener('blur', function () { revisar(campo); });
      campo.addEventListener('input', function () {
        if (campo.getAttribute('aria-invalid') === 'true') revisar(campo);
      });
      campo.addEventListener('change', function () { revisar(campo); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      estado.className = 'form-status';
      estado.textContent = '';

      var primerError = null;
      campos.forEach(function (campo) {
        if (!revisar(campo) && !primerError) primerError = campo;
      });

      if (primerError) {
        estado.textContent = 'Revisa los campos marcados antes de enviar.';
        primerError.focus();
        return;
      }

      // GitHub Pages solo sirve páginas estáticas: aquí se confirma el envío en pantalla.
      // Para recibir los mensajes de verdad se conecta un servicio externo (por ejemplo, Formspree).
      var nombre = document.getElementById('nombre').value.trim().split(' ')[0];
      estado.className = 'form-status ok';
      estado.textContent = 'Gracias, ' + nombre + '. Recibimos tu mensaje y te responderemos en un día hábil.';
      form.reset();
      if (contador) contador.textContent = '0';
      campos.forEach(function (campo) { campo.removeAttribute('aria-invalid'); });
    });
  }

  /* ---------- 4. Año del pie de página ---------- */
  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();
})();
