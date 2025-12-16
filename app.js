/**
 * ============================================
 * API REST CLIENT - Gestor de Datos
 * ============================================
 * 
 * Este script maneja la comunicación con el servidor
 * y permite modificar datos de forma interactiva
 */

// ============================================
// CONFIGURACIÓN GLOBAL
// ============================================
const API_BASE_URL = "http://localhost:3000/api";
let usuariosActuales = [];
let usuarioSeleccionado = null;

// ============================================
// ELEMENTOS DEL DOM
// ============================================
const btnObtenerUsuarios = document.getElementById('btnObtenerUsuarios');
const usuariosContainer = document.getElementById('usuariosContainer');
const editPanel = document.getElementById('editPanel');
const editEmpty = document.getElementById('editEmpty');
const usuarioSeleccionadoSpan = document.getElementById('usuarioSeleccionado');
const datosActualesSpan = document.getElementById('datosActuales');
const editKey = document.getElementById('editKey');
const editValue = document.getElementById('editValue');
const editNewKey = document.getElementById('editNewKey');
const btnEnviarModificacion = document.getElementById('btnEnviarModificacion');
const respuestaContainer = document.getElementById('respuestaContainer');
const jsonDisplay = document.getElementById('jsonDisplay');
const radiosTipoModificacion = document.querySelectorAll('input[name="tipoModificacion"]');
const seccionValor = document.getElementById('seccionValor');
const seccionClave = document.getElementById('seccionClave');
const valorActualMostrado = document.getElementById('valorActualMostrado');
const claveActualMostrada = document.getElementById('claveActualMostrada');

// ============================================
// FUNCIONES DE UTILIDAD
// ============================================

/**
 * Realiza una petición a la API
 * @param {string} endpoint - Ruta de la API
 * @param {string} metodo - GET, POST, PUT, etc.
 * @param {object} datos - Datos a enviar (opcional)
 * @returns {Promise} Respuesta de la API
 */
async function llamarAPI(endpoint, metodo = 'GET', datos = null) {
  try {
    const opciones = {
      method: metodo,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    if (datos) {
      opciones.body = JSON.stringify(datos);
    }

    console.log(`📤 ${metodo} ${endpoint}`, datos);
    const respuesta = await fetch(endpoint, opciones);
    const json = await respuesta.json();
    
    console.log(`📥 Respuesta:`, json);
    return json;
  } catch (error) {
    console.error('❌ Error en la API:', error);
    return {
      success: false,
      message: `Error de conexión: ${error.message}`,
      data: null
    };
  }
}

/**
 * Actualiza el display JSON para desarrolladores
 */
function actualizarJsonDisplay() {
  jsonDisplay.textContent = JSON.stringify({
    usuariosActuales,
    usuarioSeleccionado
  }, null, 2);
}

/**
 * Muestra una respuesta del servidor de forma visual
 */
function mostrarRespuesta(respuesta, campoModificado = null) {
  const esError = !respuesta.success;
  const clase = esError ? 'response-error' : 'response-success';
  
  let html = `
    <div class="p-4 rounded-lg ${clase}">
      <div class="flex items-center gap-2 mb-3">
        <span class="text-2xl">${esError ? '❌' : '✅'}</span>
        <div>
          <p class="font-bold">${respuesta.message}</p>
        </div>
      </div>
  `;

  if (respuesta.data) {
    html += `
      <div class="bg-white bg-opacity-60 p-3 rounded mt-3">
        <p class="font-semibold text-sm mb-2">📊 Datos Modificados:</p>
        <div class="bg-gray-900 text-green-400 p-3 rounded font-mono text-xs overflow-x-auto">
          <pre>${JSON.stringify(respuesta.data, null, 2)}</pre>
        </div>
    `;
    
    if (campoModificado) {
      html += `
        <p class="text-sm mt-2">
          <strong>Campo modificado:</strong> <code class="bg-gray-200 px-2 py-1 rounded">${campoModificado}</code> → 
          <code class="bg-gray-200 px-2 py-1 rounded">${respuesta.data[campoModificado]}</code>
        </p>
      `;
    }
    
    html += '</div>';
  }

  html += '</div>';
  respuestaContainer.innerHTML = html;
}

// ============================================
// PASO 1: OBTENER DATOS
// ============================================

/**
 * Obtiene los usuarios del servidor
 */
async function obtenerUsuarios() {
  console.log('🔄 Obteniendo usuarios...');
  btnObtenerUsuarios.disabled = true;
  btnObtenerUsuarios.textContent = '⏳ Cargando...';

  const respuesta = await llamarAPI(`${API_BASE_URL}/usuarios`);

  if (respuesta.success && respuesta.data) {
    usuariosActuales = respuesta.data;
    mostrarUsuariosEnUI();
    mostrarRespuesta(respuesta);
    console.log('✅ Usuarios cargados:', usuariosActuales);
  } else {
    mostrarRespuesta(respuesta, true);
  }

  btnObtenerUsuarios.disabled = false;
  btnObtenerUsuarios.textContent = '📤 Obtener Usuarios';
  actualizarJsonDisplay();
}

/**
 * Muestra los usuarios en la interfaz
 */
function mostrarUsuariosEnUI() {
  usuariosContainer.innerHTML = '';

  if (usuariosActuales.length === 0) {
    usuariosContainer.innerHTML = '<p class="text-gray-500 text-center">No hay usuarios</p>';
    return;
  }

  usuariosActuales.forEach(usuario => {
    const div = document.createElement('div');
    div.className = 'data-box';
    
    // Obtener el nombre del usuario (puede estar renombrado)
    const nombreUsuario = usuario.nombre || usuario.Nombre || usuario.nombrePersona || `Usuario ${usuario.id}`;
    
    // Mostrar solo las claves que existen en el usuario
    let infoBloques = '';
    if (usuario.nombre) infoBloques += `<p class="font-bold text-lg text-gray-800">${usuario.nombre}</p>`;
    else if (usuario.Nombre) infoBloques += `<p class="font-bold text-lg text-gray-800">${usuario.Nombre}</p>`;
    else if (usuario.nombrePersona) infoBloques += `<p class="font-bold text-lg text-gray-800">${usuario.nombrePersona}</p>`;
    
    if (usuario.email) infoBloques += `<p class="text-sm text-gray-600 mt-1">📧 ${usuario.email}</p>`;
    if (usuario.edad) infoBloques += `<p class="text-sm text-gray-600">👤 ${usuario.edad} años</p>`;
    if (usuario.ciudad) infoBloques += `<p class="text-sm text-gray-600">📍 ${usuario.ciudad}</p>`;
    if (usuario.teléfono) infoBloques += `<p class="text-sm text-gray-600">📱 ${usuario.teléfono}</p>`;
    
    div.innerHTML = `
      <div class="flex justify-between items-start">
        <div class="flex-1">
          ${infoBloques}
          <p class="text-sm text-gray-600 mt-2">ID: <span class="badge badge-id">${usuario.id}</span></p>
        </div>
        <span class="text-2xl">👤</span>
      </div>
    `;

    div.addEventListener('click', () => seleccionarUsuario(usuario));
    usuariosContainer.appendChild(div);
  });
}

// ============================================
// PASO 2 & 3: SELECCIONAR Y MODIFICAR
// ============================================

/**
 * Selecciona un usuario para modificar
 */
function seleccionarUsuario(usuario) {
  usuarioSeleccionado = usuario;
  
  // Mostrar panel de edición
  editPanel.classList.remove('hidden');
  editEmpty.classList.add('hidden');

  // Obtener el nombre del usuario (puede estar en "nombre" o en otra clave)
  let nombreUsuario = usuario.nombre || usuario.Nombre || usuario.nombrePersona || 'Usuario';
  
  // Actualizar información del usuario
  usuarioSeleccionadoSpan.textContent = `${nombreUsuario} (ID: ${usuario.id})`;
  
  // Mostrar datos actuales
  let datosHTML = '<div class="grid grid-cols-2 gap-2 text-xs">';
  Object.entries(usuario).forEach(([clave, valor]) => {
    if (clave !== 'id') {
      datosHTML += `<div><strong>${clave}:</strong> <code class="bg-gray-200 px-1 rounded">${valor}</code></div>`;
    }
  });
  datosHTML += '</div>';
  datosActualesSpan.innerHTML = datosHTML;

  // Llenar el select con las claves disponibles
  llenarSelectClaves(usuario);

  // Cambiar estilos de selección
  document.querySelectorAll('.data-box').forEach(box => {
    box.classList.remove('selected');
  });
  
  // Buscar el elemento del usuario actual y marcarlo como seleccionado
  const usuarioBoxes = document.querySelectorAll('.data-box');
  usuarioBoxes.forEach(box => {
    // Buscar si este box contiene el nombre del usuario seleccionado
    if (box.textContent.includes(usuario.nombre) || box.textContent.includes(`ID: ${usuario.id}`)) {
      box.classList.add('selected');
    }
  });

  console.log('✅ Usuario seleccionado:', usuario);
  actualizarJsonDisplay();
}

/**
 * Llena el select con las claves del usuario
 */
function llenarSelectClaves(usuario) {
  editKey.innerHTML = '<option value="">Selecciona un campo...</option>';
  
  Object.keys(usuario).forEach(clave => {
    if (clave !== 'id') { // No permitir modificar el ID
      const option = document.createElement('option');
      option.value = clave;
      const valor = usuario[clave];
      option.textContent = `${clave} (actual: ${valor !== undefined ? valor : 'N/A'})`;
      editKey.appendChild(option);
    }
  });

  // Al seleccionar una clave, cargar el valor actual
  editKey.addEventListener('change', () => {
    if (editKey.value) {
      const valorActual = usuario[editKey.value];
      const valorString = valorActual !== undefined ? valorActual : '';
      editValue.value = valorString;
      valorActualMostrado.textContent = valorString || '-';
      claveActualMostrada.textContent = editKey.value;
      editValue.focus();
      actualizarVisibilidadSecciones();
    } else {
      editValue.value = '';
      editNewKey.value = '';
      valorActualMostrado.textContent = '-';
      claveActualMostrada.textContent = '-';
    }
  });
}

// ============================================
// PASO 4: ENVIAR MODIFICACIÓN
// ============================================

/**
 * Actualiza qué secciones están visibles según el tipo de modificación
 */
function actualizarVisibilidadSecciones() {
  const tipoModificacion = document.querySelector('input[name="tipoModificacion"]:checked').value;
  
  if (tipoModificacion === 'valor') {
    seccionValor.classList.remove('hidden');
    seccionClave.classList.add('hidden');
  } else if (tipoModificacion === 'clave') {
    seccionValor.classList.add('hidden');
    seccionClave.classList.remove('hidden');
  } else if (tipoModificacion === 'ambas') {
    seccionValor.classList.remove('hidden');
    seccionClave.classList.remove('hidden');
  }
}

/**
 * Envía la modificación al servidor
 */
async function enviarModificacion() {
  if (!usuarioSeleccionado) {
    alert('❌ Selecciona un usuario primero');
    return;
  }

  if (!editKey.value) {
    alert('❌ Selecciona un campo para modificar');
    return;
  }

  const tipoModificacion = document.querySelector('input[name="tipoModificacion"]:checked').value;
  const claveActual = editKey.value;
  let datosModificados = {};
  let descripcion = '';

  // Validar según el tipo de modificación
  if (tipoModificacion === 'valor') {
    if (editValue.value === '') {
      alert('❌ Escribe un nuevo valor');
      return;
    }
    datosModificados[claveActual] = editValue.value;
    descripcion = `Cambiar ${claveActual} de "${usuarioSeleccionado[claveActual]}" a "${editValue.value}"`;
  } else if (tipoModificacion === 'clave') {
    if (editNewKey.value === '') {
      alert('❌ Escribe el nuevo nombre para la clave');
      return;
    }
    if (editNewKey.value === claveActual) {
      alert('❌ El nuevo nombre de la clave debe ser diferente al actual');
      return;
    }
    // Enviar: eliminar clave antigua, agregar nueva con mismo valor
    datosModificados = {
      [claveActual]: null, // Marcar para eliminación
      [editNewKey.value]: usuarioSeleccionado[claveActual]
    };
    descripcion = `Renombrar clave "${claveActual}" a "${editNewKey.value}"`;
  } else if (tipoModificacion === 'ambas') {
    if (editValue.value === '') {
      alert('❌ Escribe un nuevo valor');
      return;
    }
    if (editNewKey.value === '') {
      alert('❌ Escribe el nuevo nombre para la clave');
      return;
    }
    if (editNewKey.value === claveActual) {
      alert('❌ El nuevo nombre de la clave debe ser diferente al actual');
      return;
    }
    datosModificados = {
      [claveActual]: null, // Marcar para eliminación
      [editNewKey.value]: editValue.value
    };
    descripcion = `Renombrar "${claveActual}" a "${editNewKey.value}" y cambiar valor a "${editValue.value}"`;
  }

  console.log(`🔄 ${descripcion} para usuario ${usuarioSeleccionado.id}`);

  btnEnviarModificacion.disabled = true;
  btnEnviarModificacion.textContent = '⏳ Enviando...';

  // Llamar a la API para actualizar
  const respuesta = await llamarAPI(
    `${API_BASE_URL}/usuarios/${usuarioSeleccionado.id}`,
    'PUT',
    datosModificados
  );

  // ============================================
  // PASO 5: RECIBIR RESPUESTA
  // ============================================

  if (respuesta.success && respuesta.data) {
    console.log('✅ Usuario actualizado:', respuesta.data);
    
    // Actualizar los datos locales
    usuarioSeleccionado = respuesta.data;
    const index = usuariosActuales.findIndex(u => u.id === respuesta.data.id);
    if (index !== -1) {
      usuariosActuales[index] = respuesta.data;
    }

    // Mostrar éxito
    mostrarRespuesta(respuesta, descripcion);
    
    // Refrescar la UI
    mostrarUsuariosEnUI();
    seleccionarUsuario(respuesta.data);

    // Limpiar inputs
    editKey.value = '';
    editValue.value = '';
    editNewKey.value = '';
  } else {
    mostrarRespuesta(respuesta, true);
  }

  btnEnviarModificacion.disabled = false;
  btnEnviarModificacion.textContent = '📨 Paso 4: Enviar al Servidor';
  actualizarJsonDisplay();
}

// ============================================
// EVENT LISTENERS
// ============================================

btnObtenerUsuarios.addEventListener('click', obtenerUsuarios);
btnEnviarModificacion.addEventListener('click', enviarModificacion);

// Event listeners para los radios de tipo de modificación
radiosTipoModificacion.forEach(radio => {
  radio.addEventListener('change', actualizarVisibilidadSecciones);
});

// Permitir enviar con Enter en los inputs
editValue.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    enviarModificacion();
  }
});

editNewKey.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    enviarModificacion();
  }
});

// ============================================
// INICIALIZACIÓN
// ============================================

console.log('🚀 Aplicación iniciada');
console.log('📍 API Base URL:', API_BASE_URL);