import mongoose from 'mongoose';

// Importa mongoose: biblioteca para trabajar con MongoDB desde Node.js.
// Usaremos su constructor `Schema` para definir la forma (schema) de los
// documentos que almacenaremos en la colección de tareas.

const taskSchema = new mongoose.Schema(
    {
        // 'title' guarda el título/nombre de la tarea.
        // type: String -> indica que es texto. required: true -> campo obligatorio.
        title: { type: String, required: true },

        // 'done' indica si la tarea está completada.
        // type: Boolean -> valor true/false.
        // default: false -> por defecto una tarea nueva no está completada.
        done: { type: Boolean, default: false }
    },
    { timestamps: true } // Agrega automáticamente campos 'createdAt' y 'updatedAt' con la fecha de creación y última actualización del documento.
);


export default mongoose.model("Task", taskSchema);
// Exporta el modelo de Mongoose llamado "Task" basado en el esquema definido.
// Esto nos permitirá interactuar con la colección de tareas en MongoDB usando este modelo.

