export const generateListingDetails = async (imageUrl: string) => {
    // This is where you would call OpenAI or Gemini API
    // For now, return a mock response
    return {
        title: "Mock AI Generated Title based on image",
        description: "This is a high quality item detected by AI. It appears to be in good condition. (AI Generated)",
        category: "ELECTRONICS_APPLIANCES",
        tags: ["electronics", "used", "good condition"],
        details: {
            brand: "Generic",
            color: "Black"
        }
    };
};

export const detectDuplicates = async (title: string, description: string) => {
    // Implement hash/similarity check here
    return false;
};
