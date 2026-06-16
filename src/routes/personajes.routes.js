import { Router } from "express";
import { ListarPersonajes,ListarUnPersonaje } from "../controllers/personajes.controllers.js";

const personajeRouter = Router()

personajeRouter.get('/personajes',ListarPersonajes)

personajeRouter.get('/personaje/:id',ListarUnPersonaje)

export {personajeRouter}