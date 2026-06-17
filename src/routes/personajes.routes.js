import { Router } from "express";
import { AgregarUnPersonaje, EliminarUnPersonaje, ListarPersonajes,ListarUnPersonaje, ModificarPersonaje } from "../controllers/personajes.controllers.js";

const personajeRouter = Router()

personajeRouter.get('/personajes',ListarPersonajes);

personajeRouter.get('/personaje/:id',ListarUnPersonaje);

personajeRouter.post('/personajes',AgregarUnPersonaje);

personajeRouter.put('/personajes/:id',ModificarPersonaje);

personajeRouter.delete('/personajes/:id',EliminarUnPersonaje);

export {personajeRouter}