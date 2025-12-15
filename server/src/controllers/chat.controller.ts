import { Request, Response } from 'express';
import { prisma } from '../index';
import { AuthRequest } from '../middleware/auth.middleware';

// Get all conversations for the current user
export const getConversations = async (req: Request, res: Response) => {
    const userId = (req as AuthRequest).user?.id;
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    try {
        // Find distinct users who have chatted with the current user
        // distinct is not fully supported for relations in Prisma findMany directly in a simple way for "conversations" view
        // So we fetch messages grouped by partner

        const sent = await prisma.message.findMany({
            where: { senderId: userId },
            distinct: ['receiverId'],
            include: { receiver: { select: { id: true, name: true, avatarUrl: true } } },
            orderBy: { createdAt: 'desc' }
        });

        const received = await prisma.message.findMany({
            where: { receiverId: userId },
            distinct: ['senderId'],
            include: { sender: { select: { id: true, name: true, avatarUrl: true } } },
            orderBy: { createdAt: 'desc' }
        });

        // Merge and deduplicate logic relative to "Conversation" concept would ideally be better handled 
        // by a dedicated Conversation model, but for this schema we map unique partners.

        const partners = new Map();

        sent.forEach((m: any) => {
            partners.set(m.receiverId, {
                user: m.receiver,
                lastMessage: m.content,
                date: m.createdAt
            });
        });

        received.forEach((m: any) => {
            if (!partners.has(m.senderId) || new Date(m.createdAt) > new Date(partners.get(m.senderId).date)) {
                partners.set(m.senderId, {
                    user: m.sender,
                    lastMessage: m.content,
                    date: m.createdAt
                });
            }
        });

        const conversations = Array.from(partners.values()).sort((a: any, b: any) => b.date - a.date);

        res.json(conversations);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

// Get messages with a specific user
export const getMessages = async (req: Request, res: Response) => {
    const userId = (req as AuthRequest).user?.id;
    const { partnerId } = req.params;

    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    try {
        const messages = await prisma.message.findMany({
            where: {
                OR: [
                    { senderId: userId, receiverId: partnerId },
                    { senderId: partnerId, receiverId: userId }
                ]
            },
            orderBy: { createdAt: 'asc' }
        });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};
