'use client';

import { useEffect, useState } from 'react';
import useSWR from 'swr';
import { foodAPI } from '@/lib/api';
import Header from '@/components/Header';
import FoodCard from '@/components/FoodCard';
import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';

const fetcher = () => foodAPI.getAll().then((res) => res.data);

export default function HomePage() {
  const { data: foods, isLoading, error } = useSWR('/foods', fetcher);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const handleAddToCart = (item: any) => {
    setToastMessage(`${item.foodName} added to cart!`);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary to-secondary text-white py-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4">Order Your Favorite Meals</h1>
            <p className="text-xl mb-8">
              Fresh, delicious food delivered to your doorstep
            </p>
            <div className="flex justify-center gap-4">
              <Link
                href="/login"
                className="bg-white text-primary px-8 py-3 rounded font-bold hover:bg-gray-100 transition"
              >
                Start Ordering
              </Link>
            </div>
          </div>
        </section>

        {/* Foods Section */}
        <section className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
            Featured Foods
          </h2>

          {toastMessage && (
            <div className="fixed bottom-6 right-6 bg-success text-white px-6 py-3 rounded shadow-lg">
              {toastMessage}
            </div>
          )}

          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-xl text-foreground">Loading foods...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-xl text-danger">
                Failed to load foods. Make sure the backend is running on http://localhost:8080
              </p>
            </div>
          ) : foods && foods.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {foods.map((food: any) => (
                <FoodCard
                  key={food.id}
                  id={food.id}
                  foodName={food.foodName}
                  price={Math.random() * 20 + 5}
                  isAvailable={food.isAvailable}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-foreground">No foods available</p>
            </div>
          )}
        </section>

        {/* Features Section */}
        <section className="bg-white border-t border-muted py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              Why Choose FoodApp?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-5xl mb-4">🚚</div>
                <h3 className="text-2xl font-bold mb-2">Fast Delivery</h3>
                <p className="text-foreground">Get your food delivered quickly</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4">👨‍🍳</div>
                <h3 className="text-2xl font-bold mb-2">Fresh Food</h3>
                <p className="text-foreground">Freshly prepared with quality ingredients</p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4">💰</div>
                <h3 className="text-2xl font-bold mb-2">Best Prices</h3>
                <p className="text-foreground">Affordable prices without compromising quality</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
