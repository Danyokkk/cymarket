'use client';

import { NeonButton } from '@/components/ui/neon-button';
import { GlowingCard } from '@/components/ui/glowing-card';
import { motion } from 'framer-motion';
import Link from 'next/link';

// Mock data for now, eventually fetch from API
const MY_LISTINGS = [
    { id: 1, title: '2023 Tesla Model 3', price: '42,000', views: 124, status: 'Active' },
    { id: 2, title: 'iPhone 15 Pro Max', price: '1,100', views: 45, status: 'Pending' },
];

export default function DashboardPage() {
    return (
        <div className="container pt-24 pb-10 space-y-8">
            <div className="flex justify-between items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <h1 className="text-4xl font-black text-white">My Dashboard</h1>
                    <p className="text-muted-foreground">Manage your listings and account</p>
                </motion.div>
                <NeonButton href="/dashboard/create-listing">
                    + Post New Ad
                </NeonButton>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {['Total Views', 'Active Ads', 'Messages'].map((stat, i) => (
                    <GlowingCard key={stat} className="p-6">
                        <h3 className="text-muted-foreground text-sm font-medium">{stat}</h3>
                        <div className="text-3xl font-black text-white mt-2">
                            {i === 0 ? '1,234' : i === 1 ? '5' : '12'}
                        </div>
                    </GlowingCard>
                ))}
            </div>

            {/* Listings */}
            <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white">Your Listings</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {MY_LISTINGS.map((item) => (
                        <GlowingCard key={item.id} className="p-0 overflow-hidden group">
                            <div className="aspect-video bg-muted relative">
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white/20 font-bold">IMAGE</div>
                                <div className={`absolute top-2 right-2 px-2 py-1 rounded text-xs font-bold ${item.status === 'Active' ? 'bg-green-500/20 text-green-500 border border-green-500/50' : 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/50'
                                    }`}>
                                    {item.status}
                                </div>
                            </div>
                            <div className="p-5 space-y-4">
                                <div>
                                    <h3 className="font-bold text-white text-lg">{item.title}</h3>
                                    <p className="text-primary font-bold">€{item.price}</p>
                                </div>
                                <div className="flex justify-between items-center pt-4 border-t border-white/10">
                                    <span className="text-xs text-muted-foreground">{item.views} views</span>
                                    <NeonButton variant="ghost" className="text-xs h-8">Edit</NeonButton>
                                </div>
                            </div>
                        </GlowingCard>
                    ))}

                    {/* Add New Placeholder */}
                    <Link href="/dashboard/create-listing">
                        <GlowingCard className="h-full flex flex-col items-center justify-center gap-4 border-dashed border-white/20 hover:border-primary/50 group cursor-pointer min-h-[300px]">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                <span className="text-4xl text-white/50 group-hover:text-primary transition-colors">+</span>
                            </div>
                            <p className="font-bold text-white/50 group-hover:text-white transition-colors">Create New Listing</p>
                        </GlowingCard>
                    </Link>
                </div>
            </div>
        </div>
    );
}
