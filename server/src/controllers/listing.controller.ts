import { Request, Response } from 'express';
import { prisma } from '../index';
import { AuthRequest } from '../middleware/auth.middleware';
import { generateListingDetails, detectDuplicates } from '../services/ai.service';

export const analyzeListingImage = async (req: Request, res: Response) => {
    const file = req.file as Express.Multer.File;
    if (!file) return res.status(400).json({ error: 'Image required' });

    try {
        const analysis = await generateListingDetails(file.path);
        res.json(analysis);
    } catch (error) {
        console.error("AI Analysis error", error);
        res.status(500).json({ error: 'Analysis failed' });
    }
};

export const createListing = async (req: Request, res: Response) => {
    const userId = (req as AuthRequest).user?.id;
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const {
        title, description, price, category, location, locationDetail,
        youtubeLink, tiktokLink, contactPref
    } = req.body;

    // Files would be handled by multer and available in req.files
    const files = req.files as Express.Multer.File[];
    const images: string[] = [];
    const videos: string[] = [];

    if (files) {
        files.forEach(f => {
            if (f.mimetype.startsWith('image')) images.push(f.path);
            else if (f.mimetype.startsWith('video')) videos.push(f.path);
        });
    }

    try {
        const isDuplicate = await detectDuplicates(title, description);
        if (isDuplicate) {
            return res.status(400).json({ error: 'Duplicate listing detected' });
        }

        const listing = await prisma.listing.create({
            data: {
                title,
                description,
                price: parseFloat(price),
                category,
                location,
                locationDetail,
                youtubeLink,
                tiktokLink,
                images,
                videos,
                userId
            }
        });

        res.status(201).json(listing);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create listing' });
    }
};

export const getListings = async (req: Request, res: Response) => {
    const { category, location, search, page = 1 } = req.query as any;
    const skip = (Number(page) - 1) * 20;

    const where: any = { status: 'ACTIVE' };
    if (category) {
        const categories = (category as string).split(',');
        if (categories.length > 1) {
            where.category = { in: categories };
        } else {
            where.category = category;
        }
    }
    if (location) where.location = location;
    if (search) {
        where.OR = [
            { title: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } }
        ];
    }

    try {
        const listings = await prisma.listing.findMany({
            where,
            skip,
            take: 20,
            orderBy: {
                isPromoted: 'desc',
                createdAt: 'desc'
            },
            include: { user: { select: { name: true, avatarUrl: true } } }
        });
        const total = await prisma.listing.count({ where });
        res.json({ data: listings, meta: { total, page: Number(page) } });
    } catch (error) {
        res.status(500).json({ error: 'Error fetching listings' });
    }
};

export const getListingById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const listing = await prisma.listing.findUnique({
            where: { id },
            include: { user: { select: { id: true, name: true, avatarUrl: true, phone: true, contactPref: true, createdAt: true } } }
        });
        if (!listing) return res.status(404).json({ error: 'Not found' });

        // Increment view count (async, don't await)
        prisma.listing.update({ where: { id }, data: { views: { increment: 1 } } }).catch(() => { });

        res.json(listing);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

export const getActiveCategories = async (req: Request, res: Response) => {
    try {
        const categories = await prisma.listing.findMany({
            where: { status: 'ACTIVE' },
            select: { category: true },
            distinct: ['category']
        });
        res.json(categories.map(c => c.category));
    } catch (error) {
        console.error("Error fetching categories:", error);
        res.status(500).json({ error: 'Failed to fetch categories' });
    }
};
