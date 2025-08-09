import mongoose from "mongoose"; 
import express from "express"
import cors from "cors";
import dontenv from "dotenv";
import { test } from "./backend/controller/words.controller.js";
import { procesarComentarios } from "./backend/controller/words.controller.js";

dontenv.config()
mongoose.connect(process.env.urlbd)
.then(() => {
    console.log("funciona la conexion a la base de datos")
})
.catch ((error)=> {
    console.log("no funciona D:", error)
})

const app = express();
app.use(cors());
app.listen(4000, ()=>{
    console.log("escuchando al servidor")
})

test()

app.get('/procesar', procesarComentarios)