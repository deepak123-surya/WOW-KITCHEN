import { Heart, Zap, ShoppingCart, Star } from "lucide-react";

export const ProductCard = ({ product, category, onAddToCart }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 group">
      <div className="relative overflow-hidden rounded-t-2xl">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <button className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
            <Heart size={16} className="text-gray-600" />
          </button>
        </div>
        <div className="absolute bottom-3 left-3">
          <div className="bg-black/70 text-white px-2 py-1 rounded-lg text-sm font-medium">
            {category}
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <h5 className="font-semibold text-gray-900 mb-2 line-clamp-2">
          {product.name}
        </h5>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1">
            <Star size={16} className="text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-700">{product.rating}</span>
          </div>
          <span className="text-lg font-bold text-blue-600">{product.price}</span>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <div className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center">
            <Zap size={10} className="text-green-600" />
          </div>
          <span className="text-sm text-green-600 font-medium">{product.warranty} Warranty</span>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {product.features.slice(0, 2).map((feature, index) => (
            <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
              {feature}
            </span>
          ))}
        </div>

        <button 
          onClick={() => onAddToCart(product)}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-colors flex items-center justify-center gap-2"
        >
          <ShoppingCart size={16} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};