import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FoodApp - Order Your Favorite Meals',
  description: 'A modern food ordering application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
