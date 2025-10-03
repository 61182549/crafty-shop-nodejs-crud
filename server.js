const express = require('express')
const app = express()
const path = require('path') // Para servir el HTML
const PORT = 3000

// Necesario para que Node entienda los datos que vienen del formulario
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// --- DATOS LOCALES (Simulación de Base de Datos) ---
let listaUsuarios = [
  { id: 1, nombre: 'Juan', correo: 'juan@mail.com' },
  { id: 2, nombre: 'Maria', correo: 'maria@mail.com' },
]
let siguienteId = 3

// --- RUTA PRINCIPAL ---
// Sirve el archivo HTML para que se vea en el navegador
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'))
})

// --- RUTAS DEL CRUD ---

// 1. LISTAR (GET)
app.get('/api/usuarios', (req, res) => {
  res.json(listaUsuarios) // Devuelve la lista
})

// 2. CREAR (POST)
app.post('/api/usuarios', (req, res) => {
  const { nombre, correo } = req.body
  const nuevo = {
    id: siguienteId++,
    nombre: nombre,
    correo: correo,
  }
  listaUsuarios.push(nuevo)
  res.status(201).json(nuevo)
})

// 3. ACTUALIZAR (PUT)
app.put('/api/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const { nombre, correo } = req.body

  const index = listaUsuarios.findIndex((u) => u.id === id)

  if (index !== -1) {
    listaUsuarios[index].nombre = nombre
    listaUsuarios[index].correo = correo
    res.json(listaUsuarios[index])
  } else {
    res.status(404).send('Usuario no encontrado')
  }
})

// 4. ELIMINAR (DELETE)
app.delete('/api/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id)
  // Filtra y crea una lista sin el usuario a eliminar
  listaUsuarios = listaUsuarios.filter((u) => u.id !== id)
  res.status(204).send() // 204: Eliminado con éxito
})

// --- INICIAR SERVIDOR ---
app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`)
})
