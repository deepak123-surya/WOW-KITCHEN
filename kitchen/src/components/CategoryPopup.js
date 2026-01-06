import { X, ShoppingCart } from "lucide-react";
import { categoryAppliances } from "../data/products";
import { ProductCard } from "./ProductCard";

export const CategoryPopup = ({ 
  selectedCategory, 
  onClose, 
  onAddToCart, 
  cartCount, 
  onViewCart 
}) => {
  if (!selectedCategory) return null;

  const appliances = categoryAppliances[selectedCategory.title] || [];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-6xl h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${selectedCategory.gradient} flex items-center justify-center shadow-lg`}>
              <selectedCategory.icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900">
                {selectedCategory.title}
              </h3>
              <p className="text-gray-500">
                Explore {selectedCategory.count} premium {selectedCategory.title.toLowerCase()}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appliances.map((appliance) => (
              <ProductCard 
                key={appliance.id}
                product={appliance}
                category={selectedCategory.title}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>

          {appliances.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <selectedCategory.icon className="w-12 h-12 text-gray-400" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-2">No Products Available</h4>
              <p className="text-gray-500">We're adding new {selectedCategory.title.toLowerCase()} soon!</p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-200 bg-gray-50 rounded-b-3xl">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <p className="text-gray-600 font-medium">
                Showing {appliances.length} of {selectedCategory.count} products
              </p>
              <p className="text-sm text-gray-500">All products come with manufacturer warranty</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300"
              >
                Continue Shopping
              </button>
              <button 
                onClick={() => {
                  if (cartCount > 0) {
                    onViewCart();
                    onClose();
                  } else {
                    alert("Your cart is empty! Add some products first.");
                  }
                }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <ShoppingCart size={16} className="inline mr-2" />
                View Cart ({cartCount})
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};