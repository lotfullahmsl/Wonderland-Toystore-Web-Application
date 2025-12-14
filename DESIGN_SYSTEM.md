# Wonderland Design System
## Complete UI/UX Guidelines for Consistent Design

---

## Table of Contents
1. [Design Philosophy](#design-philosophy)
2. [Color Palette](#color-palette)
3. [Typography](#typography)
4. [Spacing & Layout](#spacing--layout)
5. [Components](#components)
6. [Animations & Transitions](#animations--transitions)
7. [Responsive Design](#responsive-design)
8. [Page-Specific Guidelines](#page-specific-guidelines)

---

## Design Philosophy

### Core Principles
- **Playful & Kid-Friendly**: Design should appeal to children while being functional for parents
- **Bold & Colorful**: Use vibrant colors and fun shapes to create an engaging experience
- **Professional Yet Fun**: Balance playfulness with trust and credibility
- **Consistent**: Maintain uniform design patterns across all pages

### Target Audience
- Primary: Parents shopping for their children (ages 25-45)
- Secondary: Children viewing with parents
- Tertiary: Gift buyers (relatives, friends)

---

## Color Palette

### Primary Colors
```css
/* Main Brand Red - Use for primary CTAs, headers, important elements */
--primary-red: #E53E3E;
--primary-red-dark: #C53030;
--primary-red-light: #FF6B47;

/* Gradient (Hero sections, buttons, highlights) */
background: linear-gradient(135deg, #E53E3E 0%, #FF6B47 100%);
```

### Secondary Colors
```css
/* Accent Yellow - Use for highlights, badges, hover states */
--accent-yellow: #FFD93D;
--accent-yellow-dark: #FFC107;

/* Success Green */
--success-green: #48BB78;
--success-green-light: #68D391;

/* Blue (Categories, Info) */
--info-blue: #3182CE;
--info-blue-light: #63B3ED;

/* Orange (Warnings, Special offers) */
--warning-orange: #DD6B20;
--warning-orange-light: #F6AD55;

/* Purple (Premium features) */
--premium-purple: #805AD5;
--premium-purple-light: #B794F6;
```

### Neutral Colors
```css
/* Text Colors */
--text-primary: #2D3748;
--text-secondary: #4A5568;
--text-muted: #718096;
--text-light: #A0AEC0;

/* Background Colors */
--bg-primary: #FFFFFF;
--bg-secondary: #FFF9F0;  /* Warm cream */
--bg-tertiary: #F7FAFC;   /* Cool gray */
--bg-accent: #FFE8CC;     /* Light peach */
```

### Category-Specific Gradients
```css
/* Use these for category cards */
.red-gradient { background: linear-gradient(135deg, #E53E3E 0%, #FF6B47 100%); }
.blue-gradient { background: linear-gradient(135deg, #3182CE 0%, #63B3ED 100%); }
.orange-gradient { background: linear-gradient(135deg, #DD6B20 0%, #F6AD55 100%); }
.purple-gradient { background: linear-gradient(135deg, #805AD5 0%, #B794F6 100%); }
.green-gradient { background: linear-gradient(135deg, #38A169 0%, #68D391 100%); }
.yellow-gradient { background: linear-gradient(135deg, #D69E2E 0%, #F6E05E 100%); }
```

---

## Typography

### Font Families
```css
/* Primary Font - Use for all text */
font-family: 'Fredoka', 'Comic Neue', sans-serif;

/* Import in your CSS or HTML */
@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Comic+Neue:wght@400;700&display=swap');
```

### Font Sizes & Weights
```css
/* Headings */
--h1-size: 72px;      /* Hero titles */
--h1-weight: 700;

--h2-size: 42px;      /* Section titles */
--h2-weight: 700;

--h3-size: 28px;      /* Card titles */
--h3-weight: 700;

--h4-size: 20px;      /* Subsection titles */
--h4-weight: 600;

/* Body Text */
--body-large: 20px;   /* Hero subtitles, important text */
--body-regular: 16px; /* Standard text */
--body-small: 14px;   /* Secondary text, labels */
--body-tiny: 12px;    /* Badges, tags */

/* Font Weights */
--weight-regular: 400;
--weight-medium: 500;
--weight-semibold: 600;
--weight-bold: 700;
```

### Text Styling Examples
```css
/* Hero Title */
.hero-title {
    font-size: 72px;
    font-weight: 700;
    line-height: 1.1;
    color: white;
    text-shadow: 4px 4px 0px rgba(0, 0, 0, 0.1);
    font-family: 'Fredoka', sans-serif;
}

/* Section Title */
.section-title {
    font-size: 42px;
    font-weight: 700;
    color: #2D3748;
    margin-bottom: 16px;
    line-height: 1.2;
    font-family: 'Fredoka', sans-serif;
}

/* Section Subtitle */
.section-subtitle {
    color: #E53E3E;
    font-size: 18px;
    margin-bottom: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
}

/* Body Text */
.body-text {
    font-size: 16px;
    line-height: 1.7;
    color: #4A5568;
    font-weight: 500;
}
```

---

## Spacing & Layout

### Spacing Scale (Use multiples of 8px)
```css
--space-xs: 8px;
--space-sm: 16px;
--space-md: 24px;
--space-lg: 32px;
--space-xl: 48px;
--space-2xl: 64px;
--space-3xl: 80px;
--space-4xl: 120px;
```

### Container Widths
```css
/* Max widths for content containers */
--container-sm: 640px;   /* Forms, narrow content */
--container-md: 900px;   /* Standard content */
--container-lg: 1200px;  /* Main content area */
--container-xl: 1280px;  /* Hero sections */
```

### Section Padding
```css
/* Standard section spacing */
section {
    padding: 80px 0;  /* Desktop */
}

@media (max-width: 768px) {
    section {
        padding: 60px 0;  /* Mobile */
    }
}
```

### Grid Layouts
```css
/* Product Grid (4 columns) */
.products-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
}

/* Category Grid (3 columns) */
.categories-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
}

/* Testimonials Grid (3 columns) */
.testimonials-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;
}
```

---

## Components

### Buttons

#### Primary Button (Main CTAs)
```css
.btn-primary {
    background: linear-gradient(135deg, #E53E3E 0%, #FF6B47 100%);
    color: white;
    border: none;
    padding: 16px 32px;
    border-radius: 50px;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 8px 0px #C53030, 0 12px 24px rgba(0, 0, 0, 0.2);
    display: inline-flex;
    align-items: center;
    gap: 8px;
}

.btn-primary:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 0px #C53030, 0 16px 32px rgba(0, 0, 0, 0.3);
}

.btn-primary:active {
    transform: translateY(-2px);
}
```

#### Secondary Button
```css
.btn-secondary {
    background: white;
    color: #E53E3E;
    border: 3px solid #E53E3E;
    padding: 14px 30px;
    border-radius: 50px;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-secondary:hover {
    background: #E53E3E;
    color: white;
    transform: translateY(-2px);
}
```

#### Icon Button
```css
.btn-icon {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: white;
    border: 2px solid #FFE5E5;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-icon:hover {
    background: #E53E3E;
    border-color: #E53E3E;
    color: white;
    transform: scale(1.1);
}
```

### Cards

#### Product Card
```css
.product-card {
    background: white;
    border-radius: 25px;
    overflow: hidden;
    box-shadow: 0 8px 0px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
    position: relative;
    border: 4px solid #FFF9F0;
}

.product-card:hover {
    transform: translateY(-8px) rotate(-1deg);
    box-shadow: 0 16px 0px rgba(0, 0, 0, 0.12);
}
```

#### Category Card
```css
.category-card {
    border-radius: 25px;
    padding: 28px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
    min-height: 140px;
    box-shadow: 0 8px 0px rgba(0, 0, 0, 0.1);
}

.category-card:hover {
    transform: translateY(-8px) rotate(-2deg);
    box-shadow: 0 16px 0px rgba(0, 0, 0, 0.15);
}
```

#### Testimonial Card
```css
.testimonial-card {
    background: linear-gradient(135deg, #FFF9F0 0%, #FFE8CC 100%);
    border-radius: 25px;
    padding: 32px;
    box-shadow: 0 8px 0px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
    border: 4px solid #FFD93D;
}

.testimonial-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 16px 0px rgba(0, 0, 0, 0.12);
}
```

### Badges
```css
.badge {
    padding: 6px 16px;
    border-radius: 50px;
    font-size: 13px;
    font-weight: 700;
    display: inline-block;
}

.badge-new {
    background: #FFD93D;
    color: #2D3748;
}

.badge-sale {
    background: #E53E3E;
    color: white;
}

.badge-hot {
    background: #DD6B20;
    color: white;
}
```

### Form Inputs
```css
.input-field {
    width: 100%;
    padding: 15px 20px;
    font-size: 16px;
    border: 2px solid #FFE5E5;
    border-radius: 15px;
    outline: none;
    transition: border 0.3s ease;
    font-family: 'Fredoka', sans-serif;
    font-weight: 500;
}

.input-field:focus {
    border-color: #E53E3E;
    box-shadow: 0 0 0 3px rgba(229, 62, 62, 0.1);
}

.input-field::placeholder {
    color: #A0AEC0;
}
```

### Icons
```css
/* Use Lucide React icons throughout */
/* Standard icon sizes */
--icon-sm: 16px;
--icon-md: 20px;
--icon-lg: 24px;
--icon-xl: 32px;
--icon-2xl: 40px;

/* Icon colors */
.icon-primary { color: #E53E3E; }
.icon-success { color: #48BB78; }
.icon-warning { color: #DD6B20; }
.icon-info { color: #3182CE; }
```

---

## Animations & Transitions

### Standard Transitions
```css
/* Use these for all interactive elements */
transition: all 0.3s ease;
```

### Hover Effects

#### Lift Effect (Cards, Buttons)
```css
.lift-hover:hover {
    transform: translateY(-8px);
    box-shadow: 0 16px 32px rgba(0, 0, 0, 0.15);
}
```

#### Rotate Effect (Playful elements)
```css
.rotate-hover:hover {
    transform: translateY(-8px) rotate(-2deg);
}
```

#### Scale Effect (Icons, Small elements)
```css
.scale-hover:hover {
    transform: scale(1.1);
}
```

### Keyframe Animations

#### Wiggle (For emojis, playful icons)
```css
@keyframes wiggle {
    0%, 100% { transform: rotate(0deg); }
    25% { transform: rotate(-10deg); }
    75% { transform: rotate(10deg); }
}

.wiggle {
    animation: wiggle 2s infinite;
}
```

#### Bounce (For attention-grabbing elements)
```css
@keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
}

.bounce {
    animation: bounce 1s infinite;
}
```

#### Pulse (For badges, notifications)
```css
@keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
}

.pulse {
    animation: pulse 2s infinite;
}
```

#### Scroll Animation (For floating icons)
```css
@keyframes scroll-icons {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
}

.scroll-animation {
    animation: scroll-icons 30s linear infinite;
}
```

---

## Responsive Design

### Breakpoints
```css
/* Mobile First Approach */
--breakpoint-sm: 480px;   /* Small phones */
--breakpoint-md: 768px;   /* Tablets */
--breakpoint-lg: 1024px;  /* Small laptops */
--breakpoint-xl: 1280px;  /* Desktops */
```

### Responsive Grid Adjustments
```css
/* Desktop (4 columns) */
.products-grid {
    grid-template-columns: repeat(4, 1fr);
}

/* Tablet (2 columns) */
@media (max-width: 768px) {
    .products-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

/* Mobile (1 column) */
@media (max-width: 480px) {
    .products-grid {
        grid-template-columns: 1fr;
    }
}
```

### Responsive Typography
```css
/* Desktop */
.hero-title { font-size: 72px; }
.section-title { font-size: 42px; }

/* Tablet */
@media (max-width: 768px) {
    .hero-title { font-size: 48px; }
    .section-title { font-size: 32px; }
}

/* Mobile */
@media (max-width: 480px) {
    .hero-title { font-size: 36px; }
    .section-title { font-size: 28px; }
}
```

### Responsive Spacing
```css
/* Desktop */
section { padding: 80px 0; }
.container { padding: 0 40px; }

/* Tablet */
@media (max-width: 768px) {
    section { padding: 60px 0; }
    .container { padding: 0 24px; }
}

/* Mobile */
@media (max-width: 480px) {
    section { padding: 40px 0; }
    .container { padding: 0 16px; }
}
```

---

## Page-Specific Guidelines

### Landing Page
- **Hero Section**: Full-width gradient background with floating icons
- **Stats**: Display trust indicators (customers, products, rating)
- **Categories**: 3-column grid with gradient cards
- **Products**: 4-column grid with hover effects
- **Testimonials**: 3-column grid with customer reviews
- **Newsletter**: Full-width gradient CTA section

### Product Pages
- **Product Grid**: Use 4-column layout with filters sidebar
- **Product Cards**: Include image, title, price, rating, "Add to Cart" button
- **Filters**: Sticky sidebar with category, price range, age group filters
- **Sort Options**: Dropdown for price, popularity, newest

### Cart & Checkout
- **Cart Items**: List view with quantity selectors
- **Summary Card**: Sticky sidebar with total, discount, shipping
- **Checkout Form**: Multi-step with progress indicator
- **Payment**: Secure badge and trust indicators

### Dashboard Pages
- **Admin Dashboard**: Card-based layout with stats and charts
- **Data Tables**: Striped rows with hover effects
- **Action Buttons**: Icon buttons for edit, delete, view
- **Charts**: Use Chart.js with brand colors

### Authentication Pages
- **Login/Register**: Centered card with gradient background
- **Form Fields**: Rounded inputs with focus states
- **Social Login**: Icon buttons for Google, Facebook
- **Forgot Password**: Simple centered form

### Profile Pages
- **Tabs**: Horizontal tabs for different sections
- **Avatar**: Circular with upload option
- **Forms**: Two-column layout for desktop, single column for mobile
- **Save Button**: Sticky at bottom on mobile

---

## Best Practices

### DO's ✓
- Use rounded corners (15px-30px) for all cards and buttons
- Apply 3D button effects with box-shadow depth
- Include hover states on all interactive elements
- Use gradients for primary sections and CTAs
- Add playful animations (wiggle, bounce) sparingly
- Maintain consistent spacing using 8px grid
- Use Fredoka font throughout
- Include loading states and skeleton screens
- Add micro-interactions for better UX
- Use emojis and icons to add personality

### DON'Ts ✗
- Don't use sharp corners (except for specific design needs)
- Don't mix multiple font families
- Don't use colors outside the defined palette
- Don't overuse animations (keep it subtle)
- Don't forget mobile responsiveness
- Don't use small touch targets (<44px on mobile)
- Don't use low contrast text
- Don't skip hover/focus states
- Don't use generic stock photos
- Don't make buttons look like links or vice versa

---

## Code Templates

### Page Structure Template
```jsx
import { IconName } from 'lucide-react';
import './PageName.css';

const PageName = () => {
  return (
    <div className="page-name" style={{ fontFamily: 'Fredoka, sans-serif', minHeight: '100vh', background: '#FFF9F0' }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #E53E3E 0%, #FF6B47 100%)',
        padding: '80px 20px',
        textAlign: 'center',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '20px' }}>
          Page Title
        </h1>
        <p style={{ fontSize: '20px' }}>
          Subtitle text
        </p>
      </section>

      {/* Content Section */}
      <section style={{ padding: '80px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        {/* Your content here */}
      </section>
    </div>
  );
};

export default PageName;
```

### Card Component Template
```jsx
<div style={{
  background: 'white',
  borderRadius: '25px',
  padding: '32px',
  boxShadow: '0 8px 0px rgba(0, 0, 0, 0.08)',
  transition: 'all 0.3s ease',
  border: '4px solid #FFF9F0'
}}
onMouseEnter={(e) => {
  e.currentTarget.style.transform = 'translateY(-8px)';
  e.currentTarget.style.boxShadow = '0 16px 0px rgba(0, 0, 0, 0.12)';
}}
onMouseLeave={(e) => {
  e.currentTarget.style.transform = 'translateY(0)';
  e.currentTarget.style.boxShadow = '0 8px 0px rgba(0, 0, 0, 0.08)';
}}>
  {/* Card content */}
</div>
```

### Button Component Template
```jsx
<button style={{
  background: 'linear-gradient(135deg, #E53E3E, #FF6B47)',
  color: 'white',
  border: 'none',
  padding: '16px 32px',
  borderRadius: '50px',
  fontSize: '16px',
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  boxShadow: '0 6px 0px #C53030'
}}
onMouseEnter={(e) => {
  e.target.style.transform = 'translateY(-2px)';
  e.target.style.boxShadow = '0 8px 0px #C53030';
}}
onMouseLeave={(e) => {
  e.target.style.transform = 'translateY(0)';
  e.target.style.boxShadow = '0 6px 0px #C53030';
}}>
  Button Text
</button>
```

---

## Quick Reference Checklist

When creating a new page, ensure:
- [ ] Fredoka font is used
- [ ] Primary red (#E53E3E) is used for main CTAs
- [ ] All buttons have rounded corners (50px border-radius)
- [ ] Cards have 25px border-radius
- [ ] Hover effects are applied to interactive elements
- [ ] Spacing follows 8px grid system
- [ ] Section padding is 80px (desktop) / 60px (mobile)
- [ ] Responsive breakpoints are implemented
- [ ] Icons are from Lucide React
- [ ] Colors match the defined palette
- [ ] Animations are subtle and purposeful
- [ ] Mobile touch targets are at least 44x44px
- [ ] Loading states are included
- [ ] Error states are handled gracefully

---

## Resources

### Design Tools
- **Figma**: For mockups and prototypes
- **Color Picker**: Use browser DevTools for exact color matching
- **Google Fonts**: Fredoka font family

### Icon Library
- **Lucide React**: https://lucide.dev/
- Common icons: Star, Heart, ShoppingCart, User, Search, Menu, X, ChevronRight, Check

### Inspiration
- Look at the Landing page as the gold standard
- Reference Header and Footer for navigation patterns
- Check About, Contact, Profile pages for form styling

---

**Last Updated**: December 13, 2025  
**Version**: 1.0  
**Maintained By**: Wonderland Development Team
