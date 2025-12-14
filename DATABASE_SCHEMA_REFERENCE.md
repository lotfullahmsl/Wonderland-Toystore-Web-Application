# Database Schema Reference
## Wonderland Toystore - Complete Database Structure

**Source:** Resource.csv + Backend_Development_Phases.md  
**Last Updated:** December 13, 2025

---

## Users Table (Authentication & Profiles)

**Purpose:** Store user accounts for customers and admins

| Column | Type | Constraints | Required for Signup | Notes |
|--------|------|-------------|---------------------|-------|
| `user_id` | INT | PRIMARY KEY, AUTO_INCREMENT | ❌ Auto | System generated |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL | ✅ YES | Must be valid email format |
| `password` | VARCHAR(255) | NOT NULL | ✅ YES | Min 8 chars, hashed with BCrypt |
| `name` | VARCHAR(255) | NULL | ✅ YES | Full name of user |
| `address` | TEXT | NULL | ⚠️ OPTIONAL | Can be added later in profile |
| `role` | ENUM('customer', 'admin') | DEFAULT 'customer' | ❌ Auto | Always 'customer' for signup (admin created manually) |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | ❌ Auto | System generated |
| `updated_at` | DATETIME | ON UPDATE CURRENT_TIMESTAMP | ❌ Auto | System generated |

### Signup Form Requirements:
✅ **Required Fields:**
1. Full Name (name)
2. Email Address (email)
3. Password (password) - min 8 characters
4. Confirm Password (frontend validation only)

⚠️ **Optional Fields:**
1. Address (address) - can be added during checkout or profile update

❌ **System Fields (Not in Form):**
1. user_id - Auto-generated
2. role - Always set to 'customer' (admins cannot signup via public form)
3. created_at - Auto-generated timestamp
4. updated_at - Auto-generated timestamp

### Validation Rules:
- Email must be unique (check for duplicates)
- Email must be valid format
- Password must be at least 8 characters
- Password must contain: uppercase, lowercase, number (recommended)
- Name is required
- Role is always 'customer' for public signup
- Admin accounts must be created manually by existing admin

---

## All Database Tables Summary

### 1. **users** - User Accounts
- Stores customer and admin accounts
- Role-based access control
- Password hashed with BCrypt

### 2. **categories** - Toy Categories
- category_id, name, description
- Examples: Electronic, Plush, Board Games, Art & Crafts

### 3. **toys** - Toy Inventory
- toy_id, category_id, name, price, stock, attributes (JSON), image_url, created_at
- Polymorphic attributes for different toy types

### 4. **carts** - Shopping Carts
- cart_id, user_id, toy_id, quantity, added_at
- Session-based cart management

### 5. **orders** - Customer Orders
- order_id, user_id, total_amount, status, shipping_address, created_at
- Additional fields: subtotal, promo_discount, loyalty_discount, promo_code_used, loyalty_points_earned

### 6. **order_items** - Order Line Items
- order_item_id, order_id, toy_id, quantity, price_at_purchase
- Junction table for orders and toys

### 7. **reports** - Generated Reports
- report_id, admin_id, type, data (JSON), generated_at
- Stores sales and inventory reports

### 8. **promo_codes** - Promotional Codes
- promo_id, code, discount_percentage, category_id, expiry_date, max_uses, current_uses, created_at
- Discount codes for checkout

### 9. **loyalty_points** - Loyalty Program
- loyalty_id, user_id, total_points, points_earned, points_redeemed, tier, tier_updated_at, created_at, updated_at
- Tiers: Bronze, Silver, Gold

### 10. **suppliers** - Supplier Information
- supplier_id, name, contact_person, email, phone, address, created_at
- Supplier management for reordering

### 11. **purchase_orders** - Reorder Tracking
- po_id, supplier_id, toy_id, created_by, quantity_ordered, unit_cost, total_cost, status, order_date, expected_delivery_date, notes, created_at
- Auto-generated from low stock alerts

---

## Key Relationships

```
users (1) ----< (M) carts
users (1) ----< (M) orders
users (1) ----< (M) loyalty_points (1:1)
categories (1) ----< (M) toys
toys (1) ----< (M) carts
toys (1) ----< (M) order_items
orders (1) ----< (M) order_items
suppliers (1) ----< (M) purchase_orders
toys (1) ----< (M) purchase_orders
```

---

## Important Notes for Frontend Development

### User Registration:
- ✅ Only collect: name, email, password
- ❌ Do NOT allow role selection (always 'customer')
- ❌ Do NOT allow admin signup via public form
- ⚠️ Address is optional (can be added later)

### Admin Creation:
- Admins must be created manually by existing admin
- Or created directly in database
- Cannot be created through public signup form

### Password Security:
- Frontend: Validate strength (min 8 chars)
- Backend: Hash with BCrypt (12+ rounds)
- Never store plain text passwords

### Email Validation:
- Check format on frontend
- Check uniqueness on backend
- Send verification email (optional feature)

---

## API Endpoint for Registration

**POST** `/api/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Registration successful",
  "user": {
    "user_id": 123,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer",
    "created_at": "2025-12-13T10:30:00Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (Error - Duplicate Email):**
```json
{
  "success": false,
  "message": "Email already registered",
  "error": "DUPLICATE_EMAIL"
}
```

---

**End of Reference Document**
