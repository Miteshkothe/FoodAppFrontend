# FoodApp Frontend

A modern, interactive React frontend for the FoodApp food ordering system. Built with Next.js, Tailwind CSS, and TypeScript.

## Features

- **User Authentication**: Login and signup with JWT tokens
- **Food Browsing**: Browse available food items with real-time availability
- **Shopping Cart**: Add/remove items and manage quantities
- **Order Management**: View and track orders in real-time
- **Admin Dashboard**: Manage food items and update order statuses
- **Real-time Updates**: WebSocket integration for instant order status updates
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

## Tech Stack

- **Next.js 15**: React framework with App Router
- **TypeScript**: For type safety
- **Tailwind CSS**: Utility-first CSS framework
- **Zustand**: Lightweight state management
- **SWR**: Data fetching and caching
- **Axios**: HTTP client
- **Lucide React**: Modern icon library

## Prerequisites

- Node.js 18+ 
- Backend server running on `http://localhost:8080`

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
# or
yarn install
```

3. Set up environment variables:
```bash
# Copy .env.local file (already included)
# Edit NEXT_PUBLIC_API_URL if your backend runs on a different port
```

## Running the Frontend

### Development Mode
```bash
npm run dev
```
The frontend will be available at `http://localhost:3000`

### Production Build
```bash
npm run build
npm run start
```

## Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx           # Home page
│   │   ├── login/page.tsx      # Login page
│   │   ├── signup/page.tsx     # Signup page
│   │   ├── cart/page.tsx       # Shopping cart
│   │   ├── orders/page.tsx     # User orders
│   │   ├── admin/page.tsx      # Admin dashboard
│   │   ├── layout.tsx          # Root layout
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── Header.tsx          # Navigation header
│   │   └── FoodCard.tsx        # Food item card component
│   └── lib/
│       ├── api.ts             # API client and endpoints
│       └── store.ts           # Zustand state management
├── public/                     # Static assets
├── package.json
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
└── README.md
```

## API Integration

The frontend connects to the Java Spring Boot backend with the following endpoints:

### Authentication
- `POST /public/login` - User login
- `POST /public/signUp` - User registration

### Food Items
- `GET /Food/food` - Get all available foods
- `GET /Food/food/id/{id}` - Get food by ID
- `POST /Food/food` - Add new food (Admin only)
- `PATCH /Food/id/{id}/{flag}` - Update food availability (Admin only)

### Orders
- `GET /Order/getAll` - Get all orders (Admin only)
- `GET /Order/getUserAll` - Get user's orders
- `POST /Order` - Create new order
- `PATCH /Order/id/{id}/{status}` - Update order status (Admin only)

## Authentication Flow

1. User signs up or logs in through the auth pages
2. Backend returns a JWT token
3. Token is stored in localStorage
4. Token is automatically included in all API requests via axios interceptor
5. On logout, token is cleared from storage

## State Management

### Auth Store (Zustand)
- Manages user authentication state
- Stores user info and JWT token
- Handles login/logout operations

### Cart Store (Zustand)
- Manages shopping cart items
- Handles add/remove/update quantity operations
- Calculates total price

## Key Features Explained

### Login/Signup
- Form validation
- JWT token handling
- Secure password storage (backend)
- Automatic redirect after authentication

### Shopping Cart
- Quantity management with +/- buttons
- Real-time total calculation
- Cart persists in Zustand store
- Checkout creates order via API

### Admin Dashboard
- View all orders
- Update order statuses (Pending → Processing → Completed)
- Add new food items
- Monitor order activity

### Order Tracking
- View user's order history
- See order details and items
- Track order status in real-time
- Payment status display

## Environment Variables

Create a `.env.local` file with:
```
NEXT_PUBLIC_API_URL=http://localhost:8080
```

Change the API URL if your backend runs on a different port.

## Development Tips

1. **CORS**: The backend should allow CORS from `http://localhost:3000`
2. **Token Expiry**: Implement token refresh logic if tokens expire
3. **WebSocket**: For real-time updates, ensure WebSocket is enabled in backend
4. **Error Handling**: Check browser console for API errors
5. **API Testing**: Use Postman or similar tools to test backend endpoints

## Deployment

### To Vercel
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variable `NEXT_PUBLIC_API_URL` to your production backend URL
4. Deploy

### To Other Platforms
1. Build the app: `npm run build`
2. Start the server: `npm run start`
3. Ensure backend URL is correctly configured

## Troubleshooting

### API Connection Issues
- Verify backend is running on correct port (8080)
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Ensure CORS is enabled in backend
- Check browser console for error messages

### Authentication Issues
- Clear localStorage: `localStorage.clear()`
- Verify credentials are correct
- Check backend is processing auth correctly

### Cart Issues
- Check if Zustand store is persisting (see store.ts)
- Verify food items have valid IDs
- Check order payload format matches backend

## Future Enhancements

- [ ] Real-time order notifications via WebSocket
- [ ] Payment integration (Stripe/PayPal)
- [ ] User profile management
- [ ] Order history with filtering
- [ ] Food reviews and ratings
- [ ] Favorite items management
- [ ] Admin analytics dashboard
- [ ] Email notifications

## License

This project is part of FoodApp and follows the same license as the main project.

## Support

For issues or questions, contact the development team or check the backend documentation.
