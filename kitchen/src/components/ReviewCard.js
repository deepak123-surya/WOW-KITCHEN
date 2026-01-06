import { Quote } from "lucide-react";
import { StarRating } from "./StarRating";

export const ReviewCard = ({ review }) => {
  return (
    <div className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-transparent">
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-orange-500 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10">
        <div className="absolute inset-[2px] rounded-3xl bg-white"></div>
      </div>

      <div className="relative p-4 z-10">
        <div className="flex items-center gap-4 mb-4">
          <img
            src={review.avatar}
            alt={review.name}
            className="w-12 h-10 rounded-full object-cover border-2 border-gray-200 group-hover:border-orange-200 transition-colors"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-gray-900">{review.name}</h4>
              {review.verified && (
                <div className="flex items-center gap-1 text-green-600 text-xs">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Verified
                </div>
              )}
            </div>
            <p className="text-sm text-gray-500">{review.location}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={review.rating} />
          <span className="text-sm text-gray-500">{review.date}</span>
        </div>

        <div className="mb-4">
          <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            {review.product}
          </span>
        </div>

        <p className="text-gray-700 leading-relaxed mb-4 line-clamp-4">
          {review.comment}
        </p>

        <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
          <Quote className="w-8 h-8 text-orange-500" />
        </div>
      </div>
    </div>
  );
};