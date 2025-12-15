'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { NeonButton } from '@/components/ui/neon-button';
import { ModernInput } from '@/components/ui/modern-input';
import api from '@/services/api';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await api.post('/auth/login', { email, password });
            localStorage.setItem('token', res.data.token);
            router.push('/dashboard');
            router.refresh();
        } catch (err: any) {
            setError(err.response?.data?.error || 'Login failed');
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
            {/* Left: Branding / Image */}
            <div className="relative hidden md:flex flex-col items-center justify-center bg-black overflow-hidden border-r border-white/5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-black to-black opacity-50" />
                <div className="relative z-10 text-center space-y-4">
                    <h1 className="text-6xl font-black tracking-tighter text-white">
                        CyprusMark<span className="text-primary">.</span>
                    </h1>
                    <p className="text-xl text-muted-foreground">Welcome back to the future of trading.</p>
                </div>
            </div>

            {/* Right: Form */}
            <div className="flex items-center justify-center p-8 bg-background relative">
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md space-y-8"
                >
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl font-bold tracking-tight text-white">Sign in</h2>
                        <p className="mt-2 text-sm text-muted-foreground">Enter your details to access your account</p>
                    </div>

                    <form className="mt-8 space-y-6" onSubmit={handleLogin}>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm text-center"
                            >
                                {error}
                            </motion.div>
                        )}
                        <div className="space-y-4">
                            <ModernInput
                                type="email"
                                label="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <ModernInput
                                type="password"
                                label="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="pt-4">
                            <NeonButton type="submit" variant="primary" className="w-full py-6 text-lg" disabled={isLoading}>
                                {isLoading ? 'Signing in...' : 'Sign in'}
                            </NeonButton>
                        </div>
                    </form>

                    <div className="text-center text-sm">
                        <span className="text-muted-foreground">Don't have an account? </span>
                        <Link href="/signup" className="font-semibold text-primary hover:text-primary/80 hover:underline underline-offset-4">
                            Create an account
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
