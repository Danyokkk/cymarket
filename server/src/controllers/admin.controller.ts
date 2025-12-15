import { Request, Response } from 'express';
import { prisma } from '../index';

export const getPendingListings = async (req: Request, res: Response) => {
    try {
        const listings = await prisma.listing.findMany({
            where: { status: 'PENDING' },
            include: { user: true }
        });
        res.json(listings);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

export const approveListing = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        await prisma.listing.update({
            where: { id },
            data: { status: 'ACTIVE' }
        });
        res.json({ message: 'Listing approved' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

export const rejectListing = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { reason } = req.body;
    try {
        await prisma.listing.update({
            where: { id },
            data: { status: 'REJECTED', rejectionReason: reason }
        });
        res.json({ message: 'Listing rejected' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};
