CREATE USER IF NOT EXISTS 'tomato'@'localhost' IDENTIFIED BY 'f5e7afd17dc58b6f68713a67';
ALTER USER 'tomato'@'localhost' IDENTIFIED BY 'f5e7afd17dc58b6f68713a67';

SELECT user, host FROM mysql.user WHERE user = 'tomato';
