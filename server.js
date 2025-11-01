const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const app = express();
const PORT = 8080;

// 1. Configuración de archivos estáticos (como /src/main/resources/static)
app.use(express.static('public')); // Asume que el index.html de React estará en la carpeta 'public'

// 2. Controlador HTTP (equivalente a /status)
app.get('/status', (req, res) => {
    res.json({
        status: `Greetings from Node.js/Express. The server is Running! The time is ${new Date().toLocaleTimeString()}!`
    });
});

// Inicializa el servidor HTTP
const server = http.createServer(app);

// Inicializa el servidor WebSocket montado en el HTTP (equivalente a @ServerEndpoint)
const wss = new WebSocket.Server({ server, path: '/timer' }); // Endpoint: ws://localhost:8080/timer

// Manejo de conexiones WebSocket
wss.on('connection', function connection(ws) {
    console.log('Cliente WebSocket conectado.');
    ws.send('Connection established.'); // Mensaje de bienvenida al nuevo cliente

    // Manejo de mensajes entrantes
    ws.on('message', function incoming(message) {
        console.log('Recibido de cliente: %s', message);
    });

    // Manejo de desconexiones
    ws.on('close', () => {
        console.log('Conexión WebSocket cerrada.');
    });

    // Manejo de errores
    ws.on('error', (err) => {
        console.error('Error en conexión WebSocket:', err.message);
    });
});

// Función de Broadcast (equivalente a TimedMessageBroker con @Scheduled)
const broadcast = () => {
    const time = new Date().toLocaleTimeString('es-CO');
    const msg = `The time is now ${time}`;
    
    // Itera sobre todos los clientes conectados y les envía el mensaje
    wss.clients.forEach(function each(client) {
        if (client.readyState === WebSocket.OPEN) {
            client.send(msg);
            // console.log(`Sent: ${msg}`);
        }
    });
};

// Configura el envío periódico de mensajes (cada 5000 ms = 5 segundos)
setInterval(broadcast, 5000);

// Inicia el servidor
server.listen(PORT, () => {
    console.log(`Servidor Node.js/Express escuchando en http://localhost:${PORT}`);
    console.log(`WebSocket Endpoint en ws://localhost:${PORT}/timer`);
});