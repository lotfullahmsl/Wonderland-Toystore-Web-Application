# Wonderland Toystore - Frontend

React-based frontend for the Wonderland Toystore e-commerce platform.

## Tech Stack

- **React 18.2** - UI Framework
- **React Router v6** - Routing
- **Axios** - API Client
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Chart.js** - Data Visualization
- **React Hook Form** - Form Validation
- **Vite** - Build Tool

## Project Structure

```
frontend/
├── src/
│   ├── components/       # Reusable components (Header, Footer)
│   ├── pages/           # Page components
│   ├── context/         # React Context (Auth)
│   ├── services/        # API services
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
└── package.json         # Dependencies

```

## Pages

- **Landing** - Homepage with hero, categories, products
- **Login/Register** - Authentication pages
- **Products** - Product catalog with filters
- **Product Detail** - Individual product page
- **Cart** - Shopping cart
- **Checkout** - Order checkout
- **Dashboard** - Customer dashboard
- **Admin Dashboard** - Admin overview
- **Inventory** - Product management
- **Orders** - Order management
- **Reports** - Analytics and reports
- **Promotions** - Promo code management
- **Loyalty** - Loyalty program
- **AI Insights** - AI-powered analytics
- **Suppliers** - Supplier integration

## Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

The app will run on `http://localhost:3000`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## API Configuration

The frontend connects to the backend API at `http://localhost:5000/api`

Configure in `vite.config.js` if needed.

## Features

- ✅ Playful, kid-friendly design
- ✅ Responsive layout (mobile, tablet, desktop)
- ✅ JWT authentication
- ✅ Shopping cart functionality
- ✅ Product catalog with filters
- ✅ Admin inventory management
- ✅ Order processing
- ✅ Promo codes & loyalty program
- ✅ AI insights & analytics
- ✅ Supplier integration

## Development Notes

- Uses Fredoka font for playful typography
- Red color scheme (#E53E3E) throughout
- Rounded, bubbly UI elements
- Animated floating icons
- 3D button effects with shadows

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

**Wonderland Toystore** - Where Tiny Joys Begin! 🎈
