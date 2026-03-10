/**
 * Chat Services — handles bot interactions and LLM logic.
 */

const INTENTS = [
    {
        name: "listing_help",
        regex: /listing|list|add|post|property|house|apartment/i,
        responses: [
            "To create a new listing, go to 'My Listings' and click the '+' icon. You'll need photos and basic property details.",
            "Adding a property is easy! Just head to the listings section and follow the 'Add New' prompts.",
            "I can help with that. Are you looking to list a property for rent or for sale?"
        ],
        followUps: ["Residential List", "Commercial List", "Pricing Help", "Back to Menu"]
    },
    {
        name: "wallet_inquiry",
        regex: /wallet|money|pay|commission|balance|earning|withdraw/i,
        responses: [
            "Your current balance is updated every 24 hours. Check the 'My Wallet' section for a detailed breakdown.",
            "Commissions are processed after successful lead validation. You can track them in your wallet.",
            "Need help with payments? Your wallet dashboard shows all pending and cleared earnings."
        ],
        followUps: ["Check Balance", "Withdrawal Info", "Commission Rates", "Back to Menu"]
    },
    {
        name: "bug_report",
        regex: /bug|error|fixed|issue|broken|not working|crash/i,
        responses: [
            "I've flagged this for our technical team. Could you please describe what happened when the error occurred?",
            "Sorry about the trouble! I'm reporting this bug now. Any specific error message you saw?",
            "Technical glitch? I'll let the team know. Please share more details if you can."
        ],
        followUps: ["Report App Bug", "Report Web Bug", "UI Glitch", "Back to Menu"]
    },
    {
        name: "tier_info",
        regex: /tier|level|platinum|gold|silver|membership|status/i,
        responses: [
            "UrbanShelter has three tiers: Silver, Gold, and Platinum. Higher tiers offer lower commission rates.",
            "Your tier status depends on your performance. Platinum members get priority visibility!",
            "Interested in our tiers? You can upgrade your plan in the settings to unlock more benefits."
        ],
        followUps: ["Platinum Benefits", "Gold Benefits", "Silver Benefits", "Back to Menu"]
    },
    {
        name: "greeting",
        regex: /hi|hello|hey|good morning|good evening|who are you|back to menu/i,
        responses: [
            "Hi Jatin! 👋 I'm UrbanBot. How can I assist you today?",
            "Hello! I'm here to help with your Seller Portal. What's on your mind?",
            "Hey there! Need help with your listings or wallet?"
        ],
        followUps: ["Listing Help", "Wallet Inquiry", "Report Bug", "Tier Question"]
    }
];

const FALLBACK_RESPONSES = [
    "I'm not sure I understand. I can help with listings, wallet status, or reporting bugs. Could you rephrase?",
    "That's a bit outside my expertise. Try asking about 'how to list a property' or 'check my balance'.",
    "I'm still learning! Would you like to speak with a human agent, or can I help with platform support?"
];

/**
 * Simulates an LLM response based on user input with robust matching and randomization.
 */
export async function getBotResponse(userMessage) {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const msg = userMessage.toLowerCase();

    for (const intent of INTENTS) {
        if (intent.regex.test(msg)) {
            const randomIndex = Math.floor(Math.random() * intent.responses.length);
            return {
                text: intent.responses[randomIndex],
                followUps: intent.followUps
            };
        }
    }

    // Default fallback
    const fallbackIndex = Math.floor(Math.random() * FALLBACK_RESPONSES.length);
    return {
        text: FALLBACK_RESPONSES[fallbackIndex],
        followUps: ["Listing Help", "Wallet Inquiry", "Report Bug", "Tier Question"]
    };
}
