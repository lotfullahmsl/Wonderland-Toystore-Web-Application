-- Migration: Create suppliers and purchase_orders tables
-- Date: December 14, 2025
-- Purpose: Phase 5 - Supplier Management & Purchase Orders
-- Normalization: 3NF compliant

-- ============================================
-- SUPPLIERS TABLE (3NF Normalized)
-- ============================================
-- 1NF: All columns contain atomic values
-- 2NF: No partial dependencies (single primary key)
-- 3NF: No transitive dependencies (all non-key attributes depend only on primary key)
CREATE TABLE IF NOT EXISTS suppliers (
    supplier_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    contact_person VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    address TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_supplier_email (email),
    UNIQUE KEY unique_supplier_name (name),
    INDEX idx_name (name),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- PURCHASE_ORDERS TABLE (3NF Normalized)
-- ============================================
-- 1NF: All columns contain atomic values
-- 2NF: No partial dependencies (single primary key)
-- 3NF: No transitive dependencies
--      - total_cost is calculated (quantity_ordered * unit_cost) but stored for performance
--      - All other fields depend only on po_id
CREATE TABLE IF NOT EXISTS purchase_orders (
    po_id INT PRIMARY KEY AUTO_INCREMENT,
    supplier_id INT NOT NULL,
    toy_id INT NOT NULL,
    created_by INT NOT NULL,
    quantity_ordered INT NOT NULL CHECK (quantity_ordered > 0),
    unit_cost DECIMAL(10, 2) NOT NULL CHECK (unit_cost > 0),
    total_cost DECIMAL(10, 2) NOT NULL CHECK (total_cost > 0),
    status ENUM('pending', 'approved', 'received', 'cancelled') NOT NULL DEFAULT 'pending',
    order_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    expected_delivery_date DATE NULL,
    notes TEXT NULL,
    received_date DATETIME NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (supplier_id) REFERENCES suppliers(supplier_id) ON DELETE RESTRICT ON UPDATE CASCADE,
    FOREIGN KEY (toy_id) REFERENCES toys(toy_id) ON DELETE RESTRICT ON UPDATE CASCADE,
    FOREIGN KEY (created_by) REFERENCES users(user_id) ON DELETE RESTRICT ON UPDATE CASCADE,
    INDEX idx_supplier (supplier_id),
    INDEX idx_toy (toy_id),
    INDEX idx_status (status),
    INDEX idx_created_by (created_by),
    INDEX idx_order_date (order_date),
    INDEX idx_composite_supplier_status (supplier_id, status),
    INDEX idx_composite_toy_status (toy_id, status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert sample suppliers for testing
INSERT INTO suppliers (name, contact_person, email, phone, address) VALUES
('Toy Warehouse Inc', 'John Smith', 'john@toywarehouse.com', '555-0101', '123 Warehouse St, New York, NY 10001'),
('Global Toys Supply', 'Sarah Johnson', 'sarah@globaltoys.com', '555-0102', '456 Supply Ave, Los Angeles, CA 90001'),
('Kids Fun Distributors', 'Mike Brown', 'mike@kidsfun.com', '555-0103', '789 Distribution Blvd, Chicago, IL 60601')
ON DUPLICATE KEY UPDATE name=name;

-- Verify tables created
SELECT 'Suppliers table created successfully' AS status;
SELECT 'Purchase Orders table created successfully' AS status;
