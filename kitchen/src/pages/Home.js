import { Header } from '../components/Headers';
import { Footer } from '../components/Footer';
import { KitchenLayoutsGrid } from '../components/KitchenLayoutsGrid';
import { Hero } from '../components/Hero';
import { CategorySection } from '../components/CategorySection';
import { ReviewsSection } from '../components/ReviewsSection';
import { CategoryPopup } from '../components/CategoryPopup';
import { useState } from 'react';

export default function KitchenLayoutsPage() {

     const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isCategoryPopupOpen, setIsCategoryPopupOpen] = useState(false);


  const openCategoryPopup = (category) => {
    setSelectedCategory(category);
    setIsCategoryPopupOpen(true);
  };

  const closeCategoryPopup = () => {
    setIsCategoryPopupOpen(false);
    setSelectedCategory(null);
  };

  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    alert(`${product.name} added to cart!`);
  };



  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);



  return (
    <div>
        <Header/>
        <Hero/>
        <KitchenLayoutsGrid/>
        <CategorySection onCategoryClick={openCategoryPopup}/>
        <ReviewsSection/>
        <Footer/>

        {isCategoryPopupOpen && (
        <CategoryPopup
          selectedCategory={selectedCategory}
          onClose={closeCategoryPopup}
          onAddToCart={handleAddToCart}
          cartCount={cartCount}
          onViewCart={() => setIsCartOpen(true)}
        />
      )}
    </div>
  );
}