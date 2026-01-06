// import { useState } from "react";
// import { Header } from "./components/Headers";
// import { Hero } from "./components/Hero";
// // import { Cart } from "./components/Cart";
// import { Footer } from "./components/Footer";
// import {KitchenLayout}  from "../src/pages/KitchenLayout";
// import { CategorySection } from "./components/CategorySection";
// import { ReviewsSection } from "./components/ReviewsSection";
// import { CategoryPopup } from "./components/CategoryPopup";


// export default function App() {
//   const [cartItems, setCartItems] = useState([]);
//   const [isCartOpen, setIsCartOpen] = useState(false);
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [isCategoryPopupOpen, setIsCategoryPopupOpen] = useState(false);

//   const handleAddToCart = (product) => {
//     setCartItems(prev => {
//       const existing = prev.find(item => item.id === product.id);
//       if (existing) {
//         return prev.map(item =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       }
//       return [...prev, { ...product, quantity: 1 }];
//     });
//     alert(`${product.name} added to cart!`);
//   };

//   const handleUpdateQuantity = (id, quantity) => {
//     if (quantity === 0) {
//       setCartItems(prev => prev.filter(item => item.id !== id));
//     } else {
//       setCartItems(prev =>
//         prev.map(item =>
//           item.id === id ? { ...item, quantity } : item
//         )
//       );
//     }
//   };

//   const handleRemoveItem = (id) => {
//     setCartItems(prev => prev.filter(item => item.id !== id));
//   };

//   const openCategoryPopup = (category) => {
//     setSelectedCategory(category);
//     setIsCategoryPopupOpen(true);
//   };

//   const closeCategoryPopup = () => {
//     setIsCategoryPopupOpen(false);
//     setSelectedCategory(null);
//   };

//   const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

//   return (
//     <div className="min-h-screen flex flex-col">
//       <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      
//       <main className="flex-1">
//         <Hero />
//         <KitchenLayout />
//         <CategorySection onCategoryClick={openCategoryPopup} />
//         <ReviewsSection />
//       </main>

//       <Footer />

     

//       {isCategoryPopupOpen && (
//         <CategoryPopup
//           selectedCategory={selectedCategory}
//           onClose={closeCategoryPopup}
//           onAddToCart={handleAddToCart}
//           cartCount={cartCount}
//           onViewCart={() => setIsCartOpen(true)}
//         />
//       )}
//     </div>
//   );
// }

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import KitchenLayout from './pages/KitchenLayout';
import KitchenLayoutDetailPage from './pages/KitchenLayoutDetailPage';
import Home from './pages/Home';
import { Header } from './components/Headers';

function App() {
  return (
    <Router>
      <div className="App">
        
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/kitchen-layouts" element={<KitchenLayout />} /> */}
          <Route path="/kitchen-layouts/:layoutId" element={<KitchenLayoutDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;