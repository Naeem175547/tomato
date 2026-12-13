USE restaurant_db;

CREATE TABLE IF NOT EXISTS cart_items (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  restaurantId INT NOT NULL,
  menuItemId INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  status BOOLEAN NOT NULL DEFAULT TRUE,
  createdAt DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  updatedAt DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  UNIQUE KEY uq_cart_items_user_item (userId, menuItemId),
  INDEX idx_cart_items_user (userId),
  CONSTRAINT fk_cart_items_restaurant FOREIGN KEY (restaurantId) REFERENCES restaurants (id),
  CONSTRAINT fk_cart_items_menu_item FOREIGN KEY (menuItemId) REFERENCES menu_items (id)
);

DESCRIBE cart_items;
