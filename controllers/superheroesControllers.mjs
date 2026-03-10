import { obtenerSuperheroesPorId, buscarSuperheroesPorAtributo, obtenerSuperheroesMayoresDe30 } from '../service/superheroeService.mjs';
import { renderizarSuperheroe, renderizarListaSuperheroes } from '../views/responseview.mjs';

export function obtenerSuperheroePorIdController(req, res) {
    const { id } = req.params;
    const superheroe = obtenerSuperheroesPorId(id);

    if (superheroe) {
        res.send(renderizarSuperheroe(parseInt(id)))
    } else {
        res.status(404).send({mensaje: "superheroe no encotrado" });
    }
}

export function buscarSuperheroesPorAtributoController(req, res) {
    const { atributo, valor } = req.params;
    const superheroes = buscarSuperheroesPorAtributo(atributo, valor);

    if (superheroes.length > 0) {
        res.send(renderizarListaSuperheroes(superheroes));
    } else {
        res.status(404).send({ mensaje: "no se encontraron superheroes con ese atributo"});
    }
}

export function obtenerSuperheroesMayoresDe30Controller(req, res) {
    const superheroes = obtenerSuperheroesMayoresDe30();
    res.send(renderizarListaSuperheroes(superheroes));
}

