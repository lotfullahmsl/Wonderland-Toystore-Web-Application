# SOFTWARE REQUIREMENTS SPECIFICATION
## Wonderland Toystore Web Application

**Team Members:**
- Muhammad Hamza (057)
- Lotfullah Muslimwal (039)
- Aizaz Ahmed (106)
- M. Abdullah Sarwar (049)

**Document Information:**
- **Prepared for:** Software Construction Course Project
- **Version:** 1.0
- **Date:** December 01, 2025
- **Document Type:** Software Requirements Specification
- **Project Duration:** 4 Weeks (1 Month)
- **Status:** Final - Ready for Development
- **IEEE Standard:** This document conforms to IEEE Std 830-1998, Recommended Practice for Software Requirements Specifications

---

## Table of Contents

1. [Introduction](#1-introduction)
   - 1.1 [Purpose](#11-purpose)
   - 1.2 [Scope](#12-scope)
   - 1.3 [Definitions, Acronyms, and Abbreviations](#13-definitions-acronyms-and-abbreviations)
   - 1.4 [Intended Audience](#14-intended-audience)
2. [Overall Description](#2-overall-description)
   - 2.1 [Product Perspective](#21-product-perspective)
   - 2.2 [User Classes and Characteristics](#22-user-classes-and-characteristics)
   - 2.3 [Design and Implementation Constraints](#23-design-and-implementation-constraints)
   - 2.4 [Assumptions and Dependencies](#24-assumptions-and-dependencies)
3. [System Features (Functional Requirements)](#3-system-features-functional-requirements)
   - 3.1 [Inventory Management Module](#31-inventory-management-module)
   - 3.2 [Order Processing Module](#32-order-processing-module)
   - 3.3 [User Management Module](#33-user-management-module)
   - 3.4 [Reporting and Analytics Module](#34-reporting-and-analytics-module)
4. [External Interface Requirements](#4-external-interface-requirements)
   - 4.1 [User Interface Requirements](#41-user-interface-requirements)
   - 4.2 [API Interface Requirements](#42-api-interface-requirements)
5. [Non-Functional Requirements](#5-non-functional-requirements)
   - 5.1 [Performance Requirements](#51-performance-requirements)
   - 5.2 [Security Requirements](#52-security-requirements)
   - 5.3 [Reliability Requirements](#53-reliability-requirements)
   - 5.4 [Usability Requirements](#54-usability-requirements)
   - 5.5 [Maintainability Requirements](#55-maintainability-requirements)
6. [System Architecture and Design](#6-system-architecture-and-design)
   - 6.1 [Architectural Overview](#61-architectural-overview)
   - 6.2 [Technology Stack](#62-technology-stack)
   - 6.3 [Design Patterns](#63-design-patterns)
7. [Database Design](#7-database-design)
   - 7.1 [Users Table](#71-users-table)
   - 7.2 [Toys Table](#72-toys-table)
   - 7.3 [Orders Table](#73-orders-table)
   - 7.4 [Categories Table](#74-categories-table)
   - 7.5 [Carts Table](#75-carts-table)
   - 7.6 [Reports Table](#76-reports-table)
8. [Software Construction Principles Mapping](#8-software-construction-principles-mapping)
9. [Use Case Diagram (Description)](#9-use-case-diagram-description)
10. [Project Timeline and Deliverables](#10-project-timeline-and-deliverables)
11. [Appendix](#11-appendix)

---

## 1. INTRODUCTION

### 1.1 Purpose

The purpose of this Software Requirements Specification (SRS) is to fully describe the functional, non-functional, technical, and design requirements for the Wonderland Toystore Web Application. This document will:

- Provide a clear blueprint for development
- Avoid confusion or rework during implementation
- Define all modules, logic flows, pages, events, and architecture
- Serve as a reference for both frontend and backend teams
- Fulfill the documentation requirement for the Software Construction course

### 1.2 Scope

The system is a web-based e-commerce platform designed to help a local toy store digitize inventory management, process customer orders, and expand online presence using Object-Oriented (OO) principles.

**The system provides:**

- Comprehensive inventory management with category-specific attributes for toys (e.g., electronic, plush, board games)
- Secure order processing including browsing, cart management, and checkout
- Role-based user authentication for customers and admins
- Basic reporting and analytics for sales and stock levels
- Intuitive navigation with input validation and error handling

### 1.3 Definitions, Acronyms, and Abbreviations

| Term | Definition |
|------|------------|
| **OO** | Object-Oriented: Programming paradigm emphasizing objects and classes |
| **GUI** | Graphical User Interface: Visual interface for user interaction |
| **API** | Application Programming Interface: Interface for software communication |
| **SRS** | Software Requirements Specification: Comprehensive description of software requirements |
| **JWT** | JSON Web Token: Compact token format for secure authentication |
| **CRUD** | Create, Read, Update, Delete: Basic database operations |
| **REST** | Representational State Transfer: Architectural style for web services |
| **HTTPS** | Hypertext Transfer Protocol Secure: Secure version of HTTP |
| **PII** | Personally Identifiable Information: Sensitive user data like addresses |

### 1.4 Intended Audience

This document is intended for:

- Course instructor and evaluator who will assess the project
- Development team including frontend and backend developers
- Quality assurance and testing personnel
- Store stakeholders reviewing project requirements
- Future maintainers of the system

---

## 2. OVERALL DESCRIPTION

### 2.1 Product Perspective

This system acts as a complete digital transformation tool for Wonderland Toystore, providing comprehensive e-commerce capabilities. It is an independent web-based application that integrates with external services through APIs for email notifications.

**Three-Tier Architecture:**

- **Frontend Layer:** React.js for user interface and interactive components
- **Backend Layer:** Java Spring Boot for business logic, API routing, and OO operations
- **Data Layer:** MySQL for persistent storage of all application data

### 2.2 User Classes and Characteristics

#### Customer (Primary User)
- **Description:** Primary end-user who browses, purchases toys, and manages orders
- **Required Skills:** Basic computer and web browsing abilities

#### Admin (System Administrator)
- **Description:** Store staff who manage inventory, orders, and reports
- **Required Skills:** Moderate technical knowledge

#### Guest User
- **Description:** Casual visitors viewing products without authentication
- **Required Skills:** None

### 2.3 Design and Implementation Constraints

- Stable internet connection required for real-time features
- Database must support concurrent transactions for multiple users
- File upload size limited to 5MB for toy images
- Processing time for order confirmations may vary from 1-3 seconds
- Browser must support modern JavaScript ES6+ features
- System must comply with data privacy regulations
- Adhere to OO principles: abstraction, encapsulation, low coupling, high cohesion

### 2.4 Assumptions and Dependencies

- Users have access to modern web browsers with JavaScript enabled
- Store provides initial toy data in CSV format
- External email services remain available
- Internet connectivity is available for accessing the application
- Users have basic computer literacy

---

## 3. SYSTEM FEATURES (FUNCTIONAL REQUIREMENTS)

### 3.1 Inventory Management Module

#### 3.1.1 Description

The Inventory Management Module provides robust toy stock management using OO abstraction for categories (e.g., ElectronicToy subclass with voltage attribute). This is a high-priority critical module implementing CRUD operations and real-time tracking.

#### 3.1.2 Functional Requirements

| ID | Priority | Requirement |
|----|----------|-------------|
| **FR1.1** | HIGH | Admin shall add toys with details: name, category, price, stock quantity, and category-specific attributes (e.g., battery life for electronics) |
| **FR1.2** | HIGH | System shall validate inputs (e.g., price >0, stock >=0) and display warnings for invalid data |
| **FR1.3** | HIGH | Admin shall update toy details including stock levels with automatic low-stock alerts if <10 |
| **FR1.4** | MEDIUM | Admin shall delete toys with confirmation, preventing deletion if in active orders |
| **FR1.5** | MEDIUM | System shall support image uploads for toys (max 5MB, JPG/PNG) |
| **FR1.6** | LOW | Admin shall search inventory by name, category, or stock level |
| **FR1.7** | LOW | System shall export inventory list as CSV |

### 3.2 Order Processing Module

#### 3.2.1 Description

Critical high-priority module enabling seamless customer shopping experience from browsing to checkout. Features include dynamic product views, session-based carts, and order confirmation emails.

#### 3.2.2 Functional Requirements

| ID | Priority | Requirement |
|----|----------|-------------|
| **FR2.1** | HIGH | Customer shall search/filter toys by keyword, category, or price range with pagination (10 items/page) |
| **FR2.2** | HIGH | System shall display toy details with dynamic attributes (e.g., size for plush toys via polymorphism) |
| **FR2.3** | HIGH | Customer shall add/remove items to/from cart with quantity adjustments, validating stock availability |
| **FR2.4** | HIGH | System shall process checkout: collect shipping/billing info, simulate payment, decrement inventory, and send confirmation email |
| **FR2.5** | MEDIUM | Guest users shall view products but require login for cart persistence |
| **FR2.6** | MEDIUM | System shall handle out-of-stock errors with pop-up warnings and cart removal |
| **FR2.7** | LOW | Customer shall view order history post-login |
| **FR2.8** | LOW | System shall generate digital receipts as PDF |

### 3.3 User Management Module

#### 3.3.1 Description

Supports secure registration, login, and role-based access control. Medium-priority module using JWT for sessions.

#### 3.3.2 Functional Requirements

| ID | Priority | Requirement |
|----|----------|-------------|
| **FR3.1** | MEDIUM | User shall register with email, password (min 8 chars, strength validation), and basic profile |
| **FR3.2** | MEDIUM | System shall authenticate login and issue JWT token for 24-hour session |
| **FR3.3** | HIGH | System shall enforce role-based access (admin for inventory, customer for orders) |
| **FR3.4** | MEDIUM | User shall update profile (name, address) and change password via secure flow |
| **FR3.5** | LOW | System shall implement 'Forgot Password' with email reset link |
| **FR3.6** | LOW | Admin shall view/manage user accounts (deactivate if needed) |
| **FR3.7** | LOW | System shall auto-logout after 30 minutes inactivity |

### 3.4 Reporting and Analytics Module

#### 3.4.1 Description

Medium-priority module providing admin insights into sales and inventory via charts and summaries.

#### 3.4.2 Functional Requirements

| ID | Priority | Requirement |
|----|----------|-------------|
| **FR4.1** | MEDIUM | Admin shall generate sales reports by date range (total orders, revenue) |
| **FR4.2** | MEDIUM | System shall display low-stock alerts on dashboard with notifications |
| **FR4.3** | LOW | Reports shall include pie charts for sales by category using Chart.js |
| **FR4.4** | LOW | Admin shall export reports as PDF/CSV |
| **FR4.5** | LOW | System shall track top-selling toys with bar graphs |

---

## 4. EXTERNAL INTERFACE REQUIREMENTS

### 4.1 User Interface Requirements

The user interface consists of eight primary pages designed following modern web design principles with emphasis on usability, responsiveness, and visual clarity. All pages utilize React components with Tailwind CSS styling and Chart.js for data visualization.

#### Landing Page
- Hero section with store tagline and featured toys
- Category highlights with images
- Search bar and quick links to categories
- Call-to-action for Login/Register
- Footer with contact and policies

#### Login/Register Page
- Form fields: email, password with validation
- Toggle for show/hide password
- Links to forgot password and switch forms
- Success redirect to dashboard

#### Dashboard (Customer)
- Welcome with personalized recommendations
- Cart summary widget
- Recent orders list
- Quick search and category navigation

#### Product Catalog Page
- Grid of toy cards with images, prices, add-to-cart
- Filters: category, price slider
- Pagination and sort options

#### Product Detail Page
- Large image gallery
- Dynamic attributes display
- Add-to-cart with quantity selector
- Related products section

#### Cart/Checkout Page
- Item list with totals
- Shipping/billing forms with validation
- Payment simulation button
- Order summary and confirmation

#### Promotions Page
- Carousel of active codes with details (e.g., "TOY20: 20% off electronics – Expires Dec 15")
- Input field for applying codes with real-time validation preview (e.g., "Savings: $5.00")
- Admin view: Form to create/edit codes (dropdown for category, date picker for expiry)
- Usage stats badges (e.g., "Used 45/100 times")
- Link to cart: "Apply Now" button with auto-redirect (high cohesion in PromoComponent)

#### Loyalty Program Page
- Personalized dashboard showing points earned from purchases (e.g., 1 point per $10 spent)
- Tier badges (Bronze/Silver/Gold) with unlockable perks like exclusive discounts
- Redeem points modal with toy options filtered by points cost
- Progress bar toward next tier with motivational messages
- Integration with cart: Auto-apply loyalty discounts (encapsulated in LoyaltyService)

#### Admin Dashboard
- Inventory overview cards (total toys, low stock)
- Recent orders table
- Quick add toy form
- Navigation to reports

#### AI Insights Page
- Interactive charts predicting sales trends (e.g., line graph for category demand using simulated ML)
- Heatmap of popular toys by time/day with drill-down filters
- Admin-only AI suggestions (e.g., "Restock plush toys: 30% demand spike predicted")
- Exportable insights as PDF with visual summaries
- Real-time updates via WebSockets for dynamic data (low coupling via InsightsObserver)

#### Inventory Management Page
- Table of toys with search/sort
- Add/Edit/Delete modals
- Image upload and attribute fields

#### Supplier Integration Page
- Table of suppliers with reorder history and contact details
- Auto-generated purchase orders from low-stock alerts (bulk select and email template)
- Integration simulation with external API (e.g., mock CSV import for new stock)
- Cost comparison calculator for suppliers per toy category
- Audit log of reorders with status tracking (high cohesion in SupplierModule)

#### Orders Management Page
- Orders table with status filters
- View details and update status

#### UI Technologies
- React.js 18+
- Tailwind CSS
- Chart.js with react-chartjs-2
- Lucide React (icons)
- React Hook Form (validation)
- Axios (API calls)
- React Router v6 (navigation)

### 4.2 API Interface Requirements

The system exposes RESTful API endpoints following industry best practices. All endpoints except authentication require JWT token in Authorization header: `Bearer <token>`. API responses use JSON format.

#### Authentication APIs (`/api/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/register` | Register new user | Public |
| POST | `/login` | Authenticate and return JWT | Public |
| POST | `/logout` | Invalidate session | Protected |
| GET | `/me` | Get user details | Protected |
| POST | `/forgot-password` | Send reset email | Public |

#### Inventory APIs (`/api/inventory`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Retrieve all toys | Protected |
| POST | `/` | Create new toy | Admin |
| GET | `/:id` | Get toy by ID | Protected |
| PUT | `/:id` | Update toy | Admin |
| DELETE | `/:id` | Delete toy | Admin |
| POST | `/:id/upload-image` | Upload image | Admin |

#### Order APIs (`/api/orders`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get user orders | Protected |
| POST | `/` | Process order from cart | Protected |
| GET | `/:id` | Get order details | Protected |
| PUT | `/:id/status` | Update order status | Admin |

#### Cart APIs (`/api/cart`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get cart items | Protected |
| POST | `/add` | Add item to cart | Protected |
| PUT | `/:id` | Update quantity | Protected |
| DELETE | `/:id` | Remove item | Protected |

#### Reporting APIs (`/api/reports`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/sales` | Get sales summary | Admin |
| GET | `/low-stock` | Get low stock alerts | Admin |
| GET | `/export` | Export report as CSV | Admin |

#### 4.2.3 Discounts & Promo Codes

**Description:** Medium-priority module for admin-created promotional codes (e.g., % off, free shipping) with validation at checkout. Uses encapsulation in PromoCode class for secure handling (e.g., usage limits, expiry).

**Functional Requirements:**

| ID | Priority | Requirement |
|----|----------|-------------|
| **FR-2.5** | MEDIUM | Admin shall create promo codes via dashboard (fields: code, discount %, category filter, expiry date, max uses) |
| **FR-2.6** | HIGH | System shall validate codes at checkout (apply discount if valid, show error if expired/used up; low coupling via PromoValidator service) |
| **FR-2.7** | MEDIUM | Track code redemptions in orders DB for reporting (e.g., aggregate savings in analytics) |
| **FR-2.8** | LOW | Auto-generate seasonal codes (e.g., "HOLIDAY10" for board games) via cron job simulation |

---

## 5. NON-FUNCTIONAL REQUIREMENTS

### 5.1 Performance Requirements

- Page loads within 2 seconds under normal conditions
- Search queries return in <1 second
- Checkout completes in <3 seconds
- Supports 100 concurrent users without degradation
- Database queries <200ms for 95% requests
- Image uploads (5MB) complete in <20 seconds

### 5.2 Security Requirements

- Passwords hashed with BCrypt (12+ rounds)
- JWT expiration: 24 hours
- All APIs validate JWT except public routes
- SQL injection prevention via parameterized queries
- Uploaded images validated for type/size
- Rate limiting: 5 attempts/min per IP on auth
- HTTPS enforced in production
- Sessions expire after 30 min inactivity
- PII encrypted in transit/storage
- CORS restricting unauthorized domains

### 5.3 Reliability Requirements

- Daily database backups with 7-day retention
- Retry failed email sends (max 3 attempts)
- Graceful error handling with user notifications
- 99% uptime (max 4 hours downtime/month)
- Error logging to persistent storage
- Auto-restart on crashes within 2 minutes
- Data integrity via constraints/foreign keys

### 5.4 Usability Requirements

- Responsive for desktop (1024px+), tablet (768px+), mobile (375px+)
- New users complete purchase in <5 minutes
- Clear error messages with fixes
- Visual feedback on interactions
- Max 3 clicks to any feature
- Inline form validation
- Keyboard navigation for accessibility
- Loading indicators shown
- WCAG 2.1 AA color contrast (4.5:1)
- Touch-friendly buttons (min 44x44px)

### 5.5 Maintainability Requirements

- Modular OO code (single responsibility)
- Frontend: Components/services separated
- Backend: Controllers/services/DAO layers
- Comments on complex logic
- Consistent style via ESLint/Prettier
- Schema migrations versioned
- Env vars for configs
- API docs with examples (Swagger)
- Unit tests: 80% coverage
- Logging: error/warn/info levels

---

## 6. SYSTEM ARCHITECTURE AND DESIGN

### 6.1 Architectural Overview

The system implements a three-tier architecture for separation of concerns and scalability.

#### Architecture Layers:

**Presentation Layer (React.js):**
- UI components communicate via REST APIs
- State via Context API
- Event handlers for interactions

**Application Layer (Java Spring Boot):**
- Business logic, OO classes (e.g., abstract Toy)
- API routing
- JWT middleware

**Data Layer (MySQL):**
- Normalized relational storage
- Constraints/indexes for integrity/performance

### 6.2 Technology Stack

#### Frontend Technologies:
- **React.js 18+** - UI framework
- **React Router v6** - Routing
- **Axios** - API client
- **Tailwind CSS 3.x** - Styling
- **Chart.js** - Visualization
- **React Hook Form** - Validation
- **Lucide React** - Icons

#### Backend Technologies:
- **Java 17+** - Language
- **Spring Boot** - Framework
- **Spring Security (JWT)** - Auth
- **BCrypt** - Hashing
- **Spring Data JPA** - ORM
- **Spring Mail** - Emails
- **MySQL Driver** - DB access

#### Database:
- **MySQL 8.0+** - Relational DB

#### External Services:
- **SMTP (e.g., Gmail)** - Emails

### 6.3 Design Patterns

This section maps key patterns to ensure low coupling/high cohesion.

| Pattern | Usage | Principle Tied To |
|---------|-------|-------------------|
| **Factory Pattern** | Used in InventoryService for creating category-specific Toy instances (e.g., ElectronicToyFactory) | Abstraction |
| **Observer Pattern** | For real-time alerts (e.g., StockObserver notifies on low stock) | Modularization |
| **Strategy Pattern** | For payment simulations or recommendations (extensible algorithms) | Abstraction |

---

## 7. DATABASE DESIGN

The database uses a relational schema in 3NF to minimize redundancy and ensure integrity. Five core tables.

### 7.1 Users Table

**Purpose:** Stores user accounts

**Columns:**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `user_id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique ID |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL | Login email |
| `password` | VARCHAR(255) | NOT NULL | Hashed password |
| `name` | VARCHAR(255) | NULL | Full name |
| `address` | TEXT | NULL | Shipping address |
| `role` | ENUM('customer', 'admin') | DEFAULT 'customer' | User role |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Account creation time |
| `updated_at` | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP | Last update time |

### 7.2 Toys Table

**Purpose:** Stores toy inventory with polymorphic attributes

**Columns:**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `toy_id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique ID |
| `category_id` | INT | FOREIGN KEY → categories.category_id | Category |
| `name` | VARCHAR(255) | NOT NULL | Toy name |
| `price` | DECIMAL(10,2) | NOT NULL | Price |
| `stock` | INT | DEFAULT 0 | Quantity |
| `attributes` | JSON | NULL | Category-specific (e.g., {"voltage": "9V"}) |
| `image_url` | VARCHAR(500) | NULL | Image path |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Creation time |

### 7.3 Orders Table

**Purpose:** Manages customer orders

**Columns:**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `order_id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique ID |
| `user_id` | INT | FOREIGN KEY → users.user_id | Customer |
| `total_amount` | DECIMAL(10,2) | NOT NULL | Total price |
| `status` | ENUM('pending', 'shipped', 'delivered') | DEFAULT 'pending' | Status |
| `shipping_address` | TEXT | NOT NULL | Delivery address |
| `created_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Order time |

### 7.4 Categories Table

**Purpose:** Defines toy categories

**Columns:**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `category_id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique ID |
| `name` | VARCHAR(100) | NOT NULL | e.g., "Electronic" |
| `description` | TEXT | NULL | Category description |

### 7.5 Carts Table

**Purpose:** Session-based carts

**Columns:**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `cart_id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique ID |
| `user_id` | INT | FOREIGN KEY → users.user_id | Owner |
| `toy_id` | INT | FOREIGN KEY → toys.toy_id | Item |
| `quantity` | INT | DEFAULT 1 | Quantity |
| `added_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Added time |

### 7.6 Reports Table

**Purpose:** Stores generated reports

**Columns:**

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `report_id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique ID |
| `admin_id` | INT | FOREIGN KEY → users.user_id | Generator |
| `type` | ENUM('sales', 'stock') | NOT NULL | Type |
| `data` | JSON | NOT NULL | Report content |
| `generated_at` | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Generation time |

---

## 8. SOFTWARE CONSTRUCTION PRINCIPLES MAPPING

This project demonstrates application of Software Construction principles through OO design and modular architecture.

### Abstraction & Modularization

**Implementation Location:** Core OO classes and modules

**Specific Examples:**
- Abstract Toy class with subclasses (ElectronicToy, PlushToy)
- Modular services: InventoryService, OrderService

### Encapsulation

**Implementation Location:** Class designs

**Specific Examples:**
- Private fields (e.g., stock in Toy) with getters/setters
- Protected methods for subclass access

### Low Coupling

**Implementation Location:** Dependency injection

**Specific Examples:**
- Interfaces (e.g., InventoryRepository) injected via Spring
- No direct class dependencies; use facades

### High Cohesion

**Implementation Location:** Single-responsibility classes

**Specific Examples:**
- OrderService handles only order logic
- Validation focused in separate Validator class

### Prototypes

- **Low-Fidelity:** Wireframes via Balsamiq for flows
- **High-Fidelity:** Interactive Figma mockups

---

## 9. USE CASE DIAGRAM (DESCRIPTION)

### System Actors:
- **Customer** - Browses/purchases toys
- **Admin** - Manages inventory/orders
- **Guest** - Views products
- **Email Service** - Sends confirmations

### Primary Use Cases:
- **Manage Inventory** (Add/Update/Delete Toys)
- **Process Orders** (Browse, Cart, Checkout)
- **Authenticate User** (Register/Login)
- **Generate Reports** (Sales/Stock Summaries)

---

## 10. PROJECT TIMELINE AND DELIVERABLES

Four-week timeline with milestones.

### Week 1: Foundation & Setup (Days 1-7)
- Env setup: Repos, Spring Boot/React, DB
- Auth: JWT APIs, login pages
- Basic UI: Layout, routing
- **Deliverable:** Auth system, DB schema

### Week 2: Core Features (Days 8-14)
- Inventory: CRUD APIs/UI
- Orders: Cart/checkout flows
- Dashboard skeletons
- **Deliverable:** Inventory/orders functional

### Week 3: Advanced Features (Days 15-21)
- Reporting: Analytics/charts
- Validation/error handling
- Email integration
- **Deliverable:** Full features, prototypes

### Week 4: Polish & Evaluation (Days 22-28)
- Testing: Unit/integration
- OO principle demo
- Report/presentation prep
- **Deliverable:** Deployed app, final report

---

## 11. APPENDIX

### Tools and Software:
- **IDE:** IntelliJ/VS Code
- **DB:** MySQL Workbench
- **API Testing:** Postman
- **Version Control:** Git/GitHub
- **Design:** Figma
- **Deployment:** AWS/Heroku

### Key Libraries:

**Frontend:**
- Axios
- Chart.js
- Tailwind
- React Hook Form

**Backend:**
- Spring Boot
- Spring Security
- JPA
- Mail

---

## DOCUMENT APPROVAL

This Software Requirements Specification has been reviewed and approved by:

**Project Lead:** ________________________ Date: _______________

**Technical Lead:** ________________________ Date: _______________

**Course Instructor:** ________________________ Date: _______________

---

**End of Document**
