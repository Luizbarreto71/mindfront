const express = require('express');
const cors = require('cors'); // <- Aqui estava errado, faltava o `= require(...)`
const bodyParser = require('body-parser');
const authRoutes = require('./routes/authRoutes');
const paymentRoutes = require('./routes/paymentRoutes'); // <- movido para cima
require('dotenv').config();
const db = require('./db');

db.query("SELECT 1", (err, result) => {
  if (err) {
    console.error("❌ Falha ao conectar no banco:", err.message);
  } else {
    console.log("✅ Banco de dados conectado com sucesso!");
  }
});

const app = express();

// CORS: permitir o front-end acessar o back-end
app.use(cors({
  origin: 'https://mindkidss.com', // ajuste conforme seu domínio real
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

// Permitir JSON nas requisições
app.use(bodyParser.json());

// Rotas da API
app.use('/api', authRoutes);
app.use('/api/pagamentos', paymentRoutes); // <- Certo agora

// Iniciar servidor
const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => console.log(`🚀 Servidor rodando na porta ${PORT}`));