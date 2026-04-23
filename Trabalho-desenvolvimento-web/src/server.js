const express = require('express');

const app = express();
const porta = process.env.API_PORT || 3000;

app.use(express.json());

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

app.listen(porta, () => {
    console.log('Servidor rodando na porta ' + porta);
});

