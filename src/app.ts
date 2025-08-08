import express from 'express';
import { json, urlencoded } from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { Server } from 'socket.io';
import { createServer } from 'http';

const app = express();
const server = createServer(app);
const io = new Server(server);

// Middleware
app.use(helmet());
app.use(morgan('common'));
app.use(json());
app.use(urlencoded({ extended: true }));

// Basic route
app.get('/', (req, res) => {
  res.send('Welcome to the Enterprise Social Platform!');
});

// WebSocket connection
io.on('connection', (socket) => {
  console.log('New WebSocket connection');
});

export default server;
