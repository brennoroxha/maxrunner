import { useState } from "react";
import { Star, ThumbsUp, ThumbsDown, ChevronDown } from "lucide-react";

interface Review {
  id: string;
  author: string;
  date: string;
  rating: number;
  text: string;
  helpful: number;
  images?: string[];
}

interface CustomerReviewsProps {
  reviews: Review[];
  averageRating: number;
  totalReviews: number;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={14}
          className={star <= rating ? "text-yellow-500 fill-yellow-500" : "text-muted"}
        />
      ))}
    </div>
  );
}

export function CustomerReviews({ reviews, averageRating, totalReviews }: CustomerReviewsProps) {
  const [visibleReviews, setVisibleReviews] = useState(3);

  const ratingDistribution = [
    { stars: 5, count: 156, percentage: 78 },
    { stars: 4, count: 32, percentage: 16 },
    { stars: 3, count: 8, percentage: 4 },
    { stars: 2, count: 2, percentage: 1 },
    { stars: 1, count: 2, percentage: 1 },
  ];

  return (
    <div id="avaliacoes">
      <h2 className="text-lg font-medium text-foreground mb-6">
        Opiniões do produto
      </h2>

      {/* Rating Summary - Estilo ML */}
      <div className="flex flex-col sm:flex-row gap-6 mb-8">
        <div className="text-center sm:text-left">
          <div className="text-5xl font-light text-foreground">{averageRating.toFixed(1)}</div>
          <StarRating rating={Math.round(averageRating)} />
          <p className="text-sm text-muted-foreground mt-1">{totalReviews} avaliações</p>
        </div>

        <div className="flex-1 space-y-1.5">
          {ratingDistribution.map((item) => (
            <div key={item.stars} className="flex items-center gap-2">
              <span className="w-12 text-sm text-muted-foreground text-right">{item.stars} estrelas</span>
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-yellow-500 rounded-full"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
              <span className="w-8 text-xs text-muted-foreground">{item.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews List - Layout limpo */}
      <div className="space-y-0">
        {reviews.slice(0, visibleReviews).map((review, index) => (
          <div 
            key={review.id} 
            className={`py-5 ${index !== 0 ? 'border-t border-border' : ''}`}
          >
            {/* Header */}
            <div className="flex items-center gap-3 mb-3">
              <StarRating rating={review.rating} />
              <span className="text-xs text-muted-foreground">{review.date}</span>
            </div>

            {/* Review text */}
            <p className="text-sm text-foreground leading-relaxed">{review.text}</p>

            {/* Review Images */}
            {review.images && review.images.length > 0 && (
              <div className="flex gap-2 mt-4">
                  {review.images.map((image, imgIndex) => (
                    <img
                      key={imgIndex}
                      src={image}
                      alt={`Foto de ${review.author}`}
                      className="w-16 h-16 object-cover rounded border border-border"
                      loading="lazy"
                      decoding="async"
                      width={64}
                      height={64}
                    />
                  ))}
              </div>
            )}

            {/* Author and helpful */}
            <div className="flex items-center justify-between mt-4">
              <span className="text-xs text-muted-foreground">{review.author}</span>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                  <ThumbsUp size={12} />
                  <span>Útil ({review.helpful})</span>
                </button>
                <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                  <ThumbsDown size={12} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {visibleReviews < reviews.length && (
        <button
          onClick={() => setVisibleReviews((prev) => prev + 3)}
          className="mt-4 text-primary text-sm font-medium hover:underline flex items-center gap-1"
        >
          Ver mais opiniões
          <ChevronDown size={16} />
        </button>
      )}
    </div>
  );
}
