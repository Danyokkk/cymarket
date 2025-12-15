'use client';

import * as React from "react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

const ModernInput = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, label, id, ...props }, ref) => {
        const [isFocused, setIsFocused] = React.useState(false);
        const [hasValue, setHasValue] = React.useState(false);

        return (
            <div className="relative pt-2">
                <motion.div
                    className={cn(
                        "relative flex h-12 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-transparent focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
                        isFocused || hasValue ? "border-primary shadow-[0_0_10px_rgba(203,195,227,0.2)]" : "border-input",
                        className
                    )}
                    animate={{ scale: isFocused ? 1.01 : 1 }}
                >
                    <input
                        type={type}
                        className="h-full w-full bg-transparent outline-none text-foreground placeholder-transparent"
                        ref={ref}
                        onFocus={() => setIsFocused(true)}
                        onBlur={(e) => {
                            setIsFocused(false);
                            setHasValue(e.target.value.length > 0);
                        }}
                        onChange={(e) => setHasValue(e.target.value.length > 0)}
                        id={id}
                        {...props}
                    />
                </motion.div>

                {label && (
                    <motion.label
                        htmlFor={id}
                        className="absolute left-3 top-5 text-muted-foreground pointer-events-none origin-[0]"
                        animate={{
                            y: isFocused || hasValue ? -28 : 0,
                            scale: isFocused || hasValue ? 0.85 : 1,
                            color: isFocused ? '#CBC3E3' : '#8A8A8D'
                        }}
                    >
                        {label}
                    </motion.label>
                )}
            </div>
        )
    }
)
ModernInput.displayName = "ModernInput"

export { ModernInput }
