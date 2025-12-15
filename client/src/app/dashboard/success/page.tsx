import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function SuccessPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
            <div className="bg-green-100 text-green-600 p-4 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
            </div>
            <h1 className="text-3xl font-bold">Ad Published Successfully!</h1>
            <p className="text-muted-foreground max-w-md">
                Your listing is now live. You can view it in your dashboard or edit it anytime.
            </p>
            <div className="flex gap-4">
                <Button asChild>
                    <Link href="/">View Listing</Link>
                </Button>
                <Button variant="outline" asChild>
                    <Link href="/dashboard/create-listing">Post Another</Link>
                </Button>
            </div>
        </div>
    );
}
