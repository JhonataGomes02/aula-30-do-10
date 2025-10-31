const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const mysql = require('mysql2');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));












const connection = mysql.createConnection({
  host: 'localhost', //seu host
  user:'root', //seu usuario
  password: 'cimatec', //sua senha
  database: 'banco', //nome do seu banco
});

connection.connect((err) => {
  if (err) {
    console.error('X Erro ao conectar ao banco de dados:', err.message);
    return;
  }
  console.log('✓ Conectado ao banco de dados MySQL!');
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'busca.html'));
});

app.post('/salvar', (req, res) => {
  const { nome, email, telefone } = req.body;
  const sql = 'INSERT INTO usuarios (nome, email, telefone) VALUES (?, ?, ?)';
  connection.query(sql, [nome, email, telefone], (err) => {
    if (err) {
      console.error('Erro ao inserir dados:', err.message);
      return res.send('X Erro ao salvar banco.');
    }
    res.send('✓ Dados salvos com sucesso!'); 
  });
});

app.get('/busca', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'busca.html'));
});

// API de busca por nome
app.get('/api/busca', (req, res) => {
  const { nome } = req.query;

if (!nome) return res.json([]);
  const sql = 'SELECT * FROM usuarios WHERE nome LIKE ?';
  connection.query(sql, [`%${nome}%`], (err, results) => {
    if (err) return res.status(500).json({ error: 'Erro ao buscar dados.' });
    res.json(results);
  });
}); 

app.listen(1003, () => console.log('Servidor rodando em http://localhost:1003'));