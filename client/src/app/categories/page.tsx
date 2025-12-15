'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { GlowingCard } from '@/components/ui/glowing-card';
import { ParticleBackground } from '@/components/ui/particle-background';
import api from '@/services/api';

const CategoryCard = ({ category, index }: { category: string; index: number }) => {
    return (
        <Link href={`/?category=${category}`} className="block h-full">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-full"
            >
                <GlowingCard className="h-full flex flex-col items-center justify-center text-center p-8 gap-4 hover:bg-white/5 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2 shadow-[0_0_15px_rgba(203,195,227,0.3)]">
                        <span className="text-3xl">
                            {/* Simple icon mapping based on first letter or generic */}
                            {category === 'CARS' ? '🚗' :
                                category === 'REAL_ESTATE_SALE' ? '🏠' :
                                    category === 'JOBS' ? '💼' : '📦'}
                        </span>
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                        {category.replace(/_/g, ' ')}
                    </h3>
                    <p className="text-sm text-muted-foreground group-hover:text-white/80 transition-colors">
                        Browse Listings &rarr;
                    </p>
                </GlowingCard>
            </motion.div>
        </Link>
    );
};

export default function CategoriesPage() {
    const [categories, setCategories] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/listings/categories')
            .then(res => {
                setCategories(res.data);
            })
            .catch(err => console.error("Failed to fetch categories", err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="relative min-h-screen pt-24 pb-12">
            <ParticleBackground />

            <div className="container relative z-10 space-y-12">
                <div className="text-center space-y-4">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-black text-white tracking-tight"
                    >
                        Explore Categories
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-muted-foreground max-w-2xl mx-auto"
                    >
                        Discover items across our growing marketplace.
                        Categories update automatically as new listings are posted!
                    </motion.p>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                            <div key={i} className="h-64 rounded-xl bg-white/5 animate-pulse border border-white/5" />
                        ))}
                    </div>
                ) : categories.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {categories.map((cat, idx) => (
                            <CategoryCard key={cat} category={cat} index={idx} />
                        ))}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20 space-y-6"
                    >
                        <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
                            <span className="text-5xl">🕸️</span>
                        </div>
                        <h2 className="text-2xl font-bold text-white">No categories yet.</h2>
                        <p className="text-muted-foreground">Be the first to post an ad and create a category!</p>
                        <Link href="/dashboard/create-listing" className="inline-block mt-4">
                            <button className="px-8 py-3 rounded-full bg-primary text-black font-bold hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(203,195,227,0.4)]">
                                Post First Ad
                            </button>
                        </Link>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
