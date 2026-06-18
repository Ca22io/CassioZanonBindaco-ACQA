const express = require('express');
const config = require('config');
const consign = require('consign');
const cors = require('cors'); //4.5k (gzipped: 1.9k)

module.exports = () => {
    const app = express();
    app.set('port', process.env.PORT || config.get( "server.port"));
    app.use(cors());     // Habilita CORS para todas as rotas
    app.use(express.json());
    consign({ cwd: 'api' })
    .then('data')
    .then('controllers')
    .then('routes')
    .into(app);

    return app;
};