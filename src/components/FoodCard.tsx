'use client';

import { ShoppingCart, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { useCartStore } from '@/lib/store';

interface FoodCardProps {
  id: number;
  foodName: string;
  price: number;
  isAvailable: boolean;
  onAddToCart?: (item: any) => void;
}

export default function FoodCard({
  id,
  foodName,
  price,
  isAvailable,
  onAddToCart,
}: FoodCardProps) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    const item = {
      id,
      foodName,
      price,
      quantity,
    };
    addItem(item);
    onAddToCart?.(item);
    setQuantity(1);
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden border border-muted">
      <div className="aspect-video bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-2xl">
        🍕
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg text-foreground mb-2">{foodName}</h3>
        <p className="text-primary font-bold text-xl mb-4">${price.toFixed(2)}</p>

        {isAvailable ? (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-2 rounded bg-muted hover:bg-primary hover:text-white transition"
            >
              <Minus size={16} />
            </button>
            <span className="flex-1 text-center font-semibold">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="p-2 rounded bg-muted hover:bg-primary hover:text-white transition"
            >
              <Plus size={16} />
            </button>
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-primary text-white py-2 rounded font-semibold hover:bg-primary-dark transition flex items-center justify-center gap-2"
            >
              <ShoppingCart size={18} /> Add
            </button>
          </div>
        ) : (
          <div className="bg-gray-300 text-gray-600 py-2 rounded text-center font-semibold">
            Out of Stock
          </div>
        )}
      </div>
    </div>
  );
}
