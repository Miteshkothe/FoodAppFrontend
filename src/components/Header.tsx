'use client';

import { useAuthStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShoppingCart, LogOut, LogIn, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const { user, logout, isAdmin } = useAuthStore();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className="bg-primary text-white shadow-lg">
      <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          🍽️ FoodApp
        </Link>

        <div className="hidden md:flex gap-6 items-center">
          {user ? (
            <>
              <span className="text-sm">Welcome, {user.firstName}!</span>
              {isAdmin && (
                <Link
                  href="/admin"
                  className="hover:bg-primary-dark px-4 py-2 rounded transition"
                >
                  Admin Dashboard
                </Link>
              )}
              <Link
                href="/orders"
                className="hover:bg-primary-dark px-4 py-2 rounded transition"
              >
                My Orders
              </Link>
              <Link
                href="/cart"
                className="hover:bg-primary-dark px-4 py-2 rounded transition flex items-center gap-2"
              >
                <ShoppingCart size={20} /> Cart
              </Link>
              <button
                onClick={handleLogout}
                className="bg-secondary hover:bg-secondary-dark px-4 py-2 rounded transition flex items-center gap-2"
              >
                <LogOut size={20} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hover:bg-primary-dark px-4 py-2 rounded transition flex items-center gap-2"
              >
                <LogIn size={20} /> Login
              </Link>
              <Link
                href="/signup"
                className="bg-secondary hover:bg-secondary-dark px-4 py-2 rounded transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Menu size={24} />
        </button>
      </nav>

      {isMenuOpen && (
        <div className="md:hidden bg-primary-dark p-4 flex flex-col gap-3">
          {user ? (
            <>
              <span className="text-sm">Welcome, {user.firstName}!</span>
              {isAdmin && (
                <Link
                  href="/admin"
                  className="hover:bg-primary px-4 py-2 rounded transition"
                >
                  Admin Dashboard
                </Link>
              )}
              <Link
                href="/orders"
                className="hover:bg-primary px-4 py-2 rounded transition"
              >
                My Orders
              </Link>
              <Link
                href="/cart"
                className="hover:bg-primary px-4 py-2 rounded transition flex items-center gap-2"
              >
                <ShoppingCart size={20} /> Cart
              </Link>
              <button
                onClick={handleLogout}
                className="bg-secondary hover:bg-secondary-dark px-4 py-2 rounded transition flex items-center gap-2"
              >
                <LogOut size={20} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hover:bg-primary px-4 py-2 rounded transition flex items-center gap-2"
              >
                <LogIn size={20} /> Login
              </Link>
              <Link
                href="/signup"
                className="bg-secondary hover:bg-secondary-dark px-4 py-2 rounded transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
