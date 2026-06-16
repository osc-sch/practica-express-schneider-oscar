import { Router } from "express";
import { ListarPersonajes } from "../controllers/personajes.controllers.js";

const personajeRouter = Router()

personajeRouter.get('/personajes',ListarPersonajes)

export {personajeRouter}