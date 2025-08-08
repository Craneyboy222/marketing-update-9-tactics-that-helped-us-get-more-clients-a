import { AuditLog } from '../types/security';

export const logAuditEvent = (event: AuditLog) => {
  console.log(`[${new Date().toISOString()}] ${event.action} by ${event.userId}`);
  // Further implementation to persist logs
};