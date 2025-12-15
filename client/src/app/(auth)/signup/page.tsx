'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { NeonButton } from '@/components/ui/neon-button';
import { ModernInput } from '@/components/ui/modern-input';
import api from '@/services/api';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function SignupPage() {
    const router = useRouter();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await api.post('/auth/signup', { name, email, password, phone });
            localStorage.setItem('token', res.data.token);
            router.push('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.error || 'Signup failed');
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
            {/* Left: Branding / Image */}
            <div className="relative hidden md:flex flex-col items-center justify-center bg-black overflow-hidden border-r border-white/5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-primary/30 via-black to-black opacity-60" />
                <div className="relative z-10 text-center space-y-4 max-w-lg px-8">
                    <h1 className="text-5xl font-black tracking-tighter text-white">
                        Join the Revolution.
                    </h1>
                    <p className="text-xl text-muted-foreground">
                        Create an account to start buying and selling with AI-powered tools and zero fees.
                    </p>
                </div>
            </div>

            {/* Right: Form */}
            <div className="flex items-center justify-center p-8 bg-background relative">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md space-y-8"
                >
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl font-bold tracking-tight text-white">Create Account</h2>
                        <p className="mt-2 text-sm text-muted-foreground">It only takes a minute</p>
                    </div>

                    <form className="mt-8 space-y-5" onSubmit={handleSignup}>
                        {error && (
                            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm text-center">
                                {error}
                            </div>
                        )}
                        <ModernInput
                            type="text"
                            label="Full Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                        <ModernInput
                            type="email"
                            label="Email Address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <ModernInput
                            type="tel"
                            label="Phone Number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                        <ModernInput
                            type="password"
                            label="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <div className="pt-4">
                            <NeonButton type="submit" variant="primary" className="w-full py-6 text-lg" disabled={isLoading}>
                                {isLoading ? 'Creating account...' : 'Sign up'}
                            </NeonButton>
                        </div>
                    </form>

                    <div className="text-center text-sm">
                        <span className="text-muted-foreground">Already have an account? </span>
                        <Link href="/login" className="font-semibold text-primary hover:text-primary/80 hover:underline underline-offset-4">
                            Log in
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
