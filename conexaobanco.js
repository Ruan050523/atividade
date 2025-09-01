// conexaobanco.js
const mysql = require('mysql');

const conexao = mysql.createConnection({
    host: 'localhost',
    user: 'root',    
    password: '',     
    database: 'blogdb'
});

conexao.connect((err) => {
    if(err){
        console.error('Erro ao conectar no banco:', err);
        return;
    }
    console.log(' Conectado ao MySQL!');
});

module.exports = conexao;
