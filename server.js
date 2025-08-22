
const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

const db = new sqlite3.Database('./db.sqlite');

async function chatWithBot(prompt) {
  return "Bot JAOV: Respuesta de ejemplo.";
}

app.post('/chat', async (req, res) => {
  const { alumno_id, modulo_id, mensaje } = req.body;
  const botResponse = await chatWithBot(mensaje);
  const fecha = new Date().toISOString();
  db.run('INSERT INTO progreso (alumno_id, modulo_id, completado, fecha) VALUES (?, ?, 1, ?)', [alumno_id, modulo_id, fecha]);
  db.run('INSERT INTO asistencia (alumno_id, modulo_id, fecha) VALUES (?, ?, ?)', [alumno_id, modulo_id, fecha]);
  res.json({ respuesta: botResponse });
});

app.listen(PORT, () => console.log(`Servidor JAOV corriendo en http://localhost:${PORT}`));
