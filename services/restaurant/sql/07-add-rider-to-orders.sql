USE restaurant_db;

ALTER TABLE orders
  ADD COLUMN riderUserId INT NULL AFTER paymentStatus,
  ADD COLUMN riderPhone VARCHAR(15) NULL AFTER riderUserId,
  ADD INDEX idx_orders_rider (riderUserId);

DESCRIBE orders;
