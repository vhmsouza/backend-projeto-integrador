
import express from "express";

const router = express.Router();

// Listar pedidos
router.get('/', (req, res) => {
    res.send('Usiario!');
});

// Buscar pedido por ID
router.get('/:id', (req, res) => {
    res.send('Usiario cadastrado!');
});

export default router;
