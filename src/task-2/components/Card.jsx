import React from "react";
import { Star } from "lucide-react";
import "./Card.css";

export default function Card({
  image,
  badge,
  category = "Collection",
  title = "Untitled",
  description = "",
  price,
  priceSub,
  rating,
  btnLabel = "Learn more",
  btnPrimary = "Get started",
  onBtnClick = () => { },
  onPrimaryClick = () => { },
  index = 0,
}) {

  const renderStars = (n) => {
    const full = Math.floor(n);
    const half = n - full >= 0.5;

    return (
      <span className="flex items-center gap-1 text-yellow-400 text-xs">
        {Array.from({ length: 5 }, (_, i) => {
          if (i < full)
            return <Star key={i} size={14} fill="currentColor" />;

          if (i === full && half)
            return <Star key={i} size={14} fill="currentColor" opacity={0.5} />;

          return <Star key={i} size={14} opacity={0.2} />;
        })}
        <span className="text-gray-400 text-[11px] ml-1">{n}</span>
      </span>
    );
  };

  return (
    <article
      className="card group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
      style={{ "--index": index }}
    >
  
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          draggable={false}
        />

   
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

   
        {badge && (
          <span className="absolute top-3 left-3 text-xs px-2 py-1 rounded-md bg-indigo-600 text-white shadow">
            {badge}
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col gap-3">
     
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>{category}</span>
          {typeof rating === "number" && renderStars(rating)}
        </div>

      
        <h2 className="text-lg font-semibold tracking-tight line-clamp-1">
          {title}
        </h2>

      
        {description && (
          <p className="text-sm text-gray-400 line-clamp-2">
            {description}
          </p>
        )}

        <div className="border-t border-white/10 my-2" />

    
        <div className="flex items-center justify-between">
          {price && (
            <div className="flex flex-col">
              <span className="text-base font-semibold">{price}</span>
              {priceSub && (
                <span className="text-xs text-gray-400">{priceSub}</span>
              )}
            </div>
          )}

         
          <div className="flex gap-2">
            {btnLabel && (
              <button
                onClick={onBtnClick}
                className="text-xs px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 transition"
              >
                {btnLabel}
              </button>
            )}

            <button
              onClick={onPrimaryClick}
              className="text-xs px-3 py-1.5 rounded-md bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 transition shadow"
            >
              {btnPrimary}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
