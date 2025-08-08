import { useState, useEffect } from 'react';

export const useWebSocket = (url) => {
  const [socket, setSocket] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const ws = new WebSocket(url);
    ws.onmessage = (event) => setMessage(event.data);
    setSocket(ws);

    return () => ws.close();
  }, [url]);

  const sendMessage = (msg) => {
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(msg);
    }
  };

  return { message, sendMessage };
};