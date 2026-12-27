import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product, Shade } from '../types';
import { Star, Plus, Check, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, shade: Shade) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onQuickView,
}) => {
  const [selectedShade, setSelectedShade] = useState<Shade>(product.shades[0]);
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart(product, selectedShade);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1800);
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView(product);
  };

  const getExtraCount = () => {
    switch (product.id) {
      case 'skin-veil-luminous-tint':
        return '+17';
      case 'lip-cashmere-satin-lipstick':
        return '+4';
      default:
        return '';
    }
  };

  const productPath = `/product/${product.id}`;

  return (
    <article className="group bg-[#FFFFFF] rounded-xl border border-[#EADCE3] hover:border-[#C98DA0] overflow-hidden shadow-[0_4px_20px_rgba(58,43,53,0.04)] hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Top Image Container linking to real Product Detail Page */}
        <div className="relative aspect-[1/1] w-full overflow-hidden bg-gradient-to-br from-[#FAF2F5] via-[#FDF9FA] to-[#F3F8F5] border-b border-[#EFE3EA]">
          <Link
            to={productPath}
            aria-label={`Inspect ${product.title}`}
            className="block w-full h-full"
          >
            <img
              src={product.image}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
          </Link>

          {product.badge && (
            <div className="absolute top-3 left-3 pointer-events-none">
              <span className="px-2 py-0.5 text-[9px] font-sans font-semibold tracking-[0.14em] uppercase rounded bg-[#FFFFFF]/92 text-[#7D4457] border border-[#EBD7E0] backdrop-blur-xs">
                {product.badge}
              </span>
            </div>
          )}

          {/* Explicit Quick View Button */}
          <button
            type="button"
            onClick={handleQuickViewClick}
            className="absolute bottom-3 right-3 bg-[#FFFFFF]/95 hover:bg-[#3A2B35] text-[#261E24] hover:text-[#FDF7FA] text-[10px] font-sans font-semibold tracking-[0.12em] uppercase px-3 py-1.5 rounded-lg border border-[#E7D8E0] shadow-sm flex items-center space-x-1.5 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-all"
          >
            <Eye size={12} />
            <span>Quick View</span>
          </button>
        </div>

        {/* Content Section */}
        <div className="p-5 sm:p-6 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-sans font-semibold tracking-[0.16em] uppercase text-[#73626D]">
              {product.category}
            </span>
            <div className="flex items-center space-x-1 text-[#261E24]">
              <Star size={12} className="fill-[#C57D93] text-[#C57D93]" />
              <span className="text-[11px] font-sans font-medium text-[#2B211E] tabular-nums">
                {product.rating}
              </span>
              <span className="text-[10px] font-sans text-[#6E625D] tabular-nums">
                ({product.reviewsCount})
              </span>
            </div>
          </div>

          <h3 className="font-serif text-lg sm:text-xl text-[#2B211E] font-normal leading-snug">
            <Link
              to={productPath}
              className="hover:text-[#85513f] transition-colors focus-visible:outline-none focus-visible:underline"
            >
              {product.title}
            </Link>
          </h3>

          <p className="font-sans text-xs leading-relaxed text-[#4E4542] line-clamp-2">
            {product.description}
          </p>

          {/* Shade Swatches */}
          <div className="pt-2 flex items-center space-x-2">
            {product.shades.slice(0, 4).map((shade) => {
              const isSelected = selectedShade.id === shade.id;
              return (
                <button
                  key={shade.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedShade(shade);
                  }}
                  title={`${shade.code} - ${shade.name}`}
                  aria-label={`Select shade ${shade.name} for ${product.title}`}
                  className={`w-4 h-4 rounded-full transition-all flex items-center justify-center ${
                    isSelected
                      ? 'ring-1.5 ring-[#2B211E] ring-offset-1 scale-110'
                      : 'hover:scale-110 border border-black/15'
                  }`}
                  style={{ backgroundColor: shade.hex }}
                />
              );
            })}

            {getExtraCount() && (
              <span className="text-[10px] font-mono text-[#6E625D] tabular-nums">
                {getExtraCount()}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar: Price & Add Button */}
      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#F0E5EC] flex items-center justify-between">
        <span className="font-sans font-medium text-base text-[#261E24] tabular-nums">
          ${product.price}
        </span>

        <button
          type="button"
          onClick={handleAdd}
          className={`text-xs font-sans font-semibold tracking-wider uppercase px-4 py-2 rounded-lg transition-all duration-200 flex items-center space-x-1.5 ${
            isAdded
              ? 'bg-[#3F6451] text-white'
              : 'bg-[#FAF0F4] hover:bg-[#3A2B35] text-[#261E24] hover:text-white border border-[#EBD7E0] hover:border-[#3A2B35]'
          }`}
        >
          {isAdded ? (
            <>
              <Check size={13} />
              <span>Added</span>
            </>
          ) : (
            <>
              <Plus size={13} />
              <span>Add</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
};
