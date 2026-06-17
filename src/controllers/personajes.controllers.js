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

export const ModificarPersonaje = (req,res) =>{
    const IdModificar = Number( req.params.id);
    const {nombre,imagen = ""} = req.body

    const PersonajeModificar = ListaPersonajes.findIndex(personaje => personaje.id === IdModificar)    

    console.log(PersonajeModificar);

    if(nombre === "" || imagen === ""){
        res.status(404).json({
            message: "Los datos a modificar no pueden estar vacios"
        })
    }else{

        ListaPersonajes[PersonajeModificar] = {
            ...ListaPersonajes[PersonajeModificar],
            nombre,
            imagen,
        };

        res.json(ListaPersonajes[PersonajeModificar]);
    }

}

export const EliminarUnPersonaje = (req,res) =>{
    const IdEliminar = Number( req.params.id);


    const personajeEliminar = ListaPersonajes.findIndex(personaje => personaje.id === IdEliminar)

    
    ListaPersonajes.splice(personajeEliminar,1);

    res.send('Se Elimino correctamente')
}