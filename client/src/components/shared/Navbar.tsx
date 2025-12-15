'use client';

import Link from 'next/link';
import { NeonButton } from '../ui/neon-button';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();
    // In a real app, use a proper auth hook
    const isAuthenticated = false;

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass-heavy transition-all duration-300 border-b border-white/5">
            <div className="container flex h-20 items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-12">
                    <Link href="/" className="group flex items-center gap-1">
                        <span className="text-2xl font-black tracking-tighter text-white group-hover:neon-text transition-all duration-300">
                            CyprusMark
                        </span>
                        <span className="text-2xl font-black text-primary group-hover:text-white transition-colors">.</span>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground">
                        {['Motors', 'Real Estate', 'Jobs'].map((item) => (
                            <Link
                                key={item}
                                href={`/${item.toLowerCase().replace(' ', '-')}`}
                                className="relative hover:text-white transition-colors group py-2"
                            >
                                {item}
                                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full box-shadow-[0_0_10px_#CBC3E3]" />
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <NeonButton variant="primary" href="/dashboard/create-listing" className="hidden md:flex">
                        + Post Ad
                    </NeonButton>

                    {isAuthenticated ? (
                        <NeonButton variant="ghost" href="/dashboard">
                            My Account
                        </NeonButton>
                    ) : (
                        <div className="flex items-center gap-2">
                            <NeonButton variant="ghost" href="/login">Log in</NeonButton>
                            <NeonButton variant="outline" href="/signup">Sign up</NeonButton>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
