'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlowingCardProps {
    children: React.ReactNode;
    className?: string;
}

export const GlowingCard = ({ children, className }: GlowingCardProps) => {
    return (
        <motion.div
            className={cn(
                "group relative overflow-hidden rounded-xl border border-white/5 bg-card/50 backdrop-blur-sm p-6",
                "transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(203,195,227,0.15)]",
                className
            )}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
        >
            <div className="relative z-10">{children}</div>

            {/* Gradient Glow Effect on Hover */}
            <div
                className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(203, 195, 227, 0.15), transparent 40%)`
                }}
            />
        </motion.div>
    );
};
