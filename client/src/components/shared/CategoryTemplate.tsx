'use client';

import { useEffect, useState } from 'react';
import api from '@/services/api';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface Listing {
    id: string;
    title: string;
    price: number;
    location: string;
    images: string[];
    createdAt: string;
    category: string;
}

export default function CategoryTemplate({ title, categoryFilter }: { title: string, categoryFilter: string | string[] }) {
    const [listings, setListings] = useState<Listing[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchListings = async () => {
            // In a real app we'd pass the array or handle multiple categories in the API
            // For now, let's just fetch all and filter client-side or use the primary one
            const catQuery = Array.isArray(categoryFilter) ? categoryFilter.join(',') : categoryFilter;
            try {
                const res = await api.get('/listings', { params: { category: catQuery } });
                setListings(res.data.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchListings();
    }, [categoryFilter]);

    return (
        <div className="container py-12 space-y-8">
            <div className="flex flex-col gap-4 text-center md:text-left md:flex-row md:justify-between md:items-center">
                <div>
                    <h1 className="text-4xl font-extrabold tracking-tight">{title}</h1>
                    <p className="text-muted-foreground mt-2">Find the best deals in Cyprus</p>
                </div>
                <Button>Post an ad in {title}</Button>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                        <div key={i} className="rounded-xl border bg-card h-80 animate-pulse" />
                    ))}
                </div>
            ) : listings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {listings.map((listing, i) => (
                        <motion.div
                            key={listing.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                        >
                            <Link href={`/listings/${listing.id}`} className="group block h-full">
                                <div className="rounded-xl border bg-card overflow-hidden hover:shadow-lg transition-all h-full flex flex-col hover:-translate-y-1">
                                    <div className="aspect-[4/3] bg-muted relative overflow-hidden">
                                        {listing.images[0] ? (
                                            <img src={`http://localhost:5000/${listing.images[0]}`} alt={listing.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                                        ) : (
                                            <div className="w-full h-full bg-secondary flex items-center justify-center text-muted-foreground">No Image</div>
                                        )}
                                        <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-full backdrop-blur-md">
                                            {listing.location}
                                        </div>
                                    </div>
                                    <div className="p-4 flex flex-col flex-1 gap-2">
                                        <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">{listing.title}</h3>
                                        <p className="text-xl font-bold text-primary">€{listing.price.toLocaleString()}</p>
                                        <div className="mt-auto pt-4 flex items-center justify-between text-xs text-muted-foreground border-t">
                                            <span>{new Date(listing.createdAt).toLocaleDateString()}</span>
                                            <span>{listing.category.replace(/_/g, ' ')}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 text-muted-foreground">
                    <p className="text-xl">No listings found in this category yet.</p>
                    <Button variant="link" className="mt-2">Be the first to post!</Button>
                </div>
            )}
        </div>
    );
}
