/* Connection pool configuration */
export const connectionPoolConfig = {
  max: 50, // Max number of connections
  min: 5, // Min number of connections
  idleTimeoutMillis: 30000, // 30 seconds
  connectionTimeoutMillis: 2000, // 2 seconds
  acquireTimeoutMillis: 10000, // 10 seconds
  logErrors: true
};