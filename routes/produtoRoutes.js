import express from "express";

const router = express.Router();

router.get('/', (req, res) => {
    res.send('Lista de produtos!');
});

router.get('/:id', (req, res) => {
    res.send('Detalhes do produto!');
});

export default router;