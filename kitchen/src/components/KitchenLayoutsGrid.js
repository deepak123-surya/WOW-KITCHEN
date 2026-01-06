// import { useState } from "react";
// import { Check } from "lucide-react";
// import { KitchenLayoutDetail } from "./KitchenLayoutDetail";

// export function KitchenLayoutsGrid({ onLayoutSelect }) {
//   const [selectedLayout, setSelectedLayout] = useState("l-shaped");

//   const kitchenLayouts = [
//     {
//       id: "l-shaped",
//       name: "L-Shaped Kitchen",
//       image: "https://images.jdmagicbox.com/quickquotes/images_main/modern-modular-l-shape-kitchen-design-with-a-glossy-finish-2217153503-ovqxb4cz.jpg",
//       dimensions: "8' x 10' minimum",
//       popularity: "Most Popular"
//     },
//     {
//       id: "u-shaped",
//       name: "U-Shaped Kitchen",
//       image: "https://ii1.pepperfry.com/assets/w23-pf-PlushModularUshapedKitcheninOystercolour1.jpg",
//       dimensions: "10' x 12' minimum",
//       popularity: "Premium"
//     },
//     {
//       id: "galley",
//       name: "Galley Kitchen",
//       image: "https://media.designcafe.com/wp-content/uploads/2020/07/14133130/galley-kitchen-design-with-lacquered-glass.jpg",
//       dimensions: "7' x 10' minimum",
//       popularity: "Budget Friendly"
//     },
//     {
//       id: "island",
//       name: "Island Kitchen",
//       image: "https://media.designcafe.com/wp-content/uploads/2021/11/22194950/l-shaped-kitchen-layout-ideas-with-island.jpg",
//       dimensions: "12' x 15' minimum",
//       popularity: "Luxury"
//     },
//     {
//       id: "one-wall",
//       name: "One-Wall Kitchen",
//       image: "https://cloudfrontgharpediabucket.gharpedia.com/uploads/2018/04/Single-Wall-Kitchen-Layout-02-0503070003.jpg",
//       dimensions: "6' x 8' minimum",
//       popularity: "Budget"
//     },
//     {
//       id: "peninsula",
//       name: "Peninsula Kitchen",
//       image: "https://www.khov.com/blog/wp-content/uploads/2021/09/75475_Four-Seasons-at-Sun-City-West_Saguaro_Kitchen-with-Peninsula-1600x1024.jpg",
//       dimensions: "10' x 12' minimum",
//       popularity: "Popular"
//     },
//     {
//       id: "g-shaped",
//       name: "G-Shaped Kitchen",
//       image: "https://www.regalokitchens.com/images/kitchen/g-shaped-kitchen/g-shaped-kitchen2.jpg",
//       dimensions: "12' x 15' minimum",
//       popularity: "Luxury"
//     },
//     {
//       id: "parallel",
//       name: "Parallel Kitchen",
//       image: "https://media.designcafe.com/wp-content/uploads/2020/09/11150811/underrated-tones-parallel-kitchen.jpg",
//       dimensions: "8' x 12' minimum",
//       popularity: "Space Efficient"
//     }
//   ];

//   const handleLayoutClick = (layoutId) => {
//     setSelectedLayout(layoutId);
//     // Find the complete layout data and pass it to parent
//     const layoutData = kitchenLayouts.find(layout => layout.id === layoutId);
//     if (onLayoutSelect && typeof onLayoutSelect === 'function') {
//     onLayoutSelect(layoutData);
//   } else {
//     // Fallback: just log the selection
//     console.log('Layout selected:', layoutData);
//     // Or show an alert
//     alert(`You selected: ${layoutData.name}`);
//   }
// };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-16">
//       <div className="container mx-auto px-6">
//         {/* Header Section */}
//         <div className="text-center mb-16">
//           <h2 className="text-5xl font-bold text-gray-900 mb-6">
//             Choose Your Perfect Kitchen Layout Design
//           </h2>
//           <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
//             Explore our complete collection of kitchen layouts designed to maximize space, 
//             efficiency, and match your lifestyle. Each layout offers unique benefits 
//             for different home configurations.
//           </p>
//         </div>

