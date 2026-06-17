import express from 'express';
import { personajeRouter } from './src/routes/personajes.routes.js';

const port = 3000

const app = express();

app.use(express.json());
app.use(personajeRouter);

app.listen(port,console.log(`Servidor Corriendo en el puerto: ${port}`));