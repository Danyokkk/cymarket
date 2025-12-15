'use client';

import { useEffect, useState, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '@/services/api';
import { initiateSocketConnection, joinRoom, disconnectSocket, subscribeToMessages, sendMessage } from '@/services/socket';
import { NeonButton } from '@/components/ui/neon-button';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';

export default function MessagesPage() {
    const router = useRouter();
    const [me, setMe] = useState<any>(null);
    const [selectedPartnerId, setSelectedPartnerId] = useState<string | null>(null);
    const [messages, setMessages] = useState<any[]>([]);
    const [input, setInput] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);
    const { theme } = useTheme();

    // Fetch user info
    useEffect(() => {
        api.get('/auth/me').then(res => {
            setMe(res.data);
            initiateSocketConnection(localStorage.getItem('token') || '');
            joinRoom(res.data.id);
        }).catch(() => router.push('/login'));

        return () => {
            disconnectSocket();
        }
    }, [router]);

    // Handle incoming messages
    useEffect(() => {
        subscribeToMessages((msg) => {
            setMessages(prev => [...prev, msg]);
        });
    }, []);

    // Scroll to bottom
    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [messages]);

    const { data: conversations } = useQuery({
        queryKey: ['conversations'],
        queryFn: () => api.get('/chat/conversations').then(res => res.data),
    });

    // Load messages when partner selected
    useEffect(() => {
        if (selectedPartnerId) {
            api.get(`/chat/${selectedPartnerId}`).then(res => setMessages(res.data));
        }
    }, [selectedPartnerId]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || !me || !selectedPartnerId) return;

        sendMessage({
            senderId: me.id,
            receiverId: selectedPartnerId,
            content: input
        });
        setInput('');
    };

    return (
        <div className="flex h-[80vh] border border-white/5 rounded-2xl overflow-hidden glass-heavy shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            {/* Conversations List */}
            <div className="w-1/3 border-r border-white/5 bg-black/20 overflow-y-auto">
                <div className="p-6 border-b border-white/5 font-bold text-white text-lg sticky top-0 bg-black/40 backdrop-blur-md z-10">
                    Messages
                </div>
                {conversations?.map((conv: any) => (
                    <div
                        key={conv.user.id}
                        className={cn(
                            "p-4 cursor-pointer hover:bg-white/5 transition-all duration-300 border-b border-white/5 group",
                            selectedPartnerId === conv.user.id && "bg-white/5 border-l-2 border-l-primary"
                        )}
                        onClick={() => setSelectedPartnerId(conv.user.id)}
                    >
                        <div className="font-bold text-white group-hover:text-primary transition-colors">{conv.user.name}</div>
                        <div className="text-sm text-muted-foreground truncate opacity-70">{conv.lastMessage}</div>
                        <div className="text-xs text-muted-foreground mt-2 opacity-50">{new Date(conv.date).toLocaleDateString()}</div>
                    </div>
                ))}
            </div>

            {/* Chat Window */}
            <div className="flex-1 flex flex-col relative">
                {selectedPartnerId ? (
                    <>
                        <div className="p-4 border-b border-white/5 font-bold text-white bg-black/20 backdrop-blur-sm shadow-sm flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-green-500 box-shadow-[0_0_10px_#00C676]" />
                            Chatting with {conversations?.find((c: any) => c.user.id === selectedPartnerId)?.user.name || 'User'}
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-4" ref={scrollRef}>
                            {messages.map((msg: any) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    key={msg.id}
                                    className={cn("flex", msg.senderId === me?.id ? "justify-end" : "justify-start")}
                                >
                                    <div className={cn(
                                        "max-w-[70%] p-4 rounded-2xl text-sm shadow-lg backdrop-blur-sm",
                                        msg.senderId === me?.id
                                            ? "bg-primary text-white rounded-br-none shadow-[0_0_15px_rgba(255,106,0,0.2)]"
                                            : "bg-white/10 text-white rounded-bl-none border border-white/5"
                                    )}>
                                        {msg.content}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <form onSubmit={handleSend} className="p-4 border-t border-white/5 bg-black/20 backdrop-blur-md flex gap-4 items-center">
                            <input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type a message..."
                                className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-3 text-white placeholder-white/20 focus:outline-none focus:border-primary/50 transition-colors"
                            />
                            <NeonButton type="submit" variant="primary" className="rounded-full px-6">Send</NeonButton>
                        </form>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground gap-4">
                        <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
                            <span className="text-4xl">💬</span>
                        </div>
                        <p>Select a conversation to start chatting</p>
                    </div>
                )}

                {/* Background Pattern */}
                <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] -z-10" />
            </div>
        </div>
    );
}
