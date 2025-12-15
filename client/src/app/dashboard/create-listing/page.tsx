'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { NeonButton } from '@/components/ui/neon-button';
import { ModernInput } from '@/components/ui/modern-input';
import { GlowingCard } from '@/components/ui/glowing-card';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/simple-select';
import { Textarea } from '@/components/ui/textarea';
import api from '@/services/api';
import { motion } from 'framer-motion';

const CATEGORIES = [
    "REAL_ESTATE_SALE", "REAL_ESTATE_RENT", "MOTORS", "JOBS", "ELECTRONICS_APPLIANCES",
    "MOBILE_PHONES_COMMUNICATION", "COMPUTERS_GAMING", "CLOTHES_FOOTWEAR_ACCESSORIES",
    "HOME_GARDEN_POOL", "HOBBIES_SPORTS_LEISURE", "ANIMALS_PETS", "HEALTH_BEAUTY",
    "SERVICES", "BUSINESS", "CARS", "CAR_RENTALS", "MOTORBIKES", "AUTO_PARTS",
    "BOATS_SAILING_MARINE_EQUIPMENT", "BUSES", "VANS", "TOOLS_EQUIPMENT", "TRAILERS"
];

const LOCATIONS = ["FAMAGUSTA", "NICOSIA", "LIMASSOL", "LARNACA", "PAPHOS", "OTHER"];

export default function CreateListingPage() {
    const router = useRouter();
    const { register, handleSubmit, setValue, formState: { errors } } = useForm();
    const [submitting, setSubmitting] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [files, setFiles] = useState<File[]>([]);
    const [previews, setPreviews] = useState<string[]>([]);
    const [aiError, setAiError] = useState('');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files);
            setFiles(prev => [...prev, ...newFiles]);

            const newPreviews = newFiles.map(file => URL.createObjectURL(file));
            setPreviews(prev => [...prev, ...newPreviews]);
        }
    };

    const runAiAnalysis = async () => {
        if (files.length === 0) {
            setAiError("Please upload an image first.");
            return;
        }
        setAnalyzing(true);
        setAiError('');

        const formData = new FormData();
        formData.append('image', files[0]);

        try {
            const res = await api.post('/listings/analyze', formData);
            const data = res.data;
            setValue('title', data.title);
            setValue('description', data.description);
            if (CATEGORIES.includes(data.category)) {
                setValue('category', data.category);
            }
        } catch (error) {
            setAiError("Failed to analyze image. Please fill details manually.");
            console.error(error);
        } finally {
            setAnalyzing(false);
        }
    };

    const onSubmit = async (data: any) => {
        setSubmitting(true);
        const formData = new FormData();

        Object.keys(data).forEach(key => formData.append(key, data[key]));
        files.forEach(file => formData.append('files', file));

        try {
            await api.post('/listings', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            router.push('/dashboard/success');
        } catch (error) {
            console.error(error);
            alert('Failed to create listing');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto pt-24 pb-10 px-4 space-y-8">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
            >
                <h1 className="text-4xl font-black text-white">Create New Listing</h1>
                <p className="text-muted-foreground mt-2">Sell your items faster with AI</p>
            </motion.div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

                {/* Section 1: Media */}
                <GlowingCard className="space-y-6">
                    <div className="flex justify-between items-center">
                        <Label className="text-xl font-bold text-white">1. Photos & Videos</Label>
                        {files.length > 0 && (
                            <NeonButton
                                type="button"
                                variant="outline"
                                onClick={runAiAnalysis}
                                disabled={analyzing}
                                className="text-xs py-2 h-auto"
                            >
                                {analyzing ? "Analyzing..." : "✨ Auto-fill with AI"}
                            </NeonButton>
                        )}
                    </div>

                    <div className="border-2 border-dashed border-white/10 rounded-xl p-10 text-center hover:bg-white/5 transition-colors cursor-pointer group" onClick={() => document.getElementById('file-upload')?.click()}>
                        <input
                            type="file"
                            multiple
                            accept="image/*,video/*"
                            className="hidden"
                            id="file-upload"
                            onChange={handleFileChange}
                        />
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                <span className="text-3xl">+</span>
                            </div>
                            <div>
                                <p className="font-bold text-white">Drop files here or click to upload</p>
                                <p className="text-sm text-muted-foreground">Support for images and videos</p>
                            </div>
                        </div>
                    </div>

                    {previews.length > 0 && (
                        <div className="grid grid-cols-4 gap-4">
                            {previews.map((src, idx) => (
                                <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-white/10">
                                    <img src={src} alt="Preview" className="object-cover w-full h-full" />
                                </div>
                            ))}
                        </div>
                    )}
                    {aiError && <p className="text-sm text-red-500">{aiError}</p>}
                </GlowingCard>

                {/* Section 2: Details */}
                <GlowingCard className="space-y-6">
                    <Label className="text-xl font-bold text-white">2. Item Details</Label>

                    <div className="space-y-4">
                        <ModernInput
                            id="title"
                            label="Title"
                            {...register("title", { required: true })}
                        />
                        {errors.title && <span className="text-red-500 text-sm">Title is required</span>}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label>Category</Label>
                                <Select id="category" {...register("category", { required: true })} className="bg-background border-input">
                                    <option value="">Select Category</option>
                                    {CATEGORIES.map(cat => (
                                        <option key={cat} value={cat}>{cat.replace(/_/g, ' ')}</option>
                                    ))}
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Location</Label>
                                <Select id="location" {...register("location", { required: true })} className="bg-background border-input">
                                    <option value="">Select Location</option>
                                    {LOCATIONS.map(loc => (
                                        <option key={loc} value={loc}>{loc}</option>
                                    ))}
                                </Select>
                            </div>
                        </div>

                        <ModernInput
                            id="price"
                            type="number"
                            step="0.01"
                            label="Price (€)"
                            {...register("price", { required: true })}
                        />

                        <div className="space-y-2">
                            <Label>Description</Label>
                            <Textarea
                                id="description"
                                {...register("description", { required: true })}
                                placeholder="Describe your item... (Condition, age, features)"
                                className="h-32 bg-transparent border-white/10 focus:border-primary transition-colors"
                            />
                        </div>
                    </div>
                </GlowingCard>

                {/* Section 3: Contact */}
                <GlowingCard className="space-y-6">
                    <Label className="text-xl font-bold text-white">3. Contact Info</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ModernInput
                            id="phone"
                            type="tel"
                            label="Phone Number"
                            {...register("phone")}
                        />
                        <div className="space-y-2">
                            <Label>Contact Preference</Label>
                            <Select id="preference" {...register("contactPref")} className="bg-background border-input">
                                <option value="PHONE_AND_CHAT">Phone & Chat</option>
                                <option value="ONLY_CHAT">Chat Only</option>
                                <option value="ONLY_PHONE">Phone Only</option>
                            </Select>
                        </div>
                    </div>
                </GlowingCard>

                {/* Actions */}
                <div className="flex justify-end gap-4 pt-4">
                    <NeonButton type="button" variant="ghost" onClick={() => router.back()}>Cancel</NeonButton>
                    <NeonButton type="submit" variant="primary" disabled={submitting} className="px-12">
                        {submitting ? "Publishing..." : "Publish Listing"}
                    </NeonButton>
                </div>
            </form>
        </div>
    );
}
