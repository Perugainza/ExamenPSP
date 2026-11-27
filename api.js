const express = require('express');
const pc = require('picocolors');
const fs = require('fs');

const app = express.json();
const port = 4567;

const compras = ('./DATOS_API/compras.json');
const juegos = ('./DATOS_API/juegos.json');

app.use(express());

app.get('/api/juegos.json', (req, res, next) => {
    res.on('finish', () => {
        const status = res.statusCode;


        const statusColor = status < 400 ? pc.grenn(status) : pc.red(status);
        const metodo = pc.bold(pc.cyan(req.method));
        const url = pc.white(req.url);

        console.log('[${metodo}] ${url} -> Estado: ${statusColor}')
    });
    
    next();
});

app.get('/api/juegos.json', (req, res) => {
    res.json(juegos);
});

app.get('/api/juegos/:id', (req, res) => {
    const codigo = Number(req.params.codigo);
    const juegos = juegos.find(i => i.id === id);

    if(!juegos) {
        return res.status(404).json({ error: 'Incidencia no encontrada'});
    }
       res.json(incidencias);
});

app.post('/api/juegos', (req, res) => {
    const nuevoJuego = {
        id: Number(juegos.length + 1),
        titulo: req.body.titulo,
        desarrollador: req.body.desarrollador,
        anio: Number(req.body.anio),
        genero: req.body.genero,
        precio: Number(req.body.precio),
        retirado: 'false',
        copiasVendidas: '0'
    };

    juegos.push(nuevoJuego);
});

app.put('/api/juegos/:id', (req, res) => {
    const 
})




