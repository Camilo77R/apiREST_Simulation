const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

/**
 * Base de datos simulada
 * En una aplicación real, esto sería una base de datos verdadera
 * Los usuarios tienen: id, nombre, email, edad, ciudad
 */
let simulatedData = {
  usuarios: [
    { id: 1, nombre: "Juan Pérez", email: "juan@example.com", edad: 28, ciudad: "Madrid", teléfono: "123456789" },
    { id: 2, nombre: "María García", email: "maria@example.com", edad: 32, ciudad: "Barcelona", teléfono: "987654321" },
    { id: 3, nombre: "Pedro López", email: "pedro@example.com", edad: 25, ciudad: "Valencia", teléfono: "555111222" }
  ]
};

// ============================================
// RUTAS GET - Obtener datos
// ============================================

/**
 * GET /api/usuarios
 * Devuelve la lista de usuarios simulados
 */
app.get('/api/usuarios', (req, res) => {
  console.log('📥 GET /api/usuarios - Datos enviados al cliente');
  res.status(200).json({
    success: true,
    message: "Datos de usuarios obtenidos correctamente",
    data: simulatedData.usuarios
  });
});

/**
 * GET /api/usuarios/:id
 * Devuelve un usuario específico por ID
 */
app.get('/api/usuarios/:id', (req, res) => {
  const { id } = req.params;
  const usuario = simulatedData.usuarios.find(u => u.id == id);
  
  if (!usuario) {
    return res.status(404).json({
      success: false,
      message: `Usuario con ID ${id} no encontrado`,
      data: null
    });
  }
  
  console.log(`📥 GET /api/usuarios/${id} - Usuario obtenido`);
  res.status(200).json({
    success: true,
    message: "Usuario obtenido correctamente",
    data: usuario
  });
});

/**
 * PUT /api/usuarios/:id
 * Actualiza un usuario existente
 * El cliente envía solo las claves que desea modificar
 * El servidor actualiza y devuelve el usuario modificado
 * 
 * Casos de uso:
 * 1. Cambiar valor: { nombre: "Nuevo nombre" }
 * 2. Cambiar clave: { nombreAntiguo: null, nombreNuevo: "valor" }
 * 3. Cambiar ambas: { nombreAntiguo: null, nombreNuevo: "nuevo valor" }
 */
app.put('/api/usuarios/:id', (req, res) => {
  const { id } = req.params;
  const datosModificados = req.body;
  
  // Buscar el usuario
  const usuarioIndex = simulatedData.usuarios.findIndex(u => u.id == id);
  
  if (usuarioIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Usuario con ID ${id} no encontrado`,
      data: null
    });
  }

  const usuarioAnterior = { ...simulatedData.usuarios[usuarioIndex] };
  let usuarioModificado = { ...usuarioAnterior };

  // Procesar las modificaciones
  Object.entries(datosModificados).forEach(([clave, valor]) => {
    if (valor === null) {
      // Eliminar la clave
      delete usuarioModificado[clave];
    } else {
      // Actualizar o agregar la clave
      usuarioModificado[clave] = valor;
    }
  });

  // Garantizar que el ID nunca cambia
  usuarioModificado.id = parseInt(id);

  // Guardar el usuario modificado
  simulatedData.usuarios[usuarioIndex] = usuarioModificado;
  
  console.log(`📤 PUT /api/usuarios/${id} - Datos enviados:`, datosModificados);
  console.log(`✅ Usuario modificado:`, usuarioModificado);
  
  res.status(200).json({
    success: true,
    message: "Usuario actualizado correctamente",
    data: usuarioModificado
  });
});

/**
 * GET /api/productos
 * Devuelve la lista de productos simulados
 */
app.get('/api/productos', (req, res) => {
  console.log('📥 GET /api/productos - Datos enviados al cliente');
  res.status(200).json({
    success: true,
    message: "Datos de productos obtenidos correctamente",
    data: simulatedData.productos
  });
});

// ============================================
// RUTAS POST - Recibir y modificar datos
// ============================================

/**
 * POST /api/actualizar/usuario
 * Recibe datos del cliente y modifica el objeto del usuario
 * Body esperado: { id, campos_a_modificar }
 */
app.post('/api/actualizar/usuario', (req, res) => {
  try {
    const { id, ...datosActualizados } = req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "El ID del usuario es requerido"
      });
    }

    // Buscar el usuario
    const usuarioIndex = simulatedData.usuarios.findIndex(u => u.id === parseInt(id));
    
    if (usuarioIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `Usuario con ID ${id} no encontrado`
      });
    }

    // Actualizar solo las claves enviadas (sin sobrescribir todo)
    const usuarioAnterior = { ...simulatedData.usuarios[usuarioIndex] };
    simulatedData.usuarios[usuarioIndex] = {
      ...simulatedData.usuarios[usuarioIndex],
      ...datosActualizados
    };

    console.log('✅ POST /api/actualizar/usuario - Datos modificados');
    console.log('Antes:', usuarioAnterior);
    console.log('Después:', simulatedData.usuarios[usuarioIndex]);

    res.status(200).json({
      success: true,
      message: "Usuario actualizado correctamente",
      datosAnteriores: usuarioAnterior,
      datosActuales: simulatedData.usuarios[usuarioIndex]
    });
  } catch (error) {
    console.error('❌ Error en POST /api/actualizar/usuario:', error);
    res.status(500).json({
      success: false,
      message: "Error al actualizar usuario",
      error: error.message
    });
  }
});

/**
 * POST /api/actualizar/producto
 * Recibe datos del cliente y modifica el objeto del producto
 */
app.post('/api/actualizar/producto', (req, res) => {
  try {
    const { id, ...datosActualizados } = req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "El ID del producto es requerido"
      });
    }

    const productoIndex = simulatedData.productos.findIndex(p => p.id === parseInt(id));
    
    if (productoIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `Producto con ID ${id} no encontrado`
      });
    }

    const productoAnterior = { ...simulatedData.productos[productoIndex] };
    simulatedData.productos[productoIndex] = {
      ...simulatedData.productos[productoIndex],
      ...datosActualizados
    };

    console.log('✅ POST /api/actualizar/producto - Datos modificados');
    console.log('Antes:', productoAnterior);
    console.log('Después:', simulatedData.productos[productoIndex]);

    res.status(200).json({
      success: true,
      message: "Producto actualizado correctamente",
      datosAnteriores: productoAnterior,
      datosActuales: simulatedData.productos[productoIndex]
    });
  } catch (error) {
    console.error('❌ Error en POST /api/actualizar/producto:', error);
    res.status(500).json({
      success: false,
      message: "Error al actualizar producto",
      error: error.message
    });
  }
});

// ============================================
// Rauta raíz
// ============================================

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   🚀 Servidor API iniciado             ║
║   URL: http://localhost:${PORT}          ║
║   Presiona Ctrl+C para detener         ║
╚════════════════════════════════════════╝
  `);
});
