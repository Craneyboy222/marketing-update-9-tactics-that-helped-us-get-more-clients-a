import { WebSocketServer } from 'ws';
import { logger } from '../utils/logger';

// Notification service for handling real-time notifications
export class NotificationService {
  private wss: WebSocketServer;

  constructor(server: any) {
    this.wss = new WebSocketServer({ server });
    this.initialize();
  }

  initialize() {
    this.wss.on('connection', (ws) => {
      logger.info('New client connected');
      ws.on('message', (message) => {
        logger.info(`Received message: ${message}`);
      });
      ws.on('close', () => {
        logger.info('Client disconnected');
      });
    });
  }

  sendNotification(clientId: string, message: string) {
    this.wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({ clientId, message }));
      }
    });
  }
}