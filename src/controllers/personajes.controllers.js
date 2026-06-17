import { personajes } from "../data/personajes.js";

const ListaPersonajes = personajes

export const ListarPersonajes = (req,res)=>{
    res.json(ListaPersonajes);
}

export const ListarUnPersonaje = (req,res) =>{
    const IdBuscar = Number(req.params.id);

    if (IdBuscar === 0){
        res.status(404).send({
            message: 'el id es invalido'
        })
    }
    else{

        const PersonajeEncontrado = ListarPersonajes.find(personaje => personaje.id === IdBuscar);

        if (PersonajeEncontrado) {
            res.send(PersonajeEncontrado)
        }else{
            res.status(404).json({ message: "no se encontro el Personaje"})
        }
    }
}

export const AgregarUnPersonaje = (req,res)=>{
    const {nombre,imagen} = req.body

    if (nombre === "" || imagen === ""){
        res.status(404).json({
            message: "Los campos Nombre y Imagen son obligatorios"
        })
    }else{

        const NuevoPersonaje = {
        id: Date.now(),
        nombre,
        imagen
        };

        ListaPersonajes.push(NuevoPersonaje);

        res.json({ message : "Se agrego Satisfactoriamente El Nuevo Personaje",
            NuevoPersonaje
        });
    }

   
}