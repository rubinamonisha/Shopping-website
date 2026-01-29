# CartNotch - Next.js E-Commerce Platform

A fully functional e-commerce website built with Next.js, featuring product catalog, shopping cart, and checkout.

## Features

✅ **Product Catalog** - Browse all products with filtering by category  
✅ **Product Details** - View detailed product information and stock status  
✅ **Shopping Cart** - Add/remove items and manage quantities  
✅ **Checkout** - Simple checkout form with order summary  
✅ **Responsive Design** - Mobile-friendly layout  
✅ **State Management** - React Context API for cart state  

## Project Structure

```
├── pages/
│   ├── _app.js              # App wrapper with CartProvider
│   ├── index.js             # Homepage with featured products
│   ├── products.js          # Product catalog page
│   ├── products/[id].js     # Product detail page
│   ├── cart.js              # Shopping cart & checkout
│   └── api/hello.js         # Sample API route
├── components/
│   ├── Header.js            # Navigation header
│   └── ProductCard.js       # Product card component
├── context/
│   └── CartContext.js       # Cart state management
├── data/
│   └── products.js          # Mock product data
└── styles/
    └── globals.css          # Global styles
```

## Getting Started

### Prerequisites
- Node.js (v14+) and npm

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Key Components

### CartContext (`context/CartContext.js`)
Manages global cart state using React Context API:
- `addToCart()` - Add item to cart
- `removeFromCart()` - Remove item from cart
- `updateQuantity()` - Update item quantity
- `clearCart()` - Empty the cart
- `total` - Calculate cart subtotal

### ProductCard (`components/ProductCard.js`)
Reusable card component displaying product info and actions.

### Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with featured products |
| Products | `/products` | Full product catalog |
| Product Detail | `/products/[id]` | Individual product page |
| Cart | `/cart` | Shopping cart & checkout |

## Mock Data

6 sample products in `data/products.js`:
- Wireless Headphones ($79.99)
- USB-C Cable ($12.99)
- Phone Case ($24.99)
- Screen Protector ($9.99)
- Portable Charger ($39.99)
- Bluetooth Speaker ($54.99)

## Styling

Modern, responsive CSS with:
- CSS Variables for theming
- Mobile-first responsive design
- Smooth transitions and hover effects
- Clean, professional color scheme

## Next Steps

To extend this project:
1. **Add Backend** - Connect to a real database (MongoDB, Firebase, etc.)
2. **Payment Integration** - Stripe or PayPal integration
3. **User Authentication** - NextAuth.js or Auth0
4. **Product Images** - Upload to cloud storage (AWS S3, Cloudinary)
5. **Order Management** - Database to store orders
6. **Search & Filter** - Advanced product search

## Learn More

- [Next.js Docs](https://nextjs.org/docs)
- [React Context API](https://react.dev/reference/react/useContext)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)

## License

MIT