//         {/* Layout Selection Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {kitchenLayouts.map((layout) => (
//             <button
//               key={layout.id}
//               onClick={() => handleLayoutClick(layout.id)}
//               className={`group relative rounded-2xl overflow-hidden border-3 transition-all duration-500 hover:scale-105 ${
//                 selectedLayout === layout.id
//                   ? 'border-blue-500 ring-4 ring-blue-200 scale-105 shadow-2xl'
//                   : 'border-gray-300 hover:border-blue-400 shadow-lg'
//               }`}
//             >
//               <div className="aspect-[4/3] relative">
//                 <img
//                   src={layout.image}
//                   alt={layout.name}
//                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                   loading="eager"
//                   onError={(e) => {
//                     e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%239ca3af'%3EHD Image Loading...%3C/text%3E%3C/svg%3E";
//                   }}
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                
//                 {/* Content Overlay */}
//                 <div className="absolute bottom-4 left-4 right-4">
//                   <div className="flex items-center justify-between mb-2">
//                     <h3 className="text-white font-bold text-lg text-left">
//                       {layout.name}
//                     </h3>
//                     {layout.popularity && (
//                       <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
//                         layout.popularity.includes('Luxury') || layout.popularity.includes('Premium') 
//                           ? 'bg-purple-500 text-white'
//                           : layout.popularity.includes('Popular')
//                           ? 'bg-yellow-500 text-white'
//                           : layout.popularity.includes('Budget')
//                           ? 'bg-green-500 text-white'
//                           : 'bg-blue-500 text-white'
//                       }`}>
//                         {layout.popularity}
//                       </span>
//                     )}
//                   </div>
//                   <p className="text-gray-200 text-sm text-left leading-tight">
//                     {layout.dimensions}
//                   </p>
//                 </div>
                
//                 {/* Selection Indicator */}
//                 {selectedLayout === layout.id && (
//                   <div className="absolute top-4 right-4 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
//                     <Check size={18} className="text-white" />
//                   </div>
//                 )}
//               </div>
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Check } from "lucide-react";
// import { kitchenLayouts } from '../data/kitchenLayouts';

// export function KitchenLayoutsGrid({ onLayoutSelect }) {
//   const [selectedLayout, setSelectedLayout] = useState("l-shaped");
//   const navigate = useNavigate(); // Add this hook

//   const handleLayoutClick = (layoutId) => {
//     console.log('Layout clicked:', layoutId);
//     setSelectedLayout(layoutId);
    
//     // Find the complete layout data
//     const layoutData = kitchenLayouts.find(layout => layout.id === layoutId);
//     console.log('Found layout data:', layoutData);
    
//     // Option 1: If using parent component state management
//     if (onLayoutSelect && typeof onLayoutSelect === 'function') {
//       console.log('Calling onLayoutSelect with:', layoutData);
//       onLayoutSelect(layoutData);
//     } 
//     // Option 2: Direct navigation to detail page with params
//     else {
//       console.log('Navigating to detail page directly');
//       // Navigate to detail page with layout ID as parameter
//       navigate(`/kitchen-layouts/${layoutId}`, { state: { layout: layoutData } });
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-16">
//       <div className="container mx-auto px-6">
//         {/* Header Section */}
//         <div className="text-center mb-16">
//           <h2 className="text-5xl font-bold text-gray-900 mb-6">
//             Choose Your Perfect Kitchen Layout Design
//           </h2>
//           <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
//             Explore our complete collection of kitchen layouts designed to maximize space, 
//             efficiency, and match your lifestyle. Each layout offers unique benefits 
//             for different home configurations.
//           </p>
//         </div>

//         {/* Layout Selection Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {kitchenLayouts.map((layout) => (
//             <button
//               key={layout.id}
//               onClick={() => handleLayoutClick(layout.id)}
//               className={`group relative rounded-2xl overflow-hidden border-3 transition-all duration-500 hover:scale-105 ${
//                 selectedLayout === layout.id
//                   ? 'border-blue-500 ring-4 ring-blue-200 scale-105 shadow-2xl'
//                   : 'border-gray-300 hover:border-blue-400 shadow-lg'
//               }`}
//             >
//               <div className="aspect-[4/3] relative">
//                 <img
//                   src={layout.image}
//                   alt={layout.name}
//                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                   loading="eager"
//                   onError={(e) => {
//                     e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%239ca3af'%3EHD Image Loading...%3C/text%3E%3C/svg%3E";
//                   }}
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                
//                 {/* Content Overlay */}
//                 <div className="absolute bottom-4 left-4 right-4">
//                   <div className="flex items-center justify-between mb-2">
//                     <h3 className="text-white font-bold text-lg text-left">
//                       {layout.name}
//                     </h3>
//                     {layout.popularity && (
//                       <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
//                         layout.popularity.includes('Luxury') || layout.popularity.includes('Premium') 
//                           ? 'bg-purple-500 text-white'
//                           : layout.popularity.includes('Popular')
//                           ? 'bg-yellow-500 text-white'
//                           : layout.popularity.includes('Budget')
//                           ? 'bg-green-500 text-white'
//                           : 'bg-blue-500 text-white'
//                       }`}>
//                         {layout.popularity}
//                       </span>
//                     )}
//                   </div>
//                   <p className="text-gray-200 text-sm text-left leading-tight">
//                     {layout.dimensions}
//                   </p>
//                 </div>
                
//                 {/* Selection Indicator */}
//                 {selectedLayout === layout.id && (
//                   <div className="absolute top-4 right-4 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
//                     <Check size={18} className="text-white" />
//                   </div>
//                 )}
//               </div>
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Check } from "lucide-react";
// import { kitchenLayouts } from '../data/kitchenLayouts';

// export function KitchenLayoutsGrid({ onLayoutSelect }) {
//   const [selectedLayout, setSelectedLayout] = useState("l-shaped");
//   const navigate = useNavigate();

//   const handleLayoutClick = (layoutId) => {
//     console.log('🔄 Layout clicked:', layoutId);
//     setSelectedLayout(layoutId);
    
//     // Find the complete layout data
//     const layoutData = kitchenLayouts.find(layout => layout.id === layoutId);
//     console.log('📋 Found layout data:', layoutData);
    
//     // Use React Router navigation to go to detail page
//     console.log('🚀 Navigating to detail page');
//     navigate(`/kitchen-layouts/${layoutId}`, { 
//       state: { layout: layoutData } 
//     });
    
//     // Optional: If you still want to support parent component callback
//     if (onLayoutSelect && typeof onLayoutSelect === 'function') {
//       console.log('📞 Also calling onLayoutSelect callback');
//       onLayoutSelect(layoutData);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-16">
//       <div className="container mx-auto px-6">
//         {/* Header Section */}
//         <div className="text-center mb-16">
//           <h2 className="text-5xl font-bold text-gray-900 mb-6">
//             Choose Your Perfect Kitchen Layout Design
//           </h2>
//           <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
//             Explore our complete collection of kitchen layouts designed to maximize space, 
//             efficiency, and match your lifestyle. Each layout offers unique benefits 
//             for different home configurations.
//           </p>
//         </div>

//         {/* Layout Selection Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {kitchenLayouts.map((layout) => (
//             <button
//               key={layout.id}
//               onClick={() => handleLayoutClick(layout.id)}
//               className={`group relative rounded-2xl overflow-hidden border-3 transition-all duration-500 hover:scale-105 ${
//                 selectedLayout === layout.id
//                   ? 'border-blue-500 ring-4 ring-blue-200 scale-105 shadow-2xl'
//                   : 'border-gray-300 hover:border-blue-400 shadow-lg'
//               }`}
//             >
//               <div className="aspect-[4/3] relative">
//                 <img
//                   src={layout.image}
//                   alt={layout.name}
//                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                   loading="eager"
//                   onError={(e) => {
//                     e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%239ca3af'%3EHD Image Loading...%3C/text%3E%3C/svg%3E";
//                   }}
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                
//                 {/* Content Overlay */}
//                 <div className="absolute bottom-4 left-4 right-4">
//                   <div className="flex items-center justify-between mb-2">
//                     <h3 className="text-white font-bold text-lg text-left">
//                       {layout.name}
//                     </h3>
//                     {layout.popularity && (
//                       <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
//                         layout.popularity.includes('Luxury') || layout.popularity.includes('Premium') 
//                           ? 'bg-purple-500 text-white'
//                           : layout.popularity.includes('Popular')
//                           ? 'bg-yellow-500 text-white'
//                           : layout.popularity.includes('Budget')
//                           ? 'bg-green-500 text-white'
//                           : 'bg-blue-500 text-white'
//                       }`}>
//                         {layout.popularity}
//                       </span>
//                     )}
//                   </div>
//                   <p className="text-gray-200 text-sm text-left leading-tight">
//                     {layout.dimensions}
//                   </p>
//                 </div>
                
