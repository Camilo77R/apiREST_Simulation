# 🔌 API REST - Modificador de Datos

Una aplicación profesional que simula un servidor API con datos y permite modificar **claves**, **valores** o **ambas** de forma interactiva.

## 📋 Características

✅ **Obtener Datos**: Descarga usuarios desde el servidor  
✅ **Modificar Valores**: Cambia el valor de una clave existente  
✅ **Renombrar Claves**: Cambia el nombre de la clave manteniendo el valor  
✅ **Cambiar Ambas**: Modifica clave y valor simultáneamente  
✅ **Interfaz Intuitiva**: Muestra el flujo completo de datos  
✅ **Datos Simulados**: Usuarios con id, nombre, email, edad, ciudad, teléfono  
✅ **Respuestas en Tiempo Real**: Ve los cambios inmediatamente  

## 🚀 Inicio Rápido

### Paso 1: Instalar Dependencias
```bash
npm install
```

### Paso 2: Iniciar el Servidor
```bash
npm start
```

El servidor correrá en `http://localhost:3000`

### Paso 3: Abrir la Aplicación
Abre en tu navegador:
```
http://localhost:3000
```

## 📊 Flujo de Uso

### 1️⃣ **Obtener Datos**
- Haz clic en "📤 Obtener Usuarios"
- Se descargarán los usuarios de la API simulada

### 2️⃣ **Seleccionar Usuario**
- Haz clic en un usuario de la lista
- Se mostrarán todos sus datos (claves y valores)

### 3️⃣ **Elegir Tipo de Modificación**
Selecciona una de las opciones:
- **📝 Modificar Valor**: Cambiar solo el valor de una clave
- **🔑 Renombrar Clave**: Cambiar solo el nombre de la clave
- **⚡ Cambiar Ambas**: Cambiar clave y valor juntos

### 4️⃣ **Completar los Campos**
- **Campo a Modificar**: Selecciona del dropdown
- **Nuevo Valor** (si aplica): Escribe el nuevo valor
- **Nuevo Nombre Clave** (si aplica): Escribe el nuevo nombre

### 5️⃣ **Enviar Modificación**
- Haz clic en "📨 Paso 4: Enviar al Servidor"
- O presiona **Enter** en el campo de valor

### 6️⃣ **Ver Respuesta**
- El servidor devolverá los datos modificados
- La lista se actualizará automáticamente
- Todos los cambios se guardan en memoria

## 📊 Datos de Ejemplo

```json
{
  "id": 1,
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "edad": 28,
  "ciudad": "Madrid",
  "teléfono": "123456789"
}
```

## 🛠️ Estructura del Proyecto

```
tareaAPI/
├── server.js          # Servidor Express con API REST
├── app.js             # Lógica del cliente (JavaScript)
├── index.html         # Interfaz visual (HTML + Tailwind)
├── package.json       # Configuración del proyecto
└── README.md          # Este archivo
```

## 🔧 Endpoints de la API

### GET /api/usuarios
Obtiene todos los usuarios
```
GET http://localhost:3000/api/usuarios
```

### GET /api/usuarios/:id
Obtiene un usuario específico
```
GET http://localhost:3000/api/usuarios/1
```

### PUT /api/usuarios/:id
Actualiza un usuario
```
PUT http://localhost:3000/api/usuarios/1
Body: { "nombre": "Nuevo nombre" }
```

## 💡 Ejemplos de Modificaciones

### Modificar solo el valor
```javascript
// Cambiar "Juan" por "Carlos"
PUT /api/usuarios/1
{ "nombre": "Carlos" }
```

### Renombrar una clave
```javascript
// Cambiar clave "ciudad" por "localidad"
PUT /api/usuarios/1
{ "ciudad": null, "localidad": "Madrid" }
```

### Cambiar clave y valor
```javascript
// Cambiar "ciudad" a "provincia" y el valor de "Madrid" a "Cataluña"
PUT /api/usuarios/1
{ "ciudad": null, "provincia": "Cataluña" }
```

## 🎨 Tecnologías Utilizadas

- **Backend**: Node.js + Express
- **Frontend**: HTML5 + JavaScript + Tailwind CSS
- **Comunicación**: Fetch API (HTTP REST)
- **Base de Datos**: Simulada en memoria

## 📝 Notas Importantes

- Los datos se guardan **en memoria** durante la sesión
- Si reincias el servidor, los datos vuelven a los originales
- El **ID nunca puede ser modificado**
- Puedes agregar nuevas claves simplemente renombrando desde un nombre usado
- La aplicación muestra el **flujo completo** de cliente → servidor → modificación → respuesta

## ⚠️ Limitaciones

- Los datos se reinician al reiniciar el servidor
- No hay persistencia en base de datos (es una simulación)
- Solo trabaja localmente en `http://localhost:3000`
- Máximo 3 usuarios en la simulación

## 🚀 Próximas Mejoras

- [ ] Agregar nuevos usuarios
- [ ] Eliminar usuarios
- [ ] Persistencia en base de datos real
- [ ] Autenticación y autorizacion
- [ ] Validación de tipos de datos
- [ ] Historial de cambios
- [ ] Exportar datos a JSON/CSV

---

**Creado con ❤️ para aprender REST APIs**
