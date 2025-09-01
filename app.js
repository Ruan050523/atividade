const express = require('express');
const conexao = require('./conexaobanco');

const app = express();

// Para receber dados do formulário
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Configuração da view engine
app.set('view engine', 'ejs');

// Página inicial: lista posts
app.get('/', (req, res) => {
    const sql = "SELECT * FROM posts ORDER BY created_at DESC";
    conexao.query(sql, (err, results) => {
        if (err) throw err;
        res.render('index', { titulo: 'Home', posts: results });
    });
});

// Rota para criar novo post
app.get('/blog/criar', (req, res) => {
    res.render('criar', { titulo: 'Criar Novo Blog' });
});

// Inserir novo post
app.post('/blog/criar', (req, res) => {
    const { titulo, conteudo } = req.body;
    const sql = "INSERT INTO posts (titulo, conteudo) VALUES (?, ?)";
    conexao.query(sql, [titulo, conteudo], (err, result) => {
        if (err) throw err;
        console.log(' Post inserido! ID:', result.insertId);
        res.redirect('/');
    });
});

// Página Sobre
app.get('/sobre', (req, res) => {
    res.render('sobre', { titulo: 'Sobre o Blog' });
});

// Página 404
app.use((req, res) => {
    res.status(404).render('404', { titulo: 'Página não encontrada' });
});

// Rodar servidor
app.listen(3000, () => {
    console.log(' Servidor rodando em http://localhost:3000');
});
