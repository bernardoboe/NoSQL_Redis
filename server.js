const express = require('express');
const bodyParser = require('body-parser');
const redis = require('redis');
const path = require('path');

const app = express();
let client = null;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/pedido', async (req, res) => {

    let pedido = req.body

    res.json({ status: 'Pedido feito!' });
});

app.get('/pedidos', async (req, res) => {

    let keys = await client.keys("pedido:*");
    let pedidos = [];

    for (let key of keys) {
      let data = await client.get(key);
      pedidos.push({ id: key, ...JSON.parse(data) });
    }

    res.json(pedidos);
});

app.listen(3000, () => console.log('Servidor rodando...'));

