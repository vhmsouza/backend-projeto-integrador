import express from "express"
import pedidoRoutes from "./routes/pedidoRoutes.js";
import produtoRoutes from "./routes/produtoRoutes.js";
import usuarioRoutes from "./routes/usuarioRoutes.js";


// Registrando as rotas
app.use('/pedidos', pedidoRoutes);
app.use('/produtos', produtoRoutes);
app.use('/usuarios', usuarioRoutes);



const app = express()

// servido do backend ficionando 

app.listen(3000, () =>{
    console.log('Servidor rodando na Porta 300!')
})