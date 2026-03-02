const express = require('express');
const app = express();
const db = require('./database');

app.use(express.json());


app.post('/auth/register', (req, res) => {
    try {
        const { usuario, password } = req.body;

        db.prepare(
            "INSERT INTO usuarios (usuario, password) VALUES (?, ?)"
        ).run(usuario, password);

        res.json({ mensaje: "Usuario creado" });

    } catch (err) {
        res.status(400).json({ error: "Usuario ya existe" });
    }
});


app.post('/auth/login', (req, res) => {
    const { usuario, password } = req.body;

    const user = db.prepare(
        "SELECT * FROM usuarios WHERE usuario=? AND password=?"
    ).get(usuario, password);

    if (user) {
        res.json({ mensaje: "Login correcto", user });
    } else {
        res.status(401).json({ error: "Usuario o contraseña incorrectos" });
    }
});



app.get('/tareas/:usuario', (req, res) => {
    try {
        const tareas = db.prepare(`
            SELECT t.* FROM tareas t
            JOIN usuarios u ON u.id = t.usuario_id
            WHERE u.usuario = ?
        `).all(req.params.usuario);

        res.json(tareas);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.post('/tareas', (req, res) => {
    try {
        const { titulo, estado, usuario } = req.body;

        const user = db.prepare(
            "SELECT id FROM usuarios WHERE usuario=?"
        ).get(usuario);

        if (!user)
            return res.status(404).json({ error: "Usuario no existe" });

        const info = db.prepare(`
            INSERT INTO tareas (titulo, estado, usuario_id)
            VALUES (?, ?, ?)
        `).run(titulo, estado, user.id);

        res.json({ mensaje: "Tarea creada", id: info.lastInsertRowid });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.put('/tareas/:id', (req, res) => {
    try {
        const { titulo, estado } = req.body;

        db.prepare(
            'UPDATE tareas SET titulo=?, estado=? WHERE id=?'
        ).run(titulo, estado, req.params.id);

        res.json({ mensaje: "Tarea actualizada" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.delete('/tareas/:id', (req, res) => {
    try {
        db.prepare(
            'DELETE FROM tareas WHERE id=?'
        ).run(req.params.id);

        res.json({ mensaje: "Tarea eliminada" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


app.get('/', (req, res) => {
    res.send('Servidor de tareas con login funcionando 😎');
});

const PORT = 3000;
app.listen(PORT, () =>
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
);