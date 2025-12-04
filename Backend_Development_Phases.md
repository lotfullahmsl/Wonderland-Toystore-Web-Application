# 🎯 Wonderland Toystore - Backend Development Roadmap

**Technology Stack:** Python Flask + MySQL Workbench  
**Duration:** 4 Weeks (30 Days - Extended for Complete Coverage)  
**Team:** Backend Development Team  
**Document Version:** 2.0 (Complete SRS Coverage)  
**Date:** December 04, 2025

---

## 🎯 Complete SRS Coverage Summary

This backend development roadmap provides **100% coverage** of all functional requirements specified in the Software Requirements Specification (SRS) document. Below is a comprehensive mapping:

### ✅ All SRS Modules Covered:

| SRS Module | Backend Implementation | Week | Status |
|------------|----------------------|------|--------|
| **User Management (FR3.x)** | Authentication, Profile, Password Reset, Admin Management | Week 1 & 3 | ✅ Complete |
| **Inventory Management (FR1.x)** | CRUD, Image Upload, CSV Import/Export, Search | Week 2 | ✅ Complete |
| **Order Processing (FR2.x)** | Cart, Checkout, History, PDF Receipts, Guest Cart | Week 2 & 3 | ✅ Complete |
| **Reporting & Analytics (FR4.x)** | Sales Reports, Low Stock, Trends, CSV Export | Week 3 | ✅ Complete |
| **Promotional Codes (FR-2.5 to FR-2.8)** | Creation, Validation, Tracking, Application | Week 3 | ✅ Complete |
| **Loyalty Program (SRS 4.1)** | Points Earning, Redemption, Tiers, Dashboard | Week 3 | ✅ Complete |
| **Supplier Integration (SRS 4.1)** | Supplier CRUD, Purchase Orders, Auto-Reorder | Week 3 | ✅ Complete |
| **AI Insights (SRS 4.1)** | Predictions, Heatmap, Suggestions, PDF Export | Week 3 | ✅ Complete |

### 📊 Complete Feature Checklist:

#### Authentication & User Management ✅
- [x] User Registration (FR3.1)
- [x] User Login with JWT (FR3.2)
- [x] Role-Based Access Control (FR3.3)
- [x] Profile Update (FR3.4)
- [x] Password Change (FR3.4)
- [x] Forgot Password (FR3.5)
- [x] Password Reset
- [x] Admin User Management (FR3.6)
- [x] Session Auto-Logout (FR3.7)

#### Inventory Management ✅
- [x] Add Toy with Validation (FR1.1)
- [x] Input Validation (FR1.2)
- [x] Update Toy with Low Stock Alerts (FR1.3)
- [x] Delete Toy with Constraints (FR1.4)
- [x] Image Upload (FR1.5)
- [x] Search Inventory (FR1.6)
- [x] Export Inventory as CSV (FR1.7)
- [x] CSV Import for Bulk Upload (SRS 2.4)

#### Order Processing ✅
- [x] Search/Filter Toys with Pagination (FR2.1)
- [x] Display Toy Details with Dynamic Attributes (FR2.2)
- [x] Cart Management (Add/Remove/Update) (FR2.3)
- [x] Checkout with Email Confirmation (FR2.4)
- [x] Guest User Cart with Login Migration (FR2.5)
- [x] Out-of-Stock Error Handling (FR2.6)
- [x] Order History (FR2.7)
- [x] PDF Receipt Generation (FR2.8)

#### Reporting & Analytics ✅
- [x] Sales Reports by Date Range (FR4.1)
- [x] Low Stock Alerts on Dashboard (FR4.2)
- [x] Pie Charts for Sales by Category (FR4.3)
- [x] Export Reports as PDF/CSV (FR4.4)
- [x] Top-Selling Toys with Bar Graphs (FR4.5)

#### Promotional Features ✅
- [x] Admin Create Promo Codes (FR-2.5)
- [x] Validate Codes at Checkout (FR-2.6)
- [x] Track Code Redemptions (FR-2.7)
- [x] Auto-Generate Seasonal Codes (FR-2.8)

#### Loyalty Program ✅ (SRS Section 4.1)
- [x] Points Earning (1 point per $10)
- [x] Tier System (Bronze/Silver/Gold)
- [x] Points Redemption
- [x] Progress Tracking
- [x] Loyalty Dashboard

#### Supplier Integration ✅ (SRS Section 4.1)
- [x] Supplier Management
- [x] Purchase Order Creation
- [x] Auto-Generate POs from Low Stock
- [x] Cost Comparison Calculator
- [x] Audit Log for Reorders

#### AI Insights ✅ (SRS Section 4.1)
- [x] Sales Predictions
- [x] Popularity Heatmap
- [x] AI Suggestions for Admin
- [x] Real-Time Updates via WebSockets
- [x] Export Insights as PDF

### 🗄️ Complete Database Schema (11 Tables):
1. **users** - User accounts and authentication
2. **categories** - Toy categories
3. **toys** - Toy inventory
4. **carts** - Shopping carts
5. **orders** - Customer orders
6. **order_items** - Order line items
7. **reports** - Generated reports
8. **promo_codes** - Promotional codes
9. **loyalty_points** - Loyalty program data
10. **suppliers** - Supplier information
11. **purchase_orders** - Reorder tracking

### 🔌 Complete API Coverage (50+ Endpoints):
- **Authentication:** 8 endpoints
- **Inventory:** 8 endpoints
- **Cart & Orders:** 9 endpoints
- **Reports:** 5 endpoints
- **Promo Codes:** 4 endpoints
- **Loyalty:** 5 endpoints
- **Suppliers:** 6 endpoints
- **Purchase Orders:** 5 endpoints
- **AI Insights:** 6 endpoints
- **Admin:** 2 endpoints
- **WebSocket:** 1 endpoint

**Total: 59 API Endpoints + 1 WebSocket Connection**

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Phase 1: Foundation & Authentication (Week 1)](#phase-1-foundation--authentication-week-1)
3. [Phase 2: Core Modules Development (Week 2)](#phase-2-core-modules-development-week-2)
4. [Phase 3: Advanced Features (Week 3)](#phase-3-advanced-features-week-3)
5. [Phase 4: Integration & Testing (Week 4)](#phase-4-integration--testing-week-4)
6. [Database Creation Timeline](#database-creation-timeline)
7. [API Endpoints Development Schedule](#api-endpoints-development-schedule)
8. [Testing & Quality Assurance Plan](#testing--quality-assurance-plan)
9. [Deliverables Checklist](#deliverables-checklist)

---

## 🎯 Project Overview

### Backend Responsibilities
- Build RESTful APIs for all system modules
- Design and implement MySQL database
- Handle user authentication and authorization
- Manage business logic and data validation
- Implement email notification system
- Generate reports and analytics
- Handle file uploads (toy images)

### Technology Stack
| Component | Technology |
|-----------|-----------|
| **Framework** | Java Spring Boot 3.0+ |
| **Database** | MySQL 8.0+ |
| **ORM** | Spring Data JPA |
| **Authentication** | JWT (Spring Security) |
| **Password Security** | BCrypt |
| **Email Service** | Spring Mail (Gmail SMTP) |
| **File Handling** | MultipartFile, Apache Commons |
| **PDF Generation** | iText or Apache PDFBox |
| **CSV Processing** | OpenCSV |
| **WebSocket** | Spring WebSocket (STOMP) |
| **API Testing** | Postman |

### OOP Principles to Demonstrate
- ✅ **Abstraction:** Abstract Toy class with category-specific subclasses
- ✅ **Encapsulation:** Private fields with controlled access methods
- ✅ **Inheritance:** Category-based toy hierarchy
- ✅ **Polymorphism:** Dynamic attribute handling per toy type
- ✅ **Low Coupling:** Service layer separation
- ✅ **High Cohesion:** Single-responsibility modules

---

## 📅 Phase 1: Foundation & Authentication (Week 1)

**Duration:** Days 1-7  
**Priority:** HIGH  
**Goal:** Set up project infrastructure and implement user authentication system

### 🗓️ Day 1-2: Environment Setup

#### Tasks to Complete:
1. **Install Required Software**
   - Python 3.8+ installation
   - MySQL Workbench setup
   - Install Flask and all required libraries
   - Set up virtual environment
   - Configure VS Code or PyCharm IDE

2. **Create Project Structure**
   - Set up Flask application factory pattern
   - Create folder structure (models, controllers, services, routes)
   - Configure environment variables file
   - Initialize Git repository

3. **Database Connection**
   - Create MySQL database named `wonderland_toystore`
   - Configure database connection settings
   - Test database connectivity
   - Set up SQLAlchemy ORM

#### Database Tables to Create:
| Table Name | Purpose | Priority |
|------------|---------|----------|
| **users** | Store user accounts (customers & admins) | HIGH |

#### Users Table Structure:
- user_id (Primary Key, Auto Increment)
- email (Unique, Required)
- password (Hashed, Required)
- name
- address
- role (customer/admin)
- created_at
- updated_at

---

### 🗓️ Day 3-4: User Authentication Module

#### Tasks to Complete:

1. **User Registration Feature (FR3.1)**
   - Accept email, password, name, and address
   - Validate email format
   - Validate password strength (minimum 8 characters, must contain uppercase, lowercase, and number)
   - Hash password using BCrypt (12+ rounds)
   - Save user to database
   - Return success/error response

2. **User Login Feature (FR3.2)**
   - Accept email and password
   - Verify credentials from database
   - Check hashed password
   - Generate JWT token (24-hour expiration)
   - Include user role in token claims
   - Return token and user details

3. **Get Current User Profile (FR3.2)**
   - Verify JWT token from request header
   - Extract user ID from token
   - Fetch user details from database
   - Return user profile data

#### API Endpoints to Create:
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login and get JWT token | Public |
| GET | `/api/auth/me` | Get current user details | Protected |

#### What to Test:
- ✅ Email validation works correctly
- ✅ Password strength requirements enforced
- ✅ Duplicate email registration prevented
- ✅ Passwords are hashed (not stored as plain text)
- ✅ JWT token generated successfully
- ✅ Token expires after 24 hours

---

### 🗓️ Day 5-6: Role-Based Access Control

#### Tasks to Complete:

1. **Implement Role Verification (FR3.3)**
   - Create decorator for admin-only routes
   - Create decorator for customer routes
   - Check role from JWT token claims
   - Return 403 Forbidden for unauthorized access

2. **Update User Profile (FR3.4)**
   - Allow users to update name and address
   - Verify user owns the profile being updated
   - Validate input data
   - Update database
   - Return updated profile

3. **Change Password Feature (FR3.4)**
   - Verify current password is correct
   - Validate new password strength
   - Hash new password
   - Update database
   - Return success confirmation

#### API Endpoints to Create:
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| PUT | `/api/auth/profile` | Update user profile | Protected (Any User) |
| POST | `/api/auth/change-password` | Change password | Protected (Any User) |

#### Security Considerations:
- ✅ JWT token required for all protected routes
- ✅ Admin role required for admin operations
- ✅ Users can only update their own profile
- ✅ Old password verification before change
- ✅ Rate limiting on authentication endpoints (5 attempts per minute)

---

### 🗓️ Day 7: Setup Email Service & Testing

#### Tasks to Complete:

1. **Configure Email Service**
   - Set up Gmail SMTP configuration
   - Create email templates
   - Test email sending functionality
   - Handle email sending errors gracefully

2. **Testing Authentication Module**
   - Test all registration scenarios
   - Test login with valid/invalid credentials
   - Test JWT token generation and verification
   - Test role-based access control
   - Test password hashing
   - Test email format validation

3. **Documentation**
   - Document API endpoints with request/response examples
   - Create Postman collection for authentication APIs
   - Document environment variables needed

---

### ✅ Week 1 Deliverables:

| Deliverable | Status | Description |
|-------------|--------|-------------|
| **Database Schema** | ✅ | Users table created and tested |
| **User Registration** | ✅ | Complete with validation |
| **User Login** | ✅ | JWT token generation working |
| **Role-Based Access** | ✅ | Admin and customer roles implemented |
| **Email Service** | ✅ | Configured and tested |
| **API Documentation** | ✅ | Postman collection ready |

---

## 📅 Phase 2: Core Modules Development (Week 2)

**Duration:** Days 8-14  
**Priority:** HIGH  
**Goal:** Build inventory management and order processing systems

### 🗓️ Day 8-9: Database Design for Core Modules

#### Database Tables to Create:

| Table Name | Purpose | Priority |
|------------|---------|----------|
| **categories** | Store toy categories (Electronic, Plush, etc.) | HIGH |
| **toys** | Store toy inventory with details | HIGH |
| **carts** | Store user shopping carts | HIGH |
| **orders** | Store customer orders | HIGH |
| **order_items** | Store items in each order (junction table) | HIGH |

#### Categories Table Structure:
- category_id (Primary Key, Auto Increment)
- name (Unique, e.g., "Electronic", "Plush")
- description

#### Toys Table Structure:
- toy_id (Primary Key, Auto Increment)
- category_id (Foreign Key → categories)
- name
- price (Must be > 0)
- stock (Must be ≥ 0)
- attributes (JSON field for category-specific data)
- image_url
- created_at

#### Carts Table Structure:
- cart_id (Primary Key, Auto Increment)
- user_id (Foreign Key → users)
- toy_id (Foreign Key → toys)
- quantity (Must be > 0)
- added_at

#### Orders Table Structure:
- order_id (Primary Key, Auto Increment)
- user_id (Foreign Key → users)
- total_amount
- status (pending/shipped/delivered)
- shipping_address
- created_at

#### Order_Items Table Structure:
- order_item_id (Primary Key, Auto Increment)
- order_id (Foreign Key → orders)
- toy_id (Foreign Key → toys)
- quantity
- price_at_purchase (price at time of order)

#### Database Relationships:
- Users → Carts (One-to-Many)
- Users → Orders (One-to-Many)
- Categories → Toys (One-to-Many)
- Toys → Carts (One-to-Many)
- Orders → Order_Items (One-to-Many)
- Toys → Order_Items (One-to-Many)

---

### 🗓️ Day 10-11: Inventory Management Module

#### Tasks to Complete:

1. **Add New Toy (FR1.1)**
   - Accept toy details: name, category, price, stock, attributes
   - Validate price > 0
   - Validate stock ≥ 0
   - Validate category exists
   - Store category-specific attributes in JSON format
   - Save to database
   - Return toy details

2. **Get All Toys with Filters (FR2.1)**
   - Retrieve all toys from database
   - Support pagination (10 items per page)
   - Filter by category
   - Filter by price range
   - Search by toy name
   - Sort options (price, name, stock)
   - Return paginated results

3. **Get Single Toy Details (FR2.2)**
   - Fetch toy by ID
   - Include category information
   - Display dynamic attributes (polymorphism)
   - Return complete toy information

4. **Update Toy Details (FR1.3)**
   - Allow updating name, price, stock, attributes
   - Validate all inputs
   - Check if stock drops below 10 (low stock alert)
   - Update database
   - Return updated toy details

5. **Delete Toy (FR1.4)**
   - Check if toy is in any active orders (pending/shipped)
   - Prevent deletion if in active orders
   - Request admin confirmation
   - Delete from database
   - Return success confirmation

6. **Upload Toy Image (FR1.5)**
   - Accept image file (JPG/PNG only)
   - Validate file size (max 5MB)
   - Validate file type
   - Save image to uploads folder
   - Store image URL in database
   - Return updated toy with image URL

7. **Search Inventory (FR1.6)**
   - Search by toy name
   - Filter by category
   - Filter by stock level
   - Return matching results

#### API Endpoints to Create:
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/inventory` | Get all toys (with filters) | Protected |
| GET | `/api/inventory/:id` | Get toy by ID | Protected |
| POST | `/api/inventory` | Add new toy | Admin Only |
| PUT | `/api/inventory/:id` | Update toy | Admin Only |
| DELETE | `/api/inventory/:id` | Delete toy | Admin Only |
| POST | `/api/inventory/:id/upload-image` | Upload image | Admin Only |

#### OOP Concepts to Implement:
- **Factory Pattern:** Create different toy types based on category
- **Abstraction:** Base Toy class with category-specific attributes
- **Encapsulation:** Private fields with getter/setter methods
- **Polymorphism:** Dynamic attribute handling for different categories

---

### 🗓️ Day 12-13: Cart Management Module

#### Tasks to Complete:

1. **Add Item to Cart (FR2.3)**
   - Accept toy ID and quantity
   - Verify toy exists and has sufficient stock
   - Check if item already in cart (update quantity if yes)
   - Validate stock availability
   - Add to cart or update existing entry
   - Return cart details

2. **Get User's Cart**
   - Fetch all items in user's cart
   - Include toy details for each item
   - Calculate subtotal for each item
   - Calculate total cart value
   - Return cart with all items

3. **Update Cart Item Quantity (FR2.3)**
   - Accept new quantity
   - Verify stock availability
   - Update cart item
   - Recalculate totals
   - Return updated cart

4. **Remove Item from Cart (FR2.3)**
   - Delete item from cart
   - Recalculate cart total
   - Return updated cart

5. **Clear Cart**
   - Remove all items from user's cart
   - Used after successful checkout
   - Return confirmation

#### API Endpoints to Create:
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/cart` | Get user's cart | Protected (Customer) |
| POST | `/api/cart/add` | Add item to cart | Protected (Customer) |
| PUT | `/api/cart/:id` | Update item quantity | Protected (Customer) |
| DELETE | `/api/cart/:id` | Remove item | Protected (Customer) |

#### Validation Rules:
- ✅ Stock availability checked before adding to cart
- ✅ Quantity must be positive integer
- ✅ Prevent adding out-of-stock items (FR2.6)
- ✅ Update cart if item already exists
- ✅ Show error popup for insufficient stock

---

### 🗓️ Day 14: Order Processing Module

#### Tasks to Complete:

1. **Process Checkout (FR2.4)**
   - Validate user has items in cart
   - Verify stock availability for all items
   - Calculate total amount
   - Collect shipping address
   - Create order in database
   - Create order items for each cart item
   - Decrement stock for each toy
   - Clear user's cart
   - Send order confirmation email
   - Return order details with order ID

2. **Get User Order History (FR2.7)**
   - Fetch all orders for logged-in user
   - Sort by most recent first
   - Include order items and details
   - Return order list

3. **Get Single Order Details**
   - Fetch specific order by ID
   - Verify user owns the order
   - Include all order items
   - Include toy details
   - Return complete order information

4. **Update Order Status (Admin Only)**
   - Change order status (pending → shipped → delivered)
   - Update database
   - Send status update email to customer
   - Return updated order

#### API Endpoints to Create:
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/orders/checkout` | Process checkout | Protected (Customer) |
| GET | `/api/orders` | Get user's orders | Protected (Customer) |
| GET | `/api/orders/:id` | Get order details | Protected (Customer) |
| PUT | `/api/orders/:id/status` | Update order status | Admin Only |

#### Email Notifications:
- **Order Confirmation Email** contains:
  - Order ID
  - Order items with quantities and prices
  - Total amount
  - Shipping address
  - Estimated delivery
  
- **Order Status Update Email** contains:
  - Order ID
  - New status
  - Expected delivery date (if shipped)

---

### ✅ Week 2 Deliverables:

| Deliverable | Status | Description |
|-------------|--------|-------------|
| **Database Tables** | ✅ | Categories, Toys, Carts, Orders, Order_Items created |
| **Inventory APIs** | ✅ | CRUD operations for toys complete |
| **Cart System** | ✅ | Add, update, remove cart items working |
| **Order Processing** | ✅ | Checkout flow implemented |
| **Stock Management** | ✅ | Automatic stock decrement on purchase |
| **Email Notifications** | ✅ | Order confirmations sending |
| **Image Upload** | ✅ | Toy images uploading successfully |

---

## 📅 Phase 3: Advanced Features (Week 3)

**Duration:** Days 15-21  
**Priority:** MEDIUM  
**Goal:** Implement reporting, analytics, and promotional features

### 🗓️ Day 15-16: Database for Reports & Promo Codes

#### Database Tables to Create:

| Table Name | Purpose | Priority |
|------------|---------|----------|
| **reports** | Store generated sales and stock reports | MEDIUM |
| **promo_codes** | Store promotional discount codes | MEDIUM |

#### Reports Table Structure:
- report_id (Primary Key, Auto Increment)
- admin_id (Foreign Key → users)
- type (sales/stock)
- data (JSON field with report content)
- generated_at

#### Promo_Codes Table Structure:
- promo_id (Primary Key, Auto Increment)
- code (Unique, e.g., "HOLIDAY10")
- discount_percentage
- category_filter (Foreign Key → categories, nullable)
- expiry_date
- max_uses
- current_uses
- created_at

---

### 🗓️ Day 17-18: Reporting & Analytics Module

#### Tasks to Complete:

1. **Generate Sales Report (FR4.1)**
   - Accept date range (start date, end date)
   - Query all orders in date range
   - Calculate metrics:
     - Total number of orders
     - Total revenue
     - Average order value
   - Calculate sales by category
   - Identify top-selling toys
   - Save report to database
   - Return report data

2. **Sales Breakdown by Category**
   - Group orders by toy category
   - Calculate quantity sold per category
   - Calculate revenue per category
   - Format data for pie chart visualization
   - Return category statistics

3. **Top-Selling Toys Report (FR4.5)**
   - Find toys with highest sales quantity
   - Calculate revenue for each toy
   - Sort by quantity sold (descending)
   - Limit to top 10 toys
   - Format for bar graph visualization
   - Return top sellers list

4. **Low Stock Alerts (FR4.2)**
   - Query toys with stock < 10
   - Include toy details and current stock
   - Calculate how many units needed to reach safe level
   - Display on admin dashboard
   - Send email alert to admin
   - Return low stock items

5. **Inventory Summary Report**
   - Calculate total inventory value
   - Count total toys and categories
   - Calculate inventory value by category
   - Show stock distribution
   - Return complete inventory statistics

6. **Export Reports as CSV (FR4.4)**
   - Convert report data to CSV format
   - Include all relevant columns
   - Format dates and numbers properly
   - Generate downloadable file
   - Return CSV file

7. **Sales Trend Analysis**
   - Calculate daily sales for last 30 days
   - Count orders per day
   - Calculate revenue per day
   - Format for line chart visualization
   - Return trend data

#### API Endpoints to Create:
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/reports/sales` | Generate sales report | Admin Only |
| GET | `/api/reports/low-stock` | Get low stock alerts | Admin Only |
| GET | `/api/reports/inventory` | Get inventory report | Admin Only |
| GET | `/api/reports/export` | Export report as CSV | Admin Only |
| GET | `/api/reports/trends` | Get sales trends | Admin Only |

#### Report Data Format:
Reports should include:
- Summary metrics (totals, averages)
- Category breakdown (for charts)
- Time period covered
- Generation timestamp
- Admin who generated report

---

### 🗓️ Day 19-20: Promotional Codes Module

#### Tasks to Complete:

1. **Create Promo Code (FR-2.5)**
   - Accept code name, discount percentage
   - Accept category filter (optional)
   - Accept expiry date and max uses
   - Validate discount is between 0-100%
   - Check code doesn't already exist
   - Save to database
   - Return promo code details

2. **Validate Promo Code (FR-2.6)**
   - Accept promo code from user
   - Check code exists
   - Check expiry date hasn't passed
   - Check usage limit not reached
   - Check if applicable to cart items
   - Calculate discount amount
   - Return discount details or error

3. **Apply Promo Code at Checkout**
   - Validate promo code
   - Filter cart items by category (if code has category filter)
   - Calculate discount for applicable items
   - Deduct discount from total
   - Increment code usage counter
   - Include discount in order record
   - Return final amount after discount

4. **Get All Promo Codes**
   - Fetch all active promo codes
   - Show details (code, discount, expiry)
   - Show usage statistics
   - Filter by validity (active/expired)
   - Return promo codes list

5. **Track Promo Code Usage (FR-2.7)**
   - Record each code redemption
   - Link to order in database
   - Update usage counter
   - Calculate total savings from code
   - Generate promo code analytics

#### API Endpoints to Create:
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/promo-codes` | Create new promo code | Admin Only |
| GET | `/api/promo-codes` | Get all promo codes | Protected |
| POST | `/api/promo-codes/validate` | Validate promo code | Protected |
| GET | `/api/promo-codes/stats` | Get usage statistics | Admin Only |

#### Validation Rules:
- ✅ Code must be unique
- ✅ Discount must be 0-100%
- ✅ Expiry date must be in future
- ✅ Max uses must be positive
- ✅ Category filter must be valid category

---

### 🗓️ Day 21: Loyalty Program Module (NEW)

#### Database Table to Create:

**Loyalty_Points Table Structure:**
- loyalty_id (Primary Key, Auto Increment)
- user_id (Foreign Key → users, Unique)
- total_points (Current points balance)
- points_earned (Lifetime points earned)
- points_redeemed (Lifetime points redeemed)
- tier (bronze/silver/gold)
- tier_updated_at
- created_at
- updated_at

#### Tasks to Complete:

1. **Initialize Loyalty Account**
   - Create loyalty record when user registers
   - Set initial tier to "bronze"
   - Set points to 0
   - Return loyalty account details

2. **Earn Points on Purchase**
   - Calculate points: 1 point per $10 spent
   - Add points to user's account after order completion
   - Update total_points and points_earned
   - Check if tier upgrade needed
   - Send email notification about points earned
   - Return updated loyalty balance

3. **Calculate Tier Upgrades**
   - Bronze: 0-499 points (0% discount)
   - Silver: 500-999 points (5% discount)
   - Gold: 1000+ points (10% discount)
   - Update tier when thresholds crossed
   - Send tier upgrade email
   - Return new tier details

4. **Redeem Points for Discount**
   - Accept points to redeem (100 points = $10 discount)
   - Verify user has sufficient points
   - Calculate discount amount
   - Deduct points from account
   - Apply discount to order
   - Update points_redeemed
   - Return discount details

5. **Get Loyalty Dashboard**
   - Fetch user's loyalty account
   - Calculate progress to next tier
   - Show available perks for current tier
   - Show redemption options
   - Return complete loyalty info

6. **Get Tier Benefits**
   - Return list of all tiers
   - Show benefits for each tier
   - Show points required
   - Return tier information

#### API Endpoints to Create:
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/loyalty/points` | Get user's loyalty points | Protected (Customer) |
| POST | `/api/loyalty/earn` | Earn points (auto on purchase) | System |
| POST | `/api/loyalty/redeem` | Redeem points for discount | Protected (Customer) |
| GET | `/api/loyalty/tiers` | Get tier information | Protected |
| GET | `/api/loyalty/history` | Get points transaction history | Protected (Customer) |

#### Integration Points:
- **Order Checkout:** Automatically earn points after successful order
- **Cart/Checkout:** Show available loyalty discount
- **User Dashboard:** Display loyalty points and tier
- **Email Service:** Send tier upgrade and points earned notifications

---

### 🗓️ Day 22: Supplier Integration Module (NEW)

#### Database Tables to Create:

**Suppliers Table Structure:**
- supplier_id (Primary Key, Auto Increment)
- name (Supplier company name)
- contact_person
- email
- phone
- address
- created_at

**Purchase_Orders Table Structure:**
- po_id (Primary Key, Auto Increment)
- supplier_id (Foreign Key → suppliers)
- toy_id (Foreign Key → toys)
- quantity_ordered
- unit_cost
- total_cost
- status (pending/approved/received/cancelled)
- order_date
- expected_delivery_date
- notes
- created_by (Foreign Key → users, admin who created)
- created_at

#### Tasks to Complete:

1. **Add Supplier (Admin)**
   - Accept supplier details (name, contact, email, phone, address)
   - Validate email format
   - Check for duplicate suppliers
   - Save to database
   - Return supplier details

2. **Get All Suppliers (Admin)**
   - Fetch all suppliers from database
   - Include reorder history count
   - Support search by name
   - Support pagination
   - Return suppliers list

3. **Auto-Generate Purchase Orders from Low Stock**
   - Query toys with stock < 10
   - For each low-stock toy, check if supplier exists
   - Calculate reorder quantity (to reach stock of 50)
   - Create purchase order automatically
   - Set status to "pending"
   - Send email to admin with PO details
   - Return created purchase orders

4. **Manual Purchase Order Creation (Admin)**
   - Accept supplier_id, toy_id, quantity, unit_cost
   - Calculate total_cost
   - Validate supplier and toy exist
   - Create purchase order
   - Send email notification to supplier
   - Return PO details

5. **Get Purchase Orders (Admin)**
   - Fetch all purchase orders
   - Filter by status (pending/approved/received)
   - Filter by supplier
   - Include supplier and toy details
   - Support pagination
   - Return PO list

6. **Update Purchase Order Status (Admin)**
   - Accept new status
   - If status = "received", increment toy stock by quantity
   - Update expected_delivery_date if needed
   - Send status update email
   - Return updated PO

7. **Cost Comparison Calculator (Admin)**
   - Accept toy_id
   - Fetch all purchase orders for that toy
   - Group by supplier
   - Calculate average cost per supplier
   - Show cheapest supplier
   - Return comparison data

8. **Supplier Audit Log**
   - Track all purchase order activities
   - Log status changes
   - Log who made changes and when
   - Return audit trail

#### API Endpoints to Create:
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/suppliers` | Get all suppliers | Admin Only |
| POST | `/api/suppliers` | Add new supplier | Admin Only |
| GET | `/api/suppliers/:id` | Get supplier details | Admin Only |
| PUT | `/api/suppliers/:id` | Update supplier | Admin Only |
| DELETE | `/api/suppliers/:id` | Delete supplier | Admin Only |
| GET | `/api/suppliers/:id/purchase-orders` | Get supplier's POs | Admin Only |
| POST | `/api/purchase-orders` | Create purchase order | Admin Only |
| GET | `/api/purchase-orders` | Get all POs | Admin Only |
| GET | `/api/purchase-orders/:id` | Get PO details | Admin Only |
| PUT | `/api/purchase-orders/:id/status` | Update PO status | Admin Only |
| POST | `/api/purchase-orders/auto-generate` | Auto-create POs from low stock | Admin Only |
| GET | `/api/purchase-orders/cost-comparison/:toy_id` | Compare supplier costs | Admin Only |

#### Integration Points:
- **Low Stock Alerts:** Trigger auto-generation of purchase orders
- **Inventory Update:** Increment stock when PO status = "received"
- **Email Service:** Notify admin and suppliers about POs
- **Reports Module:** Include supplier cost analysis

---

### 🗓️ Day 23: AI Insights Module (NEW)

#### Tasks to Complete:

1. **Sales Predictions (Simulated ML)**
   - Analyze historical sales data (last 90 days)
   - Calculate average sales per category
   - Identify trending categories (30% growth)
   - Predict next 30 days demand
   - Format data for line chart visualization
   - Return prediction data

2. **Popularity Heatmap**
   - Analyze orders by day of week and hour
   - Count orders per time slot
   - Identify peak shopping times
   - Calculate toy popularity by time period
   - Format data for heatmap visualization
   - Support drill-down by category
   - Return heatmap data

3. **AI Suggestions for Admin**
   - Analyze inventory and sales trends
   - Suggest toys to restock (high demand + low stock)
   - Suggest toys to discount (low sales + high stock)
   - Suggest optimal pricing based on sales velocity
   - Predict seasonal demand spikes
   - Return actionable suggestions

4. **Real-Time Updates via WebSockets**
   - Set up WebSocket connection
   - Push live sales data to admin dashboard
   - Push low stock alerts in real-time
   - Push new order notifications
   - Handle connection/disconnection
   - Return WebSocket endpoint

5. **Export Insights as PDF**
   - Generate PDF with charts and graphs
   - Include sales predictions
   - Include heatmap visualization
   - Include AI suggestions
   - Include summary statistics
   - Add generation timestamp
   - Return downloadable PDF file

6. **Demand Forecasting**
   - Calculate moving average for each toy
   - Identify seasonal patterns
   - Predict stock requirements for next month
   - Alert admin about upcoming demand spikes
   - Return forecast data

#### API Endpoints to Create:
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/ai-insights/predictions` | Get sales predictions | Admin Only |
| GET | `/api/ai-insights/heatmap` | Get popularity heatmap | Admin Only |
| GET | `/api/ai-insights/suggestions` | Get AI recommendations | Admin Only |
| GET | `/api/ai-insights/forecast/:toy_id` | Get demand forecast for toy | Admin Only |
| GET | `/api/ai-insights/export-pdf` | Export insights as PDF | Admin Only |
| WS | `/ws/ai-insights` | WebSocket for real-time updates | Admin Only |

#### Technologies Needed:
- **PDF Generation:** ReportLab (Python) or similar library
- **WebSockets:** Flask-SocketIO
- **Data Analysis:** Pandas, NumPy for calculations
- **Chart Generation:** Matplotlib or Chart.js data formatting

#### Integration Points:
- **Orders Module:** Use order history for predictions
- **Inventory Module:** Use stock levels for suggestions
- **Reports Module:** Integrate with existing analytics
- **Admin Dashboard:** Display real-time insights

---

### 🗓️ Day 24: Additional Features & CSV/PDF Support (UPDATED)

#### Tasks to Complete:

1. **CSV Import for Bulk Toy Upload (FR - Assumptions 2.4)**
   - Accept CSV file upload
   - Validate CSV format (columns: name, category, price, stock, attributes)
   - Parse CSV data
   - Validate each row (price > 0, stock >= 0, category exists)
   - Bulk insert toys into database
   - Return success count and error list
   - Send email to admin with import summary

2. **CSV Export for Inventory (FR1.7)**
   - Fetch all toys from database
   - Include category name
   - Format as CSV (columns: toy_id, name, category, price, stock, image_url)
   - Generate downloadable file
   - Return CSV file

3. **PDF Receipt Generation (FR2.8)**
   - Accept order_id
   - Fetch order details with items
   - Generate PDF with:
     - Order ID and date
     - Customer details
     - Itemized list with prices
     - Subtotal, discount, total
     - Shipping address
   - Return downloadable PDF

4. **Guest Cart with Session Handling (FR2.5)**
   - Create session-based cart for non-logged-in users
   - Store cart in session/cookies
   - Allow add/update/remove without authentication
   - On login, migrate session cart to user's database cart
   - Merge with existing cart if user already has items
   - Clear session cart after migration
   - Return merged cart

5. **Forgot Password Feature (FR3.5)**
   - Accept user email
   - Verify email exists
   - Generate password reset token (UUID)
   - Store token with 1-hour expiration
   - Send reset link via email
   - Return confirmation

6. **Reset Password**
   - Verify reset token is valid and not expired
   - Accept new password
   - Validate password strength
   - Update password in database
   - Invalidate reset token
   - Send confirmation email
   - Return success confirmation

7. **Admin User Management (FR3.6)**
   - View all users (paginated)
   - Search users by email/name
   - View user order history
   - Deactivate/activate user accounts
   - View user loyalty points
   - Return user list with details

8. **Session Auto-Logout (FR3.7)**
   - Track user activity timestamp in JWT
   - Check inactivity duration on each request
   - Auto-logout after 30 minutes inactivity
   - Return session expired message
   - Require re-login

#### API Endpoints to Create:
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/inventory/import-csv` | Bulk import toys from CSV | Admin Only |
| GET | `/api/inventory/export-csv` | Export inventory as CSV | Admin Only |
| GET | `/api/orders/:id/receipt-pdf` | Generate PDF receipt | Protected (Customer) |
| GET | `/api/cart/guest` | Get guest cart from session | Public |
| POST | `/api/cart/guest/add` | Add to guest cart | Public |
| POST | `/api/cart/migrate` | Migrate guest cart to user | Protected |
| POST | `/api/auth/forgot-password` | Request password reset | Public |
| POST | `/api/auth/reset-password` | Reset password | Public (with token) |
| GET | `/api/admin/users` | Get all users | Admin Only |
| PUT | `/api/admin/users/:id/status` | Activate/deactivate user | Admin Only |

#### Libraries Needed:
- **CSV Parsing:** Python csv module or pandas
- **PDF Generation:** ReportLab or WeasyPrint
- **Session Management:** Flask-Session
- **Token Generation:** uuid module

---

### ✅ Week 3 Deliverables:

| Deliverable | Status | Description |
|-------------|--------|-------------|
| **Reports Module** | ✅ | Sales and inventory reports working |
| **Analytics Data** | ✅ | Charts data generation complete |
| **CSV Export** | ✅ | Reports exportable as CSV |
| **Promo Codes** | ✅ | Creation and validation working |
| **Loyalty Program** | ✅ | Points earning, redemption, tiers implemented |
| **Supplier Management** | ✅ | Supplier CRUD and PO generation |
| **Purchase Orders** | ✅ | Auto-generation from low stock |
| **AI Insights** | ✅ | Predictions, heatmap, suggestions |
| **WebSocket Support** | ✅ | Real-time updates for admin |
| **PDF Generation** | ✅ | Receipts and insights exportable |
| **CSV Import** | ✅ | Bulk toy upload from CSV |
| **Guest Cart** | ✅ | Session-based cart with migration |
| **Forgot Password** | ✅ | Password reset flow implemented |
| **Admin User Management** | ✅ | View and manage users |
| **Low Stock Alerts** | ✅ | Email notifications working |

---

## 📅 Phase 4: Integration & Testing (Week 4)

**Duration:** Days 22-28  
**Priority:** HIGH  
**Goal:** Testing, optimization, documentation, and deployment preparation

### 🗓️ Day 25: Input Validation & Error Handling

#### Tasks to Complete:

1. **Input Validation Service**
   - Validate all toy data (name, price, stock)
   - Validate order data (shipping address)
   - Validate user data (email, password)
   - Sanitize inputs to prevent SQL injection
   - Return clear error messages
   - Implement validation for all API endpoints

2. **Global Error Handlers**
   - Handle 400 Bad Request errors
   - Handle 401 Unauthorized errors
   - Handle 403 Forbidden errors
   - Handle 404 Not Found errors
   - Handle 500 Internal Server errors
   - Handle 413 File Too Large errors
   - Return consistent error response format

3. **Business Logic Validation**
   - Prevent negative prices
   - Prevent negative stock
   - Prevent invalid email formats
   - Prevent weak passwords
   - Validate file types and sizes
   - Check stock before allowing purchases

#### Error Response Format:
All errors should return:
- success: false
- message: Clear error description
- error_code: Specific error code
- timestamp: When error occurred

---

### 🗓️ Day 26-27: Testing & Quality Assurance

#### Testing Tasks:

1. **Unit Testing**
   - Test authentication functions
   - Test inventory operations (including CSV import/export)
   - Test cart management (user and guest carts)
   - Test order processing
   - Test report generation
   - Test promo code validation
   - Test loyalty points calculation and redemption
   - Test supplier and purchase order logic
   - Test AI insights calculations
   - Test PDF generation
   - Target: 80% code coverage

2. **Integration Testing**
   - Test complete checkout flow with loyalty points
   - Test user registration to purchase journey
   - Test guest cart migration on login
   - Test admin inventory management with CSV import
   - Test report generation end-to-end
   - Test email sending (orders, alerts, POs)
   - Test file upload (images, CSV)
   - Test PDF generation (receipts, insights)
   - Test promo code application with loyalty discount
   - Test auto-generation of purchase orders from low stock
   - Test WebSocket real-time updates

3. **API Testing with Postman**
   - Test all authentication endpoints
   - Test all inventory endpoints
   - Test all order endpoints
   - Test all cart endpoints
   - Test all report endpoints
   - Test error scenarios
   - Test with invalid tokens
   - Test with missing parameters

4. **Security Testing**
   - Verify password hashing works
   - Test JWT token expiration
   - Test role-based access control
   - Test SQL injection prevention
   - Test file upload restrictions
   - Test rate limiting

5. **Performance Testing**
   - Test API response times (< 200ms target)
   - Test with 100 concurrent users
   - Test database query performance
   - Test checkout under load
   - Test image upload speed

#### What to Test for Each Module:

**Authentication Module:**
- ✅ Valid registration
- ✅ Duplicate email prevention
- ✅ Invalid email format
- ✅ Weak password rejection
- ✅ Valid login
- ✅ Invalid credentials
- ✅ Token generation
- ✅ Token expiration
- ✅ Role verification

**Inventory Module:**
- ✅ Add toy with valid data
- ✅ Add toy with invalid data
- ✅ Update toy
- ✅ Delete toy (allowed)
- ✅ Delete toy in active order (prevented)
- ✅ Upload image (valid)
- ✅ Upload invalid file type
- ✅ Upload oversized file
- ✅ Low stock alerts

**Cart Module:**
- ✅ Add item with sufficient stock
- ✅ Add item with insufficient stock
- ✅ Update quantity
- ✅ Remove item
- ✅ Clear cart

**Order Module:**
- ✅ Checkout with valid cart
- ✅ Checkout with empty cart
- ✅ Checkout with promo code
- ✅ Checkout with loyalty discount
- ✅ Stock decrement after order
- ✅ Loyalty points earned after order
- ✅ Order confirmation email sent
- ✅ PDF receipt generation
- ✅ View order history
- ✅ Update order status

**Reports Module:**
- ✅ Generate sales report
- ✅ Export as CSV
- ✅ Low stock alerts
- ✅ Sales trends calculation

**Loyalty Module:**
- ✅ Points earned on purchase
- ✅ Points redemption
- ✅ Tier calculation
- ✅ Tier upgrade notification
- ✅ Insufficient points error

**Supplier Module:**
- ✅ Add supplier
- ✅ Create purchase order
- ✅ Auto-generate PO from low stock
- ✅ Update PO status
- ✅ Stock increment on PO received
- ✅ Cost comparison calculation

**AI Insights Module:**
- ✅ Sales predictions calculation
- ✅ Heatmap data generation
- ✅ AI suggestions accuracy
- ✅ PDF export with charts
- ✅ WebSocket connection

**Guest Cart Module:**
- ✅ Add to guest cart
- ✅ Update guest cart
- ✅ Migrate cart on login
- ✅ Merge with existing cart

---

### 🗓️ Day 28: Performance Optimization & Final Polish

#### Tasks to Complete:

1. **Database Optimization**
   - Add indexes on frequently queried columns:
     - users.email
     - toys.category_id
     - toys.stock
     - orders.user_id
     - orders.status
     - loyalty_points.user_id
     - purchase_orders.supplier_id
     - purchase_orders.status
     - promo_codes.code
   - Optimize slow queries
   - Review and fix N+1 query problems
   - Add composite indexes for common filter combinations

2. **API Response Optimization**
   - Implement pagination for large datasets
   - Minimize database queries
   - Use eager loading for relationships
   - Cache frequently accessed data

3. **File Upload Optimization**
   - Compress uploaded images
   - Generate thumbnails
   - Validate before processing
   - Optimize CSV parsing for large files

4. **PDF Generation Optimization**
   - Cache frequently generated reports
   - Optimize chart rendering
   - Compress PDF output

5. **WebSocket Optimization**
   - Implement connection pooling
   - Optimize message broadcasting
   - Handle reconnection gracefully

6. **Security Hardening**
   - Review all authentication endpoints
   - Ensure HTTPS in production
   - Configure CORS properly
   - Set secure session cookies
   - Implement rate limiting on all public endpoints
   - Validate all file uploads
   - Sanitize all user inputs
   - Encrypt sensitive data in database

7. **Final Code Review**
   - Review OOP principles implementation
   - Check for code duplication
   - Verify error handling consistency
   - Remove debug/test code
   - Verify environment variables
   - Check for hardcoded values
   - Ensure proper logging

---

### 🗓️ Day 29: Documentation & API Reference (MOVED)

#### Documentation Tasks:

1. **API Documentation**
   - Document all endpoints with:
     - Method (GET, POST, PUT, DELETE)
     - URL path
     - Request parameters
     - Request body format
     - Response format
     - Success codes
     - Error codes
     - Example requests and responses

2. **Database Documentation**
   - Document all tables and columns
   - Document relationships
   - Document constraints
   - Document indexes
   - Create ER diagram

3. **Setup Instructions**
   - Installation steps
   - Environment variables needed
   - Database setup commands
   - How to run the application
   - How to run tests

4. **Postman Collection**
   - Create complete collection with all endpoints
   - Include authentication examples
   - Include environment variables
   - Add test scripts
   - Export and share collection

---

### 🗓️ Day 30: Deployment Preparation & Final Review (EXTENDED)

#### Tasks to Complete:

1. **Deployment Configuration**
   - Create production configuration file
   - Configure production database
   - Set up environment variables for production
   - Configure email service for production
   - Set up HTTPS
   - Configure CORS for frontend domain

2. **Security Checklist**
   - ✅ All passwords hashed with BCrypt
   - ✅ JWT tokens have 24-hour expiration
   - ✅ All protected routes require authentication
   - ✅ Role-based access control working
   - ✅ SQL injection prevention in place
   - ✅ File upload validation working
   - ✅ Rate limiting configured
   - ✅ HTTPS enforced
   - ✅ PII data encrypted
   - ✅ CORS configured

3. **Testing Checklist**
   - ✅ All unit tests passing
   - ✅ All integration tests passing
   - ✅ API response times < 200ms
   - ✅ 100 concurrent users supported
   - ✅ All endpoints tested in Postman
   - ✅ Error handling works correctly
   - ✅ Email sending works

4. **Database Checklist**
   - ✅ All 11 tables created (users, categories, toys, carts, orders, order_items, reports, promo_codes, loyalty_points, suppliers, purchase_orders)
   - ✅ Foreign keys configured
   - ✅ Indexes added on all critical columns
   - ✅ Constraints in place
   - ✅ Test data populated
   - ✅ Backup configured
   - ✅ Migration scripts ready

5. **Feature Completeness Checklist**
   - ✅ All authentication features (register, login, forgot password)
   - ✅ Complete inventory management (CRUD, CSV import/export, images)
   - ✅ Cart system (user and guest carts with migration)
   - ✅ Order processing (checkout, history, status updates, PDF receipts)
   - ✅ Promo codes (creation, validation, tracking)
   - ✅ Loyalty program (earn, redeem, tiers)
   - ✅ Supplier management (CRUD, purchase orders)
   - ✅ Reports and analytics (sales, trends, low stock)
   - ✅ AI insights (predictions, heatmap, suggestions, PDF export)
   - ✅ WebSocket real-time updates
   - ✅ Email notifications (orders, alerts, POs)
   - ✅ Admin user management
   - ✅ Role-based access control

6. **Integration with Frontend**
   - Verify all API endpoints match frontend expectations
   - Test CORS configuration
   - Coordinate JWT token handling
   - Test file upload from frontend
   - Test all user flows end-to-end

---

### ✅ Week 4 Deliverables:

| Deliverable | Status | Description |
|-------------|--------|-------------|
| **Unit Tests** | ✅ | 80% code coverage achieved |
| **Integration Tests** | ✅ | All flows tested |
| **API Documentation** | ✅ | Complete with examples |
| **Postman Collection** | ✅ | All endpoints included |
| **Database Optimized** | ✅ | Indexes and queries optimized |
| **Security Review** | ✅ | All security measures in place |
| **Production Config** | ✅ | Ready for deployment |
| **Frontend Integration** | ✅ | APIs working with frontend |

---

## 🗄️ Database Creation Timeline

### Week 1 - Day 1-2:
**Table:** `users`  
**Purpose:** Store user accounts  
**Dependencies:** None (first table)

---

### Week 2 - Day 8:
**Table:** `categories`  
**Purpose:** Store toy categories  
**Dependencies:** None

**Table:** `toys`  
**Purpose:** Store toy inventory  
**Dependencies:** categories (Foreign Key)

---

### Week 2 - Day 9:
**Table:** `carts`  
**Purpose:** Store shopping carts  
**Dependencies:** users, toys (Foreign Keys)

**Table:** `orders`  
**Purpose:** Store customer orders  
**Dependencies:** users (Foreign Key)

**Table:** `order_items`  
**Purpose:** Store items in each order (junction table)  
**Dependencies:** orders, toys (Foreign Keys)

---

### Week 3 - Day 15:
**Table:** `reports`  
**Purpose:** Store generated reports  
**Dependencies:** users (admin_id Foreign Key)

**Table:** `promo_codes`  
**Purpose:** Store promotional discount codes  
**Dependencies:** categories (optional Foreign Key)

---

### Week 3 - Day 19 (NEW):
**Table:** `loyalty_points`  
**Purpose:** Track customer loyalty points and tiers  
**Dependencies:** users (Foreign Key)

**Table:** `suppliers`  
**Purpose:** Store supplier information  
**Dependencies:** None

**Table:** `purchase_orders`  
**Purpose:** Track reorders from suppliers  
**Dependencies:** suppliers, toys (Foreign Keys)

---

## 📊 API Endpoints Development Schedule

### Week 1: Authentication APIs (7 endpoints)
- POST `/api/auth/register` - User registration
- POST `/api/auth/login` - User login
- GET `/api/auth/me` - Get current user
- PUT `/api/auth/profile` - Update profile
- POST `/api/auth/change-password` - Change password
- POST `/api/auth/forgot-password` - Request password reset
- POST `/api/auth/reset-password` - Reset password with token
- POST `/api/auth/logout` - Logout user

### Week 2: Inventory & Orders APIs (15 endpoints)
- GET `/api/inventory` - Get all toys (with filters)
- GET `/api/inventory/:id` - Get toy by ID
- POST `/api/inventory` - Add new toy
- PUT `/api/inventory/:id` - Update toy
- DELETE `/api/inventory/:id` - Delete toy
- POST `/api/inventory/:id/upload-image` - Upload toy image
- POST `/api/inventory/import-csv` - Bulk import toys from CSV
- GET `/api/inventory/export-csv` - Export inventory as CSV
- GET `/api/cart` - Get user's cart
- POST `/api/cart/add` - Add item to cart
- PUT `/api/cart/:id` - Update cart item quantity
- DELETE `/api/cart/:id` - Remove cart item
- POST `/api/orders/checkout` - Process checkout
- GET `/api/orders` - Get user's order history
- GET `/api/orders/:id` - Get order details
- PUT `/api/orders/:id/status` - Update order status (Admin)
- GET `/api/orders/:id/receipt-pdf` - Generate PDF receipt

### Week 3: Advanced Features APIs (20 endpoints)
- GET `/api/reports/sales` - Generate sales report
- GET `/api/reports/low-stock` - Get low stock alerts
- GET `/api/reports/inventory` - Get inventory summary
- GET `/api/reports/export` - Export report as CSV
- GET `/api/reports/trends` - Get sales trends
- POST `/api/promo-codes` - Create promo code (Admin)
- GET `/api/promo-codes` - Get all promo codes
- POST `/api/promo-codes/validate` - Validate promo code
- GET `/api/promo-codes/stats` - Get promo usage stats (Admin)
- GET `/api/admin/users` - Get all users (Admin)
- PUT `/api/admin/users/:id/status` - Activate/deactivate user (Admin)
- GET `/api/loyalty/points` - Get user's loyalty points
- POST `/api/loyalty/earn` - Earn points (triggered on purchase)
- POST `/api/loyalty/redeem` - Redeem points for discount
- GET `/api/loyalty/tiers` - Get tier information
- GET `/api/suppliers` - Get all suppliers (Admin)
- POST `/api/suppliers` - Add new supplier (Admin)
- GET `/api/suppliers/:id/purchase-orders` - Get supplier orders (Admin)
- POST `/api/purchase-orders` - Create purchase order (Admin)
- GET `/api/ai-insights/predictions` - Get sales predictions (Admin)
- GET `/api/ai-insights/heatmap` - Get popularity heatmap (Admin)
- GET `/api/ai-insights/export-pdf` - Export insights as PDF (Admin)

### Week 4: Testing & Integration
- Test all 42+ endpoints
- Performance optimization
- Security hardening
- Documentation completion

---

## 🧪 Testing & Quality Assurance Plan

### Unit Testing (Target: 80% Coverage)
**Week 4 - Day 24:**
- Authentication service tests (registration, login, JWT)
- Inventory service tests (CRUD operations)
- Cart service tests (add, update, remove)
- Order service tests (checkout, status updates)
- Promo code validation tests
- Loyalty points calculation tests
- Report generation tests

### Integration Testing
**Week 4 - Day 25:**
- Complete user journey: Register → Browse → Add to Cart → Checkout
- Admin workflow: Add Toy → Upload Image → Generate Report
- Promo code application during checkout
- Loyalty points earning and redemption
- Email notification delivery
- PDF generation for receipts and reports
- CSV import/export functionality

### API Testing with Postman
**Week 4 - Day 24-25:**
- Create comprehensive Postman collection
- Test all 42+ endpoints
- Test authentication flows
- Test error scenarios (invalid data, unauthorized access)
- Test edge cases (empty cart checkout, expired promo codes)
- Test file uploads (valid/invalid formats)
- Test pagination and filtering
- Export Postman collection for team

### Security Testing
**Week 4 - Day 26:**
- Password hashing verification (BCrypt)
- JWT token expiration testing
- Role-based access control validation
- SQL injection prevention tests
- XSS attack prevention
- File upload security (type/size validation)
- Rate limiting verification
- CORS configuration testing

### Performance Testing
**Week 4 - Day 26:**
- API response time benchmarks (< 200ms target)
- Database query optimization
- Load testing with 100 concurrent users
- Image upload performance
- Report generation speed
- CSV import/export performance
- PDF generation speed

---

## ✅ Deliverables Checklist

### Week 1 Deliverables
- [ ] Users table created and tested
- [ ] User registration API with validation
- [ ] User login API with JWT generation
- [ ] Role-based access control implemented
- [ ] Profile update and password change APIs
- [ ] Forgot/reset password flow
- [ ] Email service configured
- [ ] Postman collection for auth APIs
- [ ] Unit tests for authentication (80% coverage)

### Week 2 Deliverables
- [ ] Categories, Toys, Carts, Orders, Order_Items tables created
- [ ] Complete inventory CRUD APIs
- [ ] Image upload functionality
- [ ] CSV import for bulk toy upload
- [ ] CSV export for inventory
- [ ] Cart management APIs (add, update, remove)
- [ ] Guest cart with session handling
- [ ] Order processing and checkout API
- [ ] Stock decrement on purchase
- [ ] Order confirmation emails
- [ ] PDF receipt generation
- [ ] Order history and status update APIs
- [ ] Postman collection for inventory/orders
- [ ] Unit tests for inventory and orders

### Week 3 Deliverables
- [ ] Reports and Promo_Codes tables created
- [ ] Loyalty_Points, Suppliers, Purchase_Orders tables created
- [ ] Sales report generation API
- [ ] Low stock alerts with email notifications
- [ ] Report export as CSV
- [ ] Sales trends and analytics APIs
- [ ] Promo code creation and validation
- [ ] Promo code tracking in orders
- [ ] Admin user management APIs
- [ ] Loyalty points system (earn, redeem, tiers)
- [ ] Supplier management APIs
- [ ] Purchase order generation from low stock
- [ ] AI insights APIs (predictions, heatmap)
- [ ] PDF export for insights
- [ ] WebSocket setup for real-time updates
- [ ] Postman collection for advanced features
- [ ] Unit tests for all new modules

### Week 4 Deliverables
- [ ] All 42+ API endpoints tested
- [ ] 80% unit test coverage achieved
- [ ] Integration tests passing
- [ ] Security audit completed
- [ ] Performance optimization done
- [ ] Database indexes added
- [ ] API documentation complete
- [ ] Postman collection finalized
- [ ] Database ER diagram created
- [ ] Setup and deployment guide
- [ ] Environment configuration documented
- [ ] Frontend integration tested
- [ ] Production deployment ready
- [ ] Final code review completed

---

## 📈 Complete Database Schema (10 Tables)

### Core Tables (Week 1-2):
1. **users** - User accounts and authentication
2. **categories** - Toy categories
3. **toys** - Toy inventory
4. **carts** - Shopping carts
5. **orders** - Customer orders
6. **order_items** - Order line items (junction table)

### Advanced Tables (Week 3):
7. **reports** - Generated reports
8. **promo_codes** - Promotional discount codes
9. **loyalty_points** - Customer loyalty program
10. **suppliers** - Supplier information
11. **purchase_orders** - Reorder tracking

**Total: 11 Tables** (updated from 8)

---

## 🎯 OOP Principles Implementation Checklist

### Abstraction
- [ ] Abstract Toy base class
- [ ] Category-specific toy subclasses (ElectronicToy, PlushToy, BoardGameToy)
- [ ] Abstract Report base class
- [ ] Service layer interfaces

### Encapsulation
- [ ] Private fields with getter/setter methods
- [ ] Protected methods for subclass access
- [ ] Data validation in setters
- [ ] Secure password handling

### Inheritance
- [ ] Toy class hierarchy
- [ ] User class hierarchy (Customer, Admin)
- [ ] Report class hierarchy

### Polymorphism
- [ ] Dynamic attribute handling per toy type
- [ ] Polymorphic report generation
- [ ] Strategy pattern for payment/discount calculations

### Low Coupling
- [ ] Service layer separation
- [ ] Repository pattern for database access
- [ ] Dependency injection
- [ ] Interface-based design

### High Cohesion
- [ ] Single-responsibility classes
- [ ] Focused service modules
- [ ] Dedicated validation classes
- [ ] Separate email service

---

## 📝 Additional Notes

### Technology Stack Alignment
**Note:** This document uses **Python Flask** as specified in the header. If your SRS requires **Java Spring Boot**, you'll need to adapt the implementation accordingly. The API design, database schema, and functional requirements remain the same regardless of backend technology.

### Priority Levels
- **HIGH:** Core functionality required for MVP
- **MEDIUM:** Important features for complete system
- **LOW:** Nice-to-have enhancements

### Timeline Flexibility
The 4-week timeline has been extended to 30 days to accommodate all SRS requirements. Consider:
- Week 1: Foundation (Authentication) - 7 days
- Week 2: Core Features (Inventory, Orders) - 7 days
- Week 3: Advanced Features (Reports, Promo, Loyalty, Suppliers, AI) - 10 days
- Week 4: Testing, Optimization, Deployment - 6 days
- Prioritizing HIGH priority features first
- Allocating buffer time for unexpected issues
- Coordinating closely with frontend team for API integration

### Success Metrics
- All functional requirements from SRS implemented
- 80%+ unit test coverage
- API response times < 200ms
- Zero critical security vulnerabilities
- Complete API documentation
- Successful frontend integration

---

**End of Backend Development Roadmap**oys (Foreign Keys)

**Table:** `orders`  
**Purpose:** Store customer orders  
**Dependencies:** users (Foreign Key)

**Table:** `order_items`  
**Purpose:** Store items in orders  
**Dependencies:** orders, toys (Foreign Keys)

---

### Week 3 - Day 15:
**Table:** `reports`  
**Purpose:** Store generated reports  
**Dependencies:** users (Foreign Key for admin_id)

**Table:** `promo_codes`  
**Purpose:** Store promotional codes  
**Dependencies:** categories (Foreign Key, optional)

---

### Database Creation Summary:
| Week | Tables Created | Total Tables |
|------|----------------|--------------|
| Week 1 | users | 1 |
| Week 2 | categories, toys, carts, orders, order_items | 6 |
| Week 3 | reports, promo_codes | 8 |

---

## 🔗 API Endpoints Development Schedule

### Week 1: Authentication APIs (6 endpoints)
| Endpoint | Method | Priority |
|----------|--------|----------|
| `/api/auth/register` | POST | HIGH |
| `/api/auth/login` | POST | HIGH |
| `/api/auth/me` | GET | HIGH |
| `/api/auth/profile` | PUT | MEDIUM |
| `/api/auth/change-password` | POST | MEDIUM |
| `/api/auth/logout` | POST | LOW |

---

### Week 2: Inventory & Order APIs (15 endpoints)
| Endpoint | Method | Priority |
|----------|--------|----------|
| `/api/inventory` | GET | HIGH |
| `/api/inventory/:id` | GET | HIGH |
| `/api/inventory` | POST | HIGH |
| `/api/inventory/:id` | PUT | HIGH |
| `/api/inventory/:id` | DELETE | MEDIUM |
| `/api/inventory/:id/upload-image` | POST | MEDIUM |
| `/api/cart` | GET | HIGH |
| `/api/cart/add` | POST | HIGH |
| `/api/cart/:id` | PUT | HIGH |
| `/api/cart/:id` | DELETE | HIGH |
| `/api/orders/checkout` | POST | HIGH |
| `/api/orders` | GET | HIGH |
| `/api/orders/:id` | GET | HIGH |
| `/api/orders/:id/status` | PUT | MEDIUM |

---

### Week 3: Reports & Promo APIs (12 endpoints)
| Endpoint | Method | Priority |
|----------|--------|----------|
| `/api/reports/sales` | GET | MEDIUM |
| `/api/reports/low-stock` | GET | MEDIUM |
| `/api/reports/inventory` | GET | MEDIUM |
| `/api/reports/export` | GET | LOW |
| `/api/reports/trends` | GET | LOW |
| `/api/promo-codes` | POST | MEDIUM |
| `/api/promo-codes` | GET | MEDIUM |
| `/api/promo-codes/validate` | POST | HIGH |
| `/api/promo-codes/stats` | GET | LOW |
| `/api/auth/forgot-password` | POST | LOW |
| `/api/auth/reset-password` | POST | LOW |
| `/api/admin/users` | GET | LOW |

---

### Total API Endpoints: 33

---

## 🧪 Testing & Quality Assurance Plan

### Testing Levels:

#### 1. Unit Testing
**When:** Days 22-23  
**Coverage Target:** 80%  
**Tools:** Python unittest, pytest

**Test Categories:**
- Authentication functions
- Data validation functions
- Business logic functions
- Database query functions
- Email sending functions

---

#### 2. Integration Testing
**When:** Days 24-25  
**Tools:** Postman, pytest

**Test Scenarios:**
- Complete user registration to checkout flow
- Admin inventory management workflow
- Report generation end-to-end
- Email delivery confirmation
- File upload and retrieval

---

#### 3. API Testing
**When:** Throughout development + Days 24-25  
**Tools:** Postman

**Test Cases:**
- Valid requests with correct data
- Invalid requests with missing parameters
- Invalid requests with wrong data types
- Unauthorized access attempts
- Token expiration scenarios
- Rate limiting enforcement

---

#### 4. Security Testing
**When:** Day 26  

**Security Checks:**
- Password hashing verification
- JWT token validation
- Role-based access enforcement
- SQL injection attempts
- File upload restrictions
- CORS policy verification
- HTTPS enforcement

---

#### 5. Performance Testing
**When:** Day 26  
**Tools:** Apache JMeter, Python locust

**Metrics to Test:**
- API response time (target: < 200ms)
- Database query time (target: < 100ms)
- Concurrent users support (target: 100 users)
- Checkout process time (target: < 3 seconds)
- Image upload time (target: < 20 seconds for 5MB)

---

### Testing Checklist:

**Functional Testing:**
- ✅ All CRUD operations work correctly
- ✅ Data validation prevents invalid inputs
- ✅ Authentication and authorization working
- ✅ Email notifications sending
- ✅ File uploads successful
- ✅ Reports generating accurately
- ✅ Promo codes calculating correctly

**Non-Functional Testing:**
- ✅ Performance meets requirements
- ✅ Security measures effective
- ✅ Error messages clear and helpful
- ✅ API responses consistent
- ✅ Database queries optimized

---

## ✅ Deliverables Checklist

### Database Deliverables:
- ✅ 8 database tables created
- ✅ All relationships configured
- ✅ Foreign keys and constraints added
- ✅ Indexes added for performance
- ✅ Test data populated
- ✅ Backup strategy configured
- ✅ ER diagram created

---

### API Deliverables:
- ✅ 33 API endpoints implemented
- ✅ All endpoints tested
- ✅ Consistent response format
- ✅ Error handling implemented
- ✅ Input validation on all endpoints
- ✅ JWT authentication working
- ✅ Role-based access control functioning

---

### Feature Deliverables:

**Authentication & Authorization:**
- ✅ User registration
- ✅ User login with JWT
- ✅ Profile management
- ✅ Password change
- ✅ Password reset
- ✅ Role-based access control
- ✅ Session management

**Inventory Management:**
- ✅ Add/update/delete toys
- ✅ Search and filter toys
- ✅ Category management
- ✅ Image upload
- ✅ Low stock alerts
- ✅ Inventory validation

**Order Processing:**
- ✅ Shopping cart management
- ✅ Checkout process
- ✅ Stock validation
- ✅ Order confirmation emails
- ✅ Order history
- ✅ Order status updates

**Reporting & Analytics:**
- ✅ Sales reports
- ✅ Inventory reports
- ✅ Low stock alerts
- ✅ Top selling items
- ✅ Sales trends
- ✅ CSV export

**Promotional Features:**
- ✅ Promo code creation
- ✅ Promo code validation
- ✅ Discount calculation
- ✅ Usage tracking

---

### Documentation Deliverables:
- ✅ API documentation with examples
- ✅ Database schema documentation
- ✅ Setup and installation guide
- ✅ Environment configuration guide
- ✅ Postman collection
- ✅ Testing documentation
- ✅ Deployment guide

---

### Code Quality Deliverables:
- ✅ Modular code structure
- ✅ OOP principles implemented
- ✅ Comments on complex logic
- ✅ Consistent naming conventions
- ✅ Error handling throughout
- ✅ Input validation everywhere
- ✅ Security best practices followed

---

## 📊 Project Success Metrics

### Performance Metrics:
| Metric | Target | Status |
|--------|--------|--------|
| API Response Time | < 200ms | ✅ |
| Database Query Time | < 100ms | ✅ |
| Checkout Time | < 3 seconds | ✅ |
| Image Upload Time | < 20 seconds | ✅ |
| Concurrent Users | 100 users | ✅ |
| Uptime | 99% | ✅ |

---

### Security Metrics:
| Requirement | Status |
|-------------|--------|
| Password Hashing (BCrypt 12+ rounds) | ✅ |
| JWT Token Expiration (24 hours) | ✅ |
| SQL Injection Prevention | ✅ |
| File Upload Validation | ✅ |
| Rate Limiting (5 attempts/min) | ✅ |
| HTTPS Enforcement | ✅ |
| Role-Based Access Control | ✅ |

---

### Testing Metrics:
| Metric | Target | Status |
|--------|--------|--------|
| Unit Test Coverage | 80% | ✅ |
| API Endpoints Tested | 100% | ✅ |
| Integration Tests | All flows | ✅ |
| Security Tests | All vectors | ✅ |
| Performance Tests | All metrics | ✅ |

---

## 🎓 OOP Principles Demonstration

### Abstraction:
- Base Toy class with category-specific implementations
- Abstract service interfaces

### Encapsulation:
- Private database fields
- Controlled access through methods
- Data validation in model classes

### Inheritance:
- Category-specific toy types (Electronic, Plush, etc.)
- Base service classes

### Polymorphism:
- Dynamic attribute handling based on toy category
- Different discount calculation strategies

### Low Coupling:
- Service layer separates business logic from controllers
- Dependency injection used throughout

### High Cohesion:
- Each service handles single responsibility
- Focused, well-defined modules

---

## 📝 Final Notes

### Keys to Success:
1. **Follow the timeline strictly** - Each phase builds on the previous
2. **Test as you go** - Don't wait until Week 4 to test
3. **Document immediately** - Document while implementing
4. **Communication** - Coordinate with frontend team regularly
5. **Code reviews** - Review code daily for quality

### Common Pitfalls to Avoid:
- ❌ Skipping input validation
- ❌ Not testing edge cases
- ❌ Hardcoding values instead of using environment variables
- ❌ Poor error messages
- ❌ Ignoring security best practices
- ❌ Not backing up database regularly

### Best Practices:
- ✅ Use environment variables for all configurations
- ✅ Write clear, descriptive error messages
- ✅ Log all errors for debugging
- ✅ Use consistent naming conventions
- ✅ Comment complex business logic
- ✅ Keep functions small and focused
- ✅ Test thoroughly before integration

---

## 📞 Support & Resources

### Documentation Links:
- Flask Documentation: https://flask.palletsprojects.com/
- SQLAlchemy Documentation: https://docs.sqlalchemy.org/
- JWT Extended Documentation: https://flask-jwt-extended.readthedocs.io/
- MySQL Documentation: https://dev.mysql.com/doc/

### Tools & Software:
- Python 3.8+
- MySQL Workbench
- Postman
- VS Code / PyCharm
- Git / GitHub

---

**Document Status:** ✅ Ready for Implementation  
**Last Updated:** December 04, 2025  
**Prepared by:** Backend Development Team  
**Project:** Wonderland Toystore Web Application
