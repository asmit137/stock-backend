CREATE DATABASE IF NOT EXISTS stocky;
USE stock;


CREATE TABLE rewards (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  stock_symbol VARCHAR(20) NOT NULL,
  quantity NUMERIC(18,6) NOT NULL,
  reward_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE ledger (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  stock_symbol VARCHAR(20),
  quantity NUMERIC(18,6),
  inr_amount NUMERIC(18,4),
  fee_type VARCHAR(50),
  entry_type ENUM('debit', 'credit'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
