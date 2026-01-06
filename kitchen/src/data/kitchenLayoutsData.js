import { Check, ArrowRight, Ruler, Palette, Wrench, Star, Users, Clock, Zap, X, Play, RotateCw, ZoomIn, ZoomOut, Grid, Home } from "lucide-react";
import video from "../videos/video.mp4";

export const kitchenLayouts = [
//   {
//     id: "l-shaped",
//     name: "L-Shaped Kitchen",
//     image: "https://images.jdmagicbox.com/quickquotes/images/main/modern-modular-l-shape-kitchen-design-with-a-glossy-finish-2217153503-ovqxb4cz.jpg",
//     dimensions: "8' x 10' minimum",
//     description: "Perfect for corner spaces with efficient workflow",
//     popularity: "Most Popular"
//   },
//   {
//     id: "u-shaped",
//     name: "U-Shaped Kitchen",
//     image: "https://ii1.pepperfry.com/assets/w23-pf-PlushModularUshapedKitcheninOystercolour1.jpg",
//     dimensions: "10' x 12' minimum",
//     description: "Maximum storage and counter space",
//     popularity: "Premium"
//   },
//   {
//     id: "galley",
//     name: "Galley Kitchen",
//     image: "https://media.designcafe.com/wp-content/uploads/2020/07/14133130/galley-kitchen-design-with-lacquered-glass.jpg",
//     dimensions: "7' x 10' minimum",
//     description: "Efficient for small spaces",
//     popularity: "Budget Friendly"
//   },
//   {
//     id: "island",
//     name: "Island Kitchen",
//     image: "https://media.designcafe.com/wp-content/uploads/2021/11/22194950/l-shaped-kitchen-layout-ideas-with-island.jpg",
//     dimensions: "12' x 15' minimum",
//     description: "Perfect for entertaining",
//     popularity: "Luxury"
//   },
//   {
//     id: "one-wall",
//     name: "One-Wall Kitchen",
//     image: "https://cloudfrontgharpediabucket.gharpedia.com/uploads/2018/04/Single-Wall-Kitchen-Layout-02-0503070003.jpg",
//     dimensions: "6' x 8' minimum",
//     description: "Ideal for studio apartments",
//     popularity: "Budget"
//   },
//   {
//     id: "peninsula",
//     name: "Peninsula Kitchen",
//     image: "https://www.khov.com/blog/wp-content/uploads/2021/09/75475_Four-Seasons-at-Sun-City-West_Saguaro_Kitchen-with-Peninsula-1600x1024.jpg",
//     dimensions: "10' x 12' minimum",
//     description: "Great for open floor plans",
//     popularity: "Popular"
//   },
//   {
//     id: "g-shaped",
//     name: "G-Shaped Kitchen",
//     image: "https://www.regalokitchens.com/images/kitchen/g-shaped-kitchen/g-shaped-kitchen2.jpg",
//     dimensions: "12' x 15' minimum",
//     description: "Maximum counter and storage space",
//     popularity: "Luxury"
//   },
//   {
//     id: "parallel",
//     name: "Parallel Kitchen",
//     image: "https://media.designcafe.com/wp-content/uploads/2020/09/11150811/underrated-tones-parallel-kitchen.jpg",
//     dimensions: "8' x 12' minimum",
//     description: "Space efficient design",
//     popularity: "Space Efficient"
//   }
 {
      id: "l-shaped",
      name: "L-Shaped Kitchen",
      image: "https://images.jdmagicbox.com/quickquotes/images_main/modern-modular-l-shape-kitchen-design-with-a-glossy-finish-2217153503-ovqxb4cz.jpg",
      directionalImages: [
        "https://images.woodenstreet.de/image/data/modular%20kitchen/22.jpg"
      ],
      video3D: video,
      description: "Perfect for corner spaces, maximizes workflow efficiency with two adjacent walls",
      benefits: [
        { icon: Users, title: "Space Efficient", description: "Maximizes corner utilization" },
        { icon: Zap, title: "Workflow Optimized", description: "Efficient triangular workflow" },
        { icon: Star, title: "Versatile", description: "Fits small to medium spaces" },
        { icon: Clock, title: "Time Saving", description: "Reduces movement between stations" }
      ],
      idealFor: "Apartments, small homes, corner spaces",
      dimensions: "8' x 10' minimum",
      popularity: "Most Popular",
      category: "space-efficient",
      features: [
        "Corner cabinet solutions",
        "Efficient work triangle",
        "Ample counter space",
        "Easy appliance placement"
      ],
      pros: ["Great for small spaces", "Cost-effective", "Easy to maintain"],
      cons: ["Limited counter space", "Corner cabinets can be hard to access"],
      style: "Modern, Contemporary, Traditional"
    },
    {
      id: "u-shaped",
      name: "U-Shaped Kitchen",
      image: "https://ii1.pepperfry.com/assets/w23-pf-PlushModularUshapedKitcheninOystercolour1.jpg",
      directionalImages: [
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80"
      ],
      video3D: "https://assets.mixkit.co/videos/preview/mixkit-modern-kitchen-interior-3d-animation-43383-large.mp4",
      description: "Three walls of cabinetry and appliances create an efficient work triangle",
      benefits: [
        { icon: Users, title: "Maximum Storage", description: "Three walls of storage space" },
        { icon: Zap, title: "Optimal Workflow", description: "Perfect work triangle efficiency" },
        { icon: Star, title: "Multiple Cooks", description: "Space for multiple people" },
        { icon: Clock, title: "Organized", description: "Everything within easy reach" }
      ],
      idealFor: "Large families, spacious homes, serious cooks",
      dimensions: "10' x 12' minimum",
      popularity: "Premium",
      category: "efficient",
      features: [
        "Three-wall configuration",
        "Optimal work triangle",
        "Maximum storage capacity",
        "Multiple work zones"
      ],
      pros: ["Excellent storage", "Efficient workflow", "Great for multiple cooks"],
      cons: ["Requires more space", "Can feel enclosed", "Higher cost"],
      style: "Modern, Luxury, Traditional"
    },
    {
      id: "galley",
      name: "Galley Kitchen",
      image: "https://media.designcafe.com/wp-content/uploads/2020/07/14133130/galley-kitchen-design-with-lacquered-glass.jpg",
      directionalImages: [
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80"
      ],
      video3D: "https://assets.mixkit.co/videos/preview/mixkit-modern-kitchen-interior-3d-animation-43383-large.mp4",
      description: "Efficient corridor-style layout perfect for small spaces and single cooks",
      benefits: [
        { icon: Users, title: "Space Saving", description: "Ideal for narrow spaces" },
        { icon: Zap, title: "Linear Workflow", description: "Straight-line efficiency" },
        { icon: Star, title: "Compact", description: "Maximizes small footprints" },
        { icon: Clock, title: "Quick Access", description: "Everything within steps" }
      ],
      idealFor: "Apartments, small homes, narrow spaces",
      dimensions: "7' x 10' minimum",
      popularity: "Budget Friendly",
      category: "compact",
      features: [
        "Parallel countertops",
        "Efficient linear workflow",
        "Space-saving design",
        "Easy cleaning"
      ],
      pros: ["Great for small spaces", "Cost-effective", "Easy to navigate"],
      cons: ["Limited to one cook", "Can feel cramped", "Limited counter space"],
      style: "Modern, Minimalist, Contemporary"
    },
    {
      id: "island",
      name: "Island Kitchen",
      image: "https://media.designcafe.com/wp-content/uploads/2021/11/22194950/l-shaped-kitchen-layout-ideas-with-island.jpg",
      directionalImages: [
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80"
      ],
      video3D: "https://assets.mixkit.co/videos/preview/mixkit-modern-kitchen-interior-3d-animation-43383-large.mp4",
      description: "Central island provides additional workspace, storage, and social interaction space",
      benefits: [
        { icon: Users, title: "Social Hub", description: "Perfect for entertaining" },
        { icon: Zap, title: "Multi-functional", description: "Extra workspace and storage" },
        { icon: Star, title: "Versatile", description: "Various layout combinations" },
        { icon: Clock, title: "Efficient", description: "Centralized workflow" }
      ],
      idealFor: "Large homes, open floor plans, entertainers",
      dimensions: "12' x 15' minimum",
      popularity: "Luxury",
      category: "social",
      features: [
        "Central island workspace",
        "Additional storage",
        "Entertainment space",
        "Multiple configurations"
      ],
      pros: ["Great for entertaining", "Additional workspace", "Social interaction space"],
      cons: ["Requires large space", "Higher cost", "Can disrupt workflow"],
      style: "Modern, Contemporary, Farmhouse"
    },
    {
      id: "one-wall",
      name: "One-Wall Kitchen",
      image: "https://cloudfrontgharpediabucket.gharpedia.com/uploads/2018/04/Single-Wall-Kitchen-Layout-02-0503070003.jpg",
      directionalImages: [
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80"
      ],
      video3D: "https://assets.mixkit.co/videos/preview/mixkit-modern-kitchen-interior-3d-animation-43383-large.mp4",
      description: "All appliances and cabinets along a single wall, perfect for studio apartments",
      benefits: [
        { icon: Users, title: "Space Maximizing", description: "Ideal for very small spaces" },
        { icon: Zap, title: "Simple Layout", description: "Easy to design and install" },
        { icon: Star, title: "Open Feel", description: "Doesn't obstruct room flow" },
        { icon: Clock, title: "Cost Effective", description: "Minimal cabinetry needed" }
      ],
      idealFor: "Studio apartments, lofts, small spaces",
      dimensions: "6' x 8' minimum",
      popularity: "Budget",
      category: "minimal",
      features: [
        "Single wall configuration",
        "Space-saving design",
        "Open floor plan friendly",
        "Minimalist approach"
      ],
      pros: ["Very space efficient", "Lowest cost", "Easy to maintain"],
      cons: ["Limited counter space", "No work triangle", "Limited storage"],
      style: "Minimalist, Modern, Industrial"
    },
    {
      id: "peninsula",
      name: "Peninsula Kitchen",
      image: "https://www.khov.com/blog/wp-content/uploads/2021/09/75475_Four-Seasons-at-Sun-City-West_Saguaro_Kitchen-with-Peninsula-1600x1024.jpg",
      directionalImages: [
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80"
      ],
      video3D: "https://assets.mixkit.co/videos/preview/mixkit-modern-kitchen-interior-3d-animation-43383-large.mp4",
      description: "Connected countertop extension that creates additional workspace and separation",
      benefits: [
        { icon: Users, title: "Space Definition", description: "Defines kitchen area in open spaces" },
        { icon: Zap, title: "Island Alternative", description: "Island benefits without floor space" },
        { icon: Star, title: "Versatile", description: "Works with various layouts" },
        { icon: Clock, title: "Social", description: "Creates casual dining space" }
      ],
      idealFor: "Open floor plans, medium-sized homes",
      dimensions: "10' x 12' minimum",
      popularity: "Popular",
      category: "versatile",
      features: [
        "Connected counter extension",
        "Additional workspace",
        "Room separation",
        "Breakfast bar option"
      ],
      pros: ["Defines space", "Additional seating", "More affordable than island"],
      cons: ["Fixed position", "Limited mobility around it", "Can feel bulky"],
      style: "Transitional, Modern, Traditional"
    },
    {
      id: "g-shaped",
      name: "G-Shaped Kitchen",
      image: "https://www.regalokitchens.com/images/kitchen/g-shaped-kitchen/g-shaped-kitchen2.jpg",
      directionalImages: [
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80"
      ],
      video3D: "https://assets.mixkit.co/videos/preview/mixkit-modern-kitchen-interior-3d-animation-43383-large.mp4",
      description: "U-shaped kitchen with a peninsula extension, offering maximum storage and workspace",
      benefits: [
        { icon: Users, title: "Maximum Workspace", description: "Largest counter area available" },
        { icon: Zap, title: "Superior Storage", description: "Maximum cabinet space" },
        { icon: Star, title: "Multiple Zones", description: "Separate cooking and prep areas" },
        { icon: Clock, title: "Family Friendly", description: "Space for multiple cooks" }
      ],
      idealFor: "Large families, spacious homes, serious entertainers",
      dimensions: "12' x 15' minimum",
      popularity: "Luxury",
      category: "spacious",
      features: [
        "Four-wall involvement",
        "Maximum storage capacity",
        "Multiple work zones",
        "Entertainment ready"
      ],
      pros: ["Maximum storage", "Excellent for multiple cooks", "Luxurious feel"],
      cons: ["Requires large space", "Highest cost", "Can feel enclosed"],
      style: "Luxury, Traditional, Modern"
    },
    {
      id: "parallel",
      name: "Parallel Kitchen",
      image: "https://media.designcafe.com/wp-content/uploads/2020/09/11150811/underrated-tones-parallel-kitchen.jpg",
      directionalImages: [
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&h=600&q=80"
      ],
      video3D: "https://assets.mixkit.co/videos/preview/mixkit-modern-kitchen-interior-3d-animation-43383-large.mp4",
      description: "Two parallel countertops with a walkway in between, efficient for narrow spaces",
      benefits: [
        { icon: Users, title: "Narrow Space Optimized", description: "Perfect for long, narrow rooms" },
        { icon: Zap, title: "Efficient Workflow", description: "Short distances between stations" },
        { icon: Star, title: "Ample Storage", description: "Two full walls of cabinets" },
        { icon: Clock, title: "Organized", description: "Clear separation of zones" }
      ],
      idealFor: "Narrow spaces, apartments, efficient layouts",
      dimensions: "8' x 12' minimum",
      popularity: "Space Efficient",
      category: "efficient",
      features: [
        "Parallel countertops",
        "Efficient narrow space use",
        "Clear work zones",
        "Good storage capacity"
      ],
      pros: ["Great for narrow spaces", "Efficient workflow", "Good storage"],
      cons: ["Limited to one cook comfortably", "Can feel like a corridor", "Limited social interaction"],
      style: "Modern, Contemporary, Minimalist"
    }
];