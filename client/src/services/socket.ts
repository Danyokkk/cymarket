import { io, Socket } from 'socket.io-client';

let socket: Socket;

export const initiateSocketConnection = (token: string) => {
    socket = io(process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:5000', {
        auth: {
            token
        }
    });
    console.log('Connecting socket...');
}

export const joinRoom = (userId: string) => {
    if (socket && userId) {
        socket.emit('join', userId);
    }
}

export const disconnectSocket = () => {
    if (socket) socket.disconnect();
}

export const subscribeToMessages = (cb: (msg: any) => void) => {
    if (!socket) return;
    socket.on('newMessage', msg => {
        console.log('Message received', msg);
        cb(msg);
    });
}

export const sendMessage = (data: { senderId: string, receiverId: string, content: string, listingId?: string }) => {
    if (socket) socket.emit('sendMessage', data);
}
