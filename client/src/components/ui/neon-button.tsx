'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface NeonButtonProps extends HTMLMotionProps<"button"> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    href?: string;
    asChild?: boolean;
    children: React.ReactNode;
}

export const NeonButton = React.forwardRef<HTMLButtonElement, NeonButtonProps>(
    ({ className, variant = 'primary', children, href, asChild, ...props }, ref) => {

        const baseStyles = "relative inline-flex items-center justify-center px-6 py-3 font-bold transition-all duration-300 rounded-lg overflow-hidden group";

        const variants = {
            primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(203,195,227,0.3)] hover:shadow-[0_0_25px_rgba(203,195,227,0.5)] border border-transparent",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-white/10",
            outline: "bg-transparent border border-primary text-primary hover:bg-primary/10 shadow-[0_0_10px_rgba(203,195,227,0.1)]",
            ghost: "bg-transparent text-muted-foreground hover:text-foreground hover:bg-white/5",
        };

        const content = (
            <>
                {variant === 'primary' && (
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        initial={{ x: '-100%' }}
                        whileHover={{ x: '100%' }}
                        transition={{ duration: 0.5 }}
                    />
                )}
                <span className="relative z-10 flex items-center gap-2">{children}</span>
            </>
        );

        if (href) {
            return (
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex"
                >
                    <Link
                        href={href}
                        className={cn(baseStyles, variants[variant], className)}
                        {...(props as any)}
                    >
                        {content}
                    </Link>
                </motion.div>
            );
        }

        return (
            <motion.button
                ref={ref}
                className={cn(baseStyles, variants[variant], className)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                {...props}
            >
                {content}
            </motion.button>
        );
    }
);

NeonButton.displayName = "NeonButton";
