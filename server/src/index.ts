console.log('Script initialization started...');
import http from 'http';
import { Server } from 'socket.io';
import app from './app';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const PORT = process.env.PORT || 5000;

export const prisma = new PrismaClient();

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL || "http://localhost:3000",
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
    console.log('New client connected', socket.id);

    socket.on('join', (userId) => {
        socket.join(userId);
        console.log(`User ${userId} joined their room`);
    });

    socket.on('sendMessage', async (data) => {
        const { senderId, receiverId, content, listingId } = data;

        try {
            // Save to DB
            const message = await prisma.message.create({
                data: {
                    senderId,
                    receiverId,
                    content,
                    listingId
                }
            });

            // Emit to receiver
            io.to(receiverId).emit('newMessage', message);

            // Emit back to sender (for optimistic UI confirmation or multi-device sync)
            io.to(senderId).emit('newMessage', message);

        } catch (error) {
            console.error('Error processing message', error);
        }
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected', socket.id);
    });
});

async function main() {
    try {
        console.log('Attempting to connect to database...');
        await prisma.$connect();
        console.log('Connected to Database');
        console.log(`Attempting to listen on port ${PORT}...`);
        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to connect to database', error);
        process.exit(1);
    }
}

main();
