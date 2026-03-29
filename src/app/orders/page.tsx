'use client';

import Header from '@/components/Header';
import { useAuthStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import useSWR from 'swr';
import { orderAPI } from '@/lib/api';
import { CheckCircle, Clock, Truck, AlertCircle } from 'lucide-react';

const fetcher = () => orderAPI.getUserOrders().then((res) => res.data);

export default function OrdersPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { data: orders, isLoading, error } = useSWR('/orders', fetcher);

  if (!user) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Please log in to view your orders</h1>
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return <CheckCircle className="text-success" size={20} />;
      case 'PENDING':
        return <Clock className="text-warning" size={20} />;
      case 'PROCESSING':
        return <Truck className="text-primary" size={20} />;
      default:
        return <AlertCircle className="text-danger" size={20} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return 'bg-success text-white';
      case 'PENDING':
        return 'bg-warning text-white';
      case 'PROCESSING':
        return 'bg-primary text-white';
      default:
        return 'bg-danger text-white';
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-foreground">My Orders</h1>
            <button
              onClick={() => router.push('/')}
              className="bg-primary text-white px-6 py-2 rounded font-semibold hover:bg-primary-dark transition"
            >
              Continue Shopping
            </button>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-xl text-foreground">Loading orders...</p>
            </div>
          ) : error ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-xl text-danger">Failed to load orders</p>
            </div>
          ) : orders && orders.length > 0 ? (
            <div className="space-y-6">
              {orders.map((order: any) => (
                <div key={order.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="bg-gray-100 px-6 py-4 border-b border-muted flex justify-between items-center">
                    <div>
                      <p className="text-sm text-foreground">Order ID: #{order.id}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(order.createdAt || Date.now()).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(order.orderStatus)}
                      <span className={`px-4 py-2 rounded font-semibold ${getStatusColor(order.orderStatus)}`}>
                        {order.orderStatus}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    {order.orderItems && order.orderItems.length > 0 ? (
                      <div className="space-y-3 mb-6">
                        {order.orderItems.map((item: any, index: number) => (
                          <div
                            key={index}
                            className="flex justify-between items-center pb-3 border-b border-muted last:border-b-0"
                          >
                            <div>
                              <p className="font-semibold text-foreground">
                                {item.food?.foodName || 'Unknown Item'}
                              </p>
                              <p className="text-sm text-gray-600">
                                Qty: {item.quantity}
                              </p>
                            </div>
                            <p className="font-bold text-primary">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-600 mb-6">No items in this order</p>
                    )}

                    <div className="border-t border-muted pt-4 flex justify-between items-center">
                      <div>
                        <p className="text-sm text-gray-600">Total Amount</p>
                        <p className="text-2xl font-bold text-primary">
                          ${order.totalPrice?.toFixed(2) || '0.00'}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Payment Status</p>
                        <p className="font-semibold text-foreground">
                          {order.paymentStatus}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-xl text-foreground mb-4">You have no orders yet</p>
              <button
                onClick={() => router.push('/')}
                className="bg-primary text-white px-8 py-3 rounded font-bold hover:bg-primary-dark transition"
              >
                Start Ordering
              </button>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
