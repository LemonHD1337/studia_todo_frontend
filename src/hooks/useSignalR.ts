import { useEffect, useState, useCallback } from 'react';
import * as signalR from '@microsoft/signalr';
import type { Category } from '../types';

export interface SignalREvents {
  onCategoryCreated?: (category: Category) => void;
  onCategoryDeleted?: (categoryId: string) => void;
}

export const useSignalR = (events?: SignalREvents) => {
  const [connection, setConnection] = useState<signalR.HubConnection | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const newConnection = new signalR.HubConnectionBuilder()
      .withUrl('/hubs/tasks', {
        skipNegotiation: true,
        transport: signalR.HttpTransportType.WebSockets,
      })
      .withAutomaticReconnect()
      .build();

    setConnection(newConnection);

    return () => {
      newConnection.stop();
    };
  }, []);

  useEffect(() => {
    if (!connection) return;

    const startConnection = async () => {
      try {
        await connection.start();
        setIsConnected(true);
        console.log('SignalR Connected');
      } catch (err) {
        console.error('SignalR Connection Error:', err);
        setTimeout(startConnection, 5000);
      }
    };

    startConnection();

    connection.onreconnecting(() => {
      setIsConnected(false);
      console.log('SignalR Reconnecting...');
    });

    connection.onreconnected(() => {
      setIsConnected(true);
      console.log('SignalR Reconnected');
    });

    connection.onclose(() => {
      setIsConnected(false);
      console.log('SignalR Disconnected');
    });

    return () => {
      connection.stop();
    };
  }, [connection]);

  useEffect(() => {
    if (!connection || !isConnected) return;

    if (events?.onCategoryCreated) {
      connection.on('CategoryCreated', events.onCategoryCreated);
    }
    if (events?.onCategoryDeleted) {
      connection.on('CategoryDeleted', events.onCategoryDeleted);
    }

    return () => {
      connection.off('CategoryCreated');
      connection.off('CategoryDeleted');
    };
  }, [connection, isConnected, events]);

  const subscribeCategory = useCallback(
    async (categoryId: string) => {
      if (connection && isConnected) {
        await connection.invoke('SubscribeCategory', categoryId);
      }
    },
    [connection, isConnected]
  );

  const unsubscribeCategory = useCallback(
    async (categoryId: string) => {
      if (connection && isConnected) {
        await connection.invoke('UnsubscribeCategory', categoryId);
      }
    },
    [connection, isConnected]
  );


  return {
    connection,
    isConnected,
    subscribeCategory,
    unsubscribeCategory,
  };
};

