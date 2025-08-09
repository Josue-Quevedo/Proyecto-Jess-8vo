import {Schema, model} from "mongoose";

const EsquemaComentarios = new Schema({
  original: String,
  limpio: String,
  palabrasClave: [String],
  sentimiento: String
});

export const modelocomentarios = new model("comentarios", EsquemaComentarios)