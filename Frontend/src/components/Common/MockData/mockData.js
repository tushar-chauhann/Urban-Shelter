/**
 * Mock data for property listings.
 * TODO: Replace with API integration when backend is ready.
 * Mirrors the Figma mockData.ts structure for consistency.
 */

const MOCK_PROPERTIES = [
    {
        id: "1",
        title: "3BHK Sea View Apartment",
        price: "₹ 4.2 Cr",
        location: "Worli, Mumbai",
        beds: 3,
        baths: 3,
        area: 2100,
        type: "buy",
        propertyType: "Apartment",
        category: "Luxury Apartments",
        views: "12.5K",
        tag: "MOST VIEWED",
        description: "Experience luxury living in this stunning 3-bedroom apartment. Located in the heart of Worli, Mumbai, this property offers modern amenities, spacious interiors, and breathtaking views of the Arabian Sea.",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
        vastuCompliance: "85%",
        locationScore: "9.4",
        walkability: "8.7",
        amenities: ["Swimming Pool", "Gym", "Concierge", "Parking", "Sea View"],
        videos: [
            "https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-with-a-view-of-the-city-3456-large.mp4",
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
        ]
    },
    {
        id: "2",
        title: "4BHK Luxury Penthouse",
        price: "₹ 8.5 Cr",
        location: "Bandra West, Mumbai",
        beds: 4,
        baths: 4,
        area: 3500,
        type: "buy",
        propertyType: "Penthouse",
        category: "Luxury Apartments",
        views: "18.2K",
        tag: "NEW",
        description: "A masterpiece of modern architecture, this 4BHK penthouse in Bandra West features double-height ceilings, a private terrace, and bespoke finishes throughout.",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
        vastuCompliance: "92%",
        locationScore: "9.8",
        walkability: "9.5",
        amenities: ["Private Elevator", "Home Theater", "Infinity Pool", "24/7 Security"],
        videos: [
            "https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-with-high-ceiling-3453-large.mp4",
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
        ]
    },
    {
        id: "3",
        title: "2BHK Modern Apartment",
        price: "₹ 2.5 Cr",
        location: "Marol Naka, Mumbai",
        beds: 2,
        baths: 2,
        area: 1200,
        type: "buy",
        propertyType: "Apartment",
        category: "Luxury Apartments",
        views: "8.1K",
        description: "Modern 2BHK located in the thriving business hub of Marol. Perfect for professionals, featuring smart home automation and proximity to the metro.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
        vastuCompliance: "78%",
        locationScore: "8.5",
        walkability: "8.0",
        amenities: ["Smart Home", "Clubhouse", "Metro Connectivity"],
        videos: [
            "https://assets.mixkit.co/videos/preview/mixkit-curtains-blowing-in-a-modern-bright-room-3451-large.mp4"
        ]
    },
    {
        id: "4",
        title: "5BHK Villa with Pool",
        price: "₹ 15 Cr",
        location: "Juhu, Mumbai",
        beds: 5,
        baths: 6,
        area: 5000,
        type: "buy",
        propertyType: "Villa",
        category: "Waterfront Properties",
        views: "25.3K",
        tag: "PREMIUM",
        description: "Exquisite beachfront villa in Juhu. This sprawling estate offers ultimate privacy, a large swimming pool, and direct access to the beach.",
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
        vastuCompliance: "100%",
        locationScore: "9.9",
        walkability: "7.5",
        amenities: ["Private Beach Access", "Private Pool", "Landscaped Garden", "Staff Quarters"],
        videos: [
            "https://assets.mixkit.co/videos/preview/mixkit-luxurious-villa-with-pool-and-palm-trees-3450-large.mp4"
        ]
    },
    {
        id: "5",
        title: "3BHK Duplex Penthouse",
        price: "₹ 6.8 Cr",
        location: "Powai, Mumbai",
        beds: 3,
        baths: 3,
        area: 2800,
        type: "buy",
        propertyType: "Duplex",
        category: "Luxury Penthouses",
        views: "15.7K",
        tag: "FEATURED",
        description: "Breathtaking duplex penthouse overlooking Powai Lake. Modern design meets tranquil views in this exclusive residence.",
        image: "https://images.unsplash.com/photo-1600573472556-e636c2acda9e?w=800&q=80",
        vastuCompliance: "88%",
        locationScore: "9.2",
        walkability: "8.2",
        amenities: ["Lake View", "Rooftop Garden", "Jacuzzi"],
    },
    {
        id: "6",
        title: "3BHK Smart Home",
        price: "₹ 5.2 Cr",
        location: "Lower Parel, Mumbai",
        beds: 3,
        baths: 3,
        area: 2200,
        type: "buy",
        propertyType: "Apartment",
        category: "Smart Homes",
        views: "16.8K",
        tag: "SMART",
        description: "Fully automated smart home in Mumbai's skyline. Control everything from lighting to climate with your voice or phone.",
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
        vastuCompliance: "82%",
        locationScore: "9.6",
        walkability: "9.2",
        amenities: ["Voice Control", "Climate Control", "High-speed Internet"],
    },
    {
        id: "7",
        title: "3BHK Gated Villa",
        price: "₹ 4.8 Cr",
        location: "Thane West, Mumbai",
        beds: 3,
        baths: 3,
        area: 2400,
        type: "buy",
        propertyType: "Villa",
        category: "Gated Communities",
        views: "13.6K",
        tag: "GATED",
        description: "Elegant villa in a secure gated community. Ideal for families seeking a quiet, community-oriented lifestyle with modern amenities.",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
        vastuCompliance: "95%",
        locationScore: "8.8",
        walkability: "7.0",
        amenities: ["24/7 Security", "Central Park", "Kids Play Area"],
    },
    {
        id: "8",
        title: "2BHK Furnished Apt",
        price: "₹ 65K / mo",
        location: "Andheri East, Mumbai",
        beds: 2,
        baths: 2,
        area: 950,
        type: "rent",
        propertyType: "Apartment",
        category: "Popular Rentals",
        views: "9.2K",
        tag: "READY TO MOVE",
        description: "Tastefully furnished 2BHK apartment in Andheri East. Ready to move in with all modern appliances and furniture included.",
        image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
        vastuCompliance: "75%",
        locationScore: "9.3",
        walkability: "9.0",
        amenities: ["High-speed Lift", "Furniture Included", "Power Backup"],
    },
    {
        id: "9",
        title: "3BHK Family Apartment",
        price: "₹ 85K / mo",
        location: "Bandra West, Mumbai",
        beds: 3,
        baths: 2,
        area: 1400,
        type: "rent",
        propertyType: "Apartment",
        category: "Popular Rentals",
        views: "11.5K",
        description: "Spacious 3BHK family home in Bandra West. Close to schools, markets, and the sea face. Perfect for a growing family.",
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80",
        vastuCompliance: "80%",
        locationScore: "9.7",
        walkability: "9.8",
        amenities: ["Security", "Intercom", "School Nearby"],
    },
    {
        id: "10",
        title: "1BHK Compact Studio",
        price: "₹ 45K / mo",
        location: "Malad West, Mumbai",
        beds: 1,
        baths: 1,
        area: 600,
        type: "rent",
        propertyType: "Studio",
        category: "Popular Rentals",
        views: "6.8K",
        description: "Efficiently designed compact 1BHK studio. Ideal for students or working professionals. Modern finishes and great natural light.",
        image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80",
        vastuCompliance: "70%",
        locationScore: "8.6",
        walkability: "8.4",
        amenities: ["Compact Design", "Natural Light", "Proximity to Mall"],
    },
];

// Group properties into sections by category
function groupByCategory(properties) {
    const groups = {};
    properties.forEach((p) => {
        if (!groups[p.category]) {
            groups[p.category] = [];
        }
        groups[p.category].push(p);
    });
    return groups;
}

export function getSections(type = "buy") {
    const filtered = MOCK_PROPERTIES.filter((p) => p.type === type);
    const groups = groupByCategory(filtered);

    return Object.entries(groups).map(([title, properties]) => {
        const prices = properties.map((p) => {
            const match = p.price.match(/[\d.]+/);
            return match ? parseFloat(match[0]) : 0;
        });
        const minPrice = Math.min(...prices);
        const maxPrice = Math.max(...prices);

        return {
            title,
            count: properties.length,
            priceRange: `₹${minPrice}Cr - ₹${maxPrice}Cr`,
            properties,
        };
    });
}

export default MOCK_PROPERTIES;
