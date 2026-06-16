import { personajes } from "../data/personajes.js";


export const ListarPersonajes = (req,res)=>{
    res.json(personajes);
}