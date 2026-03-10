import express from 'express';
import {
    obtenerSuperheroePorIdController,
    buscarSuperheroesPorAtributoController,
    obtenerSuperheroesMayoresDe30Controller,
} from './controllers/superheroesControllers.mjs'

const app = express();
const PORT = 3005;

app.get('/superheroes/id/:id', obtenerSuperheroePorIdController);
app.get('/superheroes/atributo/:atributo/:valor', buscarSuperheroesPorAtributoController);
app.get('/superheroes/mayorA30', obtenerSuperheroesMayoresDe30Controller);

app.listen(PORT, () => {
    console.log(`servidor corriendo en el puerto ${PORT}`);
})
