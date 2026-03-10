const express = require('express');
const http = require('http');
const WebSocket = require('ws'); 

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 1. RADAR GLOBAL
app.use((req, res, next) => {
    console.log(`\n=========================================`.trim());
    console.log(`[📡 RADAR] Pedido recebido: ${req.method} ${req.originalUrl}`);
    next();
});

// 2. ROTA DE LOGIN
const loginHandler = (req, res) => {
    console.log(`[🔑 LOGIN] Tentativa de login para: ${req.body.email || 'desconhecido'}`);

    const data = {
        "sId": "token-mestre-123456789",
        "secret": "segredo-super-seguro",
        "isNewUser": false,
        "account": {
            "uid": 999999,
            "email": req.body.email || "hacker@reborn.com",
            "status": 1
        },
        "userProfile": {
            "uid": 999999,
            "nickname": "Hacker Z",
            "avatar": "https://i.pravatar.cc/150?img=11",
            "status": 1,
            "gender": 1,
            "tagLine": "Servidor Reborn Online"
        }
    };

    res.json({
        "code": 0,
        "msg": "success",
        "data": data,
        ...data 
    });
};

app.post('/v1/auth/login', loginHandler);

// 3. ROTA CORINGA
app.use((req, res) => {
    console.log(`[🃏 CORINGA] Intercetado: ${req.originalUrl}`);
    res.json({ "code": 0, "msg": "success", "data": {} });
});

// 4. WEBSOCKET (O Canal do Chat)
wss.on('connection', (ws, req) => {
    console.log(`\n[🟢 WEBSOCKET] A aplicação conectou-se ao canal ao vivo!`);
    ws.send(JSON.stringify({ code: 0, msg: "Conectado com Sucesso" }));
});

// 5. INICIAR SERVIDOR
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`[🚀] Servidor MESTRE online na porta ${PORT}!`);
});
