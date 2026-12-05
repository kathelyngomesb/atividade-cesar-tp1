const express = require('express');
const app = express();

app.set('view engine', 'ejs');

// Rota inicial
app.get('/', (req, res) => {
    res.render('index');
});

// Rota responsável pelo cálculo
app.get('/calcular', (req, res) => {
    const num1 = Number(req.query.num1);
    const num2 = Number(req.query.num2);
    const operacao = req.query.operacao;
    let resultado;

    switch (operacao) {
        case 'soma':
            resultado = num1 + num2;
            break;
        case 'subtracao':
            resultado = num1 - num2;
            break;
        case 'multiplicacao':
            resultado = num1 * num2;
            break;
        case 'divisao':
            resultado = num2 !== 0 ? num1 / num2 : 'Não é possível dividir por zero';
            break;
        default:
            resultado = 'Operação inválida';
    }

    // Objeto enviado para o EJS
    const dados = { num1, num2, operacao, resultado };
    res.render('resultado', { dados });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
