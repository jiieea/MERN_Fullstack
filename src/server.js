import express from "express";
import notesRoutes from './routes/notesRoutes.js'
const app = express();

const PORT = 3000;

app.use('/api/test' , notesRoutes)

app.listen(PORT , () => {
    console.log('server running on port' + PORT)
}) 