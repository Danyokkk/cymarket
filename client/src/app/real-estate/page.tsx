import CategoryTemplate from "@/components/shared/CategoryTemplate";

export default function RealEstatePage() {
    return <CategoryTemplate title="Real Estate" categoryFilter={["REAL_ESTATE_SALE", "REAL_ESTATE_RENT"]} />;
}
