'use client';

import Header from '@/components/Header';
import { useAuthStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import useSWR from 'swr';
import { orderAPI, foodAPI } from '@/lib/api';
import { useState } from 'react';
import { CheckCircle, Clock, Truck, Plus } from 'lucide-react';

const fetcher = () => orderAPI.getAll().then((res) => res.data);

export default function AdminPage() {
  const router = useRouter();
  const { user, isAdmin } = useAuthStore();
  const { data: orders, mutate } = useSWR('/admin/orders', fetcher);
  const [showAddFood, setShowAddFood] = useState(false);
  const [newFood, setNewFood] = useState({ foodName: '', isAvailable: true });

  if (!user || !isAdmin) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Access Denied</h1>
            <p className="text-lg text-foreground mb-4">
              You don&apos;t have permission to access this page
            </p>
            <button
              onClick={() => router.push('/')}
              className="bg-primary text-white px-8 py-3 rounded font-bold hover:bg-primary-dark transition"
            >
              Go Home
            </button>
          </div>
        </div>
      </>
    );
  }

  const handleAddFood = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await foodAPI.addFood(newFood);
      setNewFood({ foodName: '', isAvailable: true });
      setShowAddFood(false);
      // Optionally refresh foods list
    } catch (error) {
      console.error('Error adding food:', error);
    }
  };

  const handleStatusUpdate = async (orderId: number, newStatus: string) => {
    try {
      await orderAPI.updateOrderStatus(orderId, newStatus);
      mutate();
    } catch (error) {
      console.error('Error updating order:', error);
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
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">Admin Dashboard</h1>

          {/* Add Food Section */}
          <div className="mb-8">
            <button
              onClick={() => setShowAddFood(!showAddFood)}
              className="bg-primary text-white px-6 py-3 rounded font-bold hover:bg-primary-dark transition flex items-center gap-2"
            >
              <Plus size={20} /> Add New Food Item
            </button>

            {showAddFood && (
              <form
                onSubmit={handleAddFood}
                className="mt-4 bg-white rounded-lg shadow p-6 max-w-md"
              >
                <div className="mb-4">
                  <label className="block text-foreground font-semibold mb-2">
                    Food Name
                  </label>
                  <input
                    type="text"
                    value={newFood.foodName}
                    onChange={(e) =>
                      setNewFood({ ...newFood, foodName: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-muted rounded focus:outline-none focus:border-primary"
                    placeholder="Enter food name"
                    required
                  />
                </div>

                <div className="mb-6 flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="available"
                    checked={newFood.isAvailable}
                    onChange={(e) =>
                      setNewFood({ ...newFood, isAvailable: e.target.checked })
                    }
                  />
                  <label htmlFor="available" className="text-foreground font-semibold">
                    Available
                  </label>
                </div>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-success text-white py-2 rounded font-bold hover:bg-green-700 transition"
                  >
                    Add Food
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddFood(false)}
                    className="flex-1 bg-gray-300 text-foreground py-2 rounded font-bold hover:bg-gray-400 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Orders List */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 bg-gray-100 border-b border-muted">
              <h2 className="text-2xl font-bold text-foreground">All Orders</h2>
            </div>

            {!orders || orders.length === 0 ? (
              <div className="p-8 text-center text-foreground">
                <p className="text-lg">No orders yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted border-b border-muted">
                    <tr>
                      <th className="px-6 py-3 text-left text-foreground font-semibold">
                        Order ID
                      </th>
                      <th className="px-6 py-3 text-left text-foreground font-semibold">
                        Customer
                      </th>
                      <th className="px-6 py-3 text-left text-foreground font-semibold">
                        Items
                      </th>
                      <th className="px-6 py-3 text-left text-foreground font-semibold">
                        Total
                      </th>
                      <th className="px-6 py-3 text-left text-foreground font-semibold">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-foreground font-semibold">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order: any) => (
                      <tr key={order.id} className="border-b border-muted hover:bg-gray-50">
                        <td className="px-6 py-4 text-foreground font-semibold">
                          #{order.id}
                        </td>
                        <td className="px-6 py-4 text-foreground">
                          {order.user?.firstName} {order.user?.lastName}
                        </td>
                        <td className="px-6 py-4 text-foreground">
                          {order.orderItems?.length || 0} items
                        </td>
                        <td className="px-6 py-4 text-primary font-bold">
                          ${order.totalPrice?.toFixed(2) || '0.00'}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded font-semibold text-sm ${getStatusColor(
                              order.orderStatus
                            )}`}
                          >
                            {order.orderStatus}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <select
                            value={order.orderStatus}
                            onChange={(e) =>
                              handleStatusUpdate(order.id, e.target.value)
                            }
                            className="px-3 py-1 border border-muted rounded text-foreground focus:outline-none focus:border-primary"
                          >
                            <option value="PENDING">Pending</option>
                            <option value="PROCESSING">Processing</option>
                            <option value="COMPLETED">Completed</option>
                            <option value="CANCELLED">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
