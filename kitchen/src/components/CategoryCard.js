import { ArrowRight } from "lucide-react";

export const CategoryCard = ({ category, onCategoryClick }) => {
  return (
    <div 
      className="group relative bg-gray-200 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-transparent cursor-pointer"
      onClick={() => onCategoryClick(category)}
    >
      <div className={`absolute inset-0 ${category.bgColor} opacity-0`}></div>
      
      <div className="relative p-4 z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={`w-14 h-16 rounded-2xl bg-gradient-to-r ${category.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
            <category.icon className="w-7 h-20 text-white" />
          </div>
          
          <div className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-lg">
            <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
          </div>
        </div>

        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors">
            {category.title}
          </h3>
          <p className="text-gray-600">
            {category.count} premium products
          </p>
        </div>

        <div className="relative h-40 overflow-hidden rounded-xl">
          <img
            src={category.image}
            alt={category.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/40 to-transparent"></div>
        </div>
      </div>

      <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}>
        <div className="absolute inset-[2px] rounded-3xl bg-white"></div>
      </div>
    </div>
  );
};