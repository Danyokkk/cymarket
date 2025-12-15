'use client';

import { motion } from 'framer-motion';
import { Button, ButtonProps } from './button';
import { cn } from '@/lib/utils';
import React from 'react';

const MotionButton = motion(Button);

export const AnimatedButton = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, ...props }, ref) => {
        return (
            <MotionButton
                ref={ref}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn("transition-all duration-200", className)}
                {...(props as any)}
            />
        );
    }
);
AnimatedButton.displayName = "AnimatedButton";
