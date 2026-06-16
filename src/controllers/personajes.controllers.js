import { personajes } from "../data/personajes.js";


export const ListarPersonajes = (req,res)=>{
    res.json(personajes);
}

export const ListarUnPersonaje = (req,res) =>{
    const IdBuscar = Number(req.params.id);

    const PersonajeEncontrado = personajes.find(personaje => personaje.id === IdBuscar);

    if (PersonajeEncontrado) {
        res.send(PersonajeEncontrado)
    }else{
        res.status(404).json({ message: "no se encontro el Personaje"})
    }
}