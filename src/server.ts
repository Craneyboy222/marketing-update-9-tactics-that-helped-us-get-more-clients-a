import app from './app';
import http from 'http';
import { Server } from 'socket.io';
import { connectDatabase } from './utils/database';

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);
const io = new Server(server);

io.on('connection', (socket) => {
  console.log('New WebSocket connection');
  // WebSocket event handlers can be added here
});

connectDatabase().then(() => {
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch(error => {
  console.error('Database connection failed', error);
  process.exit(1);
});