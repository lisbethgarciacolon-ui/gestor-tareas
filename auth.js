const express = require('express');
const router = express.Router();
const db = require('./database');

router.post('/register', (req, res) => {
    try {
        const { usuario, password } = req.body;

        db.prepare(
            "INSERT INTO usuarios (usuario, password) VALUES (?, ?)"
        ).run(usuario, password);

        res.json({ mensaje: "Usuario creado" });
    } catch (err) {
        res.status(500).json({ error: "Usuario ya existe" });
    }
});


router.post('/login', (req, res) => {
    const { usuario, password } = req.body;

    const user = db.prepare(
        "SELECT * FROM usuarios WHERE usuario=? AND password=?"
    ).get(usuario, password);

    if (user) {
        res.json({ mensaje: "Login correcto", user });
    } else {
        res.status(401).json({ error: "Datos incorrectos" });
    }
});

module.exports = router;