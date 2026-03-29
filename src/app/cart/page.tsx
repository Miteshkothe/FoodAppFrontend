'use client';

import Header from '@/components/Header';
import { useCartStore, useAuthStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { Trash2, Plus, Minus } from 'lucide-react';
import { orderAPI } from '@/lib/api';
import { useState } from 'react';

export default function CartPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { items, removeItem, updateQuantity, clearCart, getTotal } = useCartStore();
  const [loading, setLoading] = useState(false);

  if (!user) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Please log in to view your cart</h1>
            <button
              onClick={() => router.push('/login')}
              className="bg-primary text-white px-8 py-3 rounded font-bold hover:bg-primary-dark transition"
            >
              Go to Login
            </button>
          </div>
        </div>
      </>
    );
  }

  const handleCheckout = async () => {
    if (items.length === 0) return;

    setLoading(true);
    try {
      const orderData = {
        items: items.map((item) => ({
          food: { id: item.id },
          quantity: item.quantity,
          price: item.price,
        })),
        totalPrice: getTotal(),
        orderStatus: 'PENDING',
        paymentStatus: 'PENDING',
      };

      await orderAPI.createOrder(orderData);
      clearCart();
      router.push('/orders?success=true');
    } catch (error) {
      console.error('Error creating order:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">Shopping Cart</h1>

          {items.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-xl text-foreground mb-4">Your cart is empty</p>
              <button
                onClick={() => router.push('/')}
                className="bg-primary text-white px-8 py-3 rounded font-bold hover:bg-primary-dark transition"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-lg shadow p-6 flex items-center justify-between"
                  >
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground">{item.foodName}</h3>
                      <p className="text-primary font-semibold">${item.price.toFixed(2)}</p>
                    </div>

                    <div className="flex items-center gap-3 mx-4">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, Math.max(1, item.quantity - 1))
                        }
                        className="p-2 rounded bg-muted hover:bg-primary hover:text-white transition"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center font-bold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 rounded bg-muted hover:bg-primary hover:text-white transition"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <p className="font-bold text-lg min-w-[100px] text-right">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 rounded bg-danger text-white hover:bg-danger-dark transition ml-4"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow p-6 sticky top-4">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Order Summary</h2>

                  <div className="space-y-3 mb-6 pb-6 border-b border-muted">
                    <div className="flex justify-between">
                      <span className="text-foreground">Subtotal:</span>
                      <span className="font-semibold">${getTotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-foreground">Shipping:</span>
                      <span className="font-semibold">$5.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-foreground">Tax:</span>
                      <span className="font-semibold">
                        ${((getTotal() + 5) * 0.1).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between mb-6">
                    <span className="text-xl font-bold text-foreground">Total:</span>
                    <span className="text-xl font-bold text-primary">
                      ${(getTotal() + 5 + (getTotal() + 5) * 0.1).toFixed(2)}
                    </span>
                  </div>

                  <button
                    onClick={handleCheckout}
                    disabled={loading}
                    className="w-full bg-primary text-white py-3 rounded font-bold hover:bg-primary-dark transition disabled:opacity-50"
                  >
                    {loading ? 'Processing...' : 'Checkout'}
                  </button>

                  <button
                    onClick={() => router.push('/')}
                    className="w-full bg-white border-2 border-primary text-primary py-3 rounded font-bold hover:bg-primary hover:text-white transition mt-3"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
