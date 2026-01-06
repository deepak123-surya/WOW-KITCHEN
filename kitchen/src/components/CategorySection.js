import { CategoryCard } from "./CategoryCard";
import { categories } from "../data/categories";

export const CategorySection = ({ onCategoryClick }) => {
  return (
    <section className="relative py-8 bg-gradient-to-br white">
      <div className="container mx-auto px-2">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-4xl font-bold text-gray-900 mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Shop By Category</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our carefully curated categories featuring the kitchen appliances
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <CategoryCard 
              key={index}
              category={category}
              onCategoryClick={onCategoryClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
};