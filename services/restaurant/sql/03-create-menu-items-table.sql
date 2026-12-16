USE restaurant_db;

CREATE TABLE IF NOT EXISTS menu_items (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  restaurantId INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT NULL,
  image VARCHAR(500) NULL,
  price INT NOT NULL,
  isAvailable BOOLEAN NOT NULL DEFAULT TRUE,
  status BOOLEAN NOT NULL DEFAULT TRUE,
  createdAt DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  updatedAt DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  INDEX idx_menu_items_restaurant (restaurantId),
  CONSTRAINT fk_menu_items_restaurant FOREIGN KEY (restaurantId) REFERENCES restaurants (id)
);

DESCRIBE menu_items;