//                 {/* Selection Indicator */}
//                 {selectedLayout === layout.id && (
//                   <div className="absolute top-4 right-4 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
//                     <Check size={18} className="text-white" />
//                   </div>
//                 )}
//               </div>
//             </button>
//           ))}
//         </div>

//         {/* Debug Info */}
//         <div className="mt-8 text-center text-sm text-gray-500">
//           <p>Click any layout to view details. Total layouts: {kitchenLayouts.length}</p>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { kitchenLayouts } from '../data/kitchenLayoutsData';

export function KitchenLayoutsGrid({ onLayoutSelect }) {
  const [selectedLayout, setSelectedLayout] = useState("l-shaped");
  const navigate = useNavigate();

  const handleLayoutClick = (layoutId) => {
    console.log('🔄 Layout clicked:', layoutId);
    setSelectedLayout(layoutId);
    
    // Find the complete layout data
    const layoutData = kitchenLayouts.find(layout => layout.id === layoutId);
    console.log('📋 Found layout data:', layoutData);
    
    // Use React Router navigation to go to detail page
    // Pass only the layout ID, not the entire layout object
    console.log('🚀 Navigating to detail page');
    navigate(`/kitchen-layouts/${layoutId}`);
    
    // Optional: If you still want to support parent component callback
    if (onLayoutSelect && typeof onLayoutSelect === 'function') {
      console.log('📞 Also calling onLayoutSelect callback');
      onLayoutSelect(layoutData);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-16">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Choose Your Perfect Kitchen Layout Design
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore our complete collection of kitchen layouts designed to maximize space, 
            efficiency, and match your lifestyle. Each layout offers unique benefits 
            for different home configurations.
          </p>
        </div>

        {/* Layout Selection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {kitchenLayouts.map((layout) => (
            <button
              key={layout.id}
              onClick={() => handleLayoutClick(layout.id)}
              className={`group relative rounded-1xl overflow-hidden border-3 transition-all duration-500 hover:scale-105 ${
                selectedLayout === layout.id
                  ? 'border-blue-500 ring-4 ring-blue-200 scale-105 shadow-2xl'
                  : 'border-gray-300 hover:border-blue-400 shadow-lg'
              }`}
            >
              <div className="aspect-[4/3] relative">
                <img
                  src={layout.image}
                  alt={layout.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="eager"
                  onError={(e) => {
                    e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%239ca3af'%3EHD Image Loading...%3C/text%3E%3C/svg%3E";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                
                {/* Content Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-bold text-lg text-left">
                      {layout.name}
                    </h3>
                    {layout.popularity && (
                      <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                        layout.popularity.includes('Luxury') || layout.popularity.includes('Premium') 
                          ? 'bg-purple-500 text-white'
                          : layout.popularity.includes('Popular')
                          ? 'bg-yellow-500 text-white'
                          : layout.popularity.includes('Budget')
                          ? 'bg-green-500 text-white'
                          : 'bg-blue-500 text-white'
                      }`}>
                        {layout.popularity}
                      </span>
                    )}
                  </div>
                  <p className="text-gray-200 text-sm text-left leading-tight">
                    {layout.dimensions}
                  </p>
                </div>
                
                {/* Selection Indicator */}
                {selectedLayout === layout.id && (
                  <div className="absolute top-4 right-4 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                    <Check size={18} className="text-white" />
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Debug Info */}
        <div className="mt-8 text-center text-sm text-gray-500">
          {/* <p>Click any layout to view details. Total layouts: {kitchenLayouts.length}</p> */}
        </div>
      </div>
    </div>
  );
}