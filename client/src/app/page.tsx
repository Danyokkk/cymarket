'use client';

import { motion } from 'framer-motion';
import { ParticleBackground } from '@/components/ui/particle-background';
import { NeonButton } from '@/components/ui/neon-button';
import { GlowingCard } from '@/components/ui/glowing-card';
import { ModernInput } from '@/components/ui/modern-input';
import Link from 'next/link';

const CATEGORIES = [
  { title: 'Motors', icon: '🚗', href: '/motors', count: '2.4k+' },
  { title: 'Real Estate', icon: '🏠', href: '/real-estate', count: '1.2k+' },
  { title: 'Jobs', icon: '💼', href: '/jobs', count: '800+' },
  { title: 'Electronics', icon: '📱', href: '/electronics', count: '4.1k+' },
  { title: 'Furniture', icon: '🛋️', href: '/furniture', count: '1.5k+' },
  { title: 'Services', icon: '🔧', href: '/services', count: '900+' },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex flex-col items-center justify-center overflow-hidden">
        <ParticleBackground />

        <div className="z-10 text-center space-y-8 max-w-4xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 text-white">
              BUY. SELL. <br />
              <span className="text-primary neon-text">CYPRUS.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              The advanced marketplace for the future. <br />
              Zero fees. Instant connections. AI-powered.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative max-w-xl mx-auto"
          >
            <div className="flex gap-2 p-2 rounded-2xl glass-heavy border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
              <input
                type="text"
                placeholder="What are you looking for?"
                className="flex-1 bg-transparent border-none outline-none px-4 text-lg text-white placeholder-white/30"
              />
              <NeonButton variant="primary">Search</NeonButton>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-current rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Categories Grid */}
      <section className="container py-20">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-white">Categories</h2>
            <p className="text-muted-foreground mt-2">Explore thousands of listings</p>
          </div>
          <Link href="/categories" className="text-primary hover:text-white transition-colors">View all →</Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {CATEGORIES.map((cat, i) => (
            <Link key={cat.title} href={cat.href}>
              <GlowingCard className="h-full flex flex-col items-center justify-center gap-4 text-center p-8 hover:-translate-y-2">
                <span className="text-4xl">{cat.icon}</span>
                <div>
                  <h3 className="font-bold text-white">{cat.title}</h3>
                  <span className="text-xs text-muted-foreground">{cat.count} ads</span>
                </div>
              </GlowingCard>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Section Placeholder */}
      <section className="container py-20 border-t border-white/5">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-white flex items-center gap-3">
              Trending Now <span className="text-xs bg-primary text-black px-2 py-1 rounded font-bold uppercase">Hot</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <GlowingCard key={i} className="p-0 overflow-hidden group">
              <div className="aspect-[4/3] bg-muted relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                {/* Placeholder Image */}
                <div className="w-full h-full bg-[#1a1a1a] flex items-center justify-center text-white/10 text-4xl font-black">IMAGE</div>

                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white border border-white/10">
                  Motors
                </div>
              </div>
              <div className="p-5 space-y-3">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-lg text-white line-clamp-1">2023 Tesla Model 3 Performance</h3>
                </div>
                <div className="text-2xl font-black text-primary">€42,000</div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>Limassol</span>
                  <span>•</span>
                  <span>2h ago</span>
                </div>
              </div>
            </GlowingCard>
          ))}
        </div>
      </section>
    </div>
  );
}
