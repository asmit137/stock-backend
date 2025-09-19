# 📌 Stock Rewards Backend  

[![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=node.js)](https://nodejs.org/)  
[![Express.js](https://img.shields.io/badge/Express.js-Backend-lightgrey?logo=express)](https://expressjs.com/)  
[![MySQL](https://img.shields.io/badge/MySQL-Database-blue?logo=mysql)](https://www.mysql.com/)  

Stock Rewards Backend is a system for **rewarding users with real stock shares** (like Reliance, TCS, Infosys).  
It tracks rewards, INR valuations, and portfolio statistics with APIs built in **Express.js** and **MySQL**.  

---

## 🚀 Features
- 🎁 Reward users with stock shares  
- 📊 Track today’s rewards and portfolio stats  
- 💰 INR valuation of holdings (mocked price service)  
- ⏳ Historical reward values (excluding today)  
- 🛡️ Prevents duplicate rewards per day per stock  

---

## ⚡ Tech Stack
- **Backend**: Node.js, Express.js  
- **Database**: MySQL  
- **Mock Service**: Randomized stock price service  

---

## 📂 Folder Structure
```
stock-rewards-backend/
├── config/
│   └── db.js               # MySQL connection setup
├── routes/
│   └── stockRouter.js      # API routes
├── services/
│   └── priceService.js     # Mock/real stock price fetcher
├── server.js               # Entry point
└── package.json
```

---

## 🛠️ Setup & Run

### 1️⃣ Clone Repository
```bash
git clone https://github.com/asmit137/stock-rewards-backend.git
cd stock-rewards-backend
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Setup MySQL Database
```sql
CREATE DATABASE stock_rewards;

USE stock_rewards;

CREATE TABLE rewards (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    stock_symbol VARCHAR(10) NOT NULL,
    quantity NUMERIC(18,6) NOT NULL,
    reward_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, stock_symbol, DATE(reward_time))
);
```

### 4️⃣ Run Server
```bash
npm run dev
```

Server runs on: **http://localhost:5000**

---

## 🔑 API Endpoints

### ✅ Health Check  
**GET** `/api/test`  
```json
{ "message": "API is working 🚀" }
```

---

### 🎁 Add Reward  
**POST** `/api/reward`  
```json
{
  "userId": 101,
  "stockSymbol": "TCS",
  "quantity": 2
}
```
- ✅ Success: `{ "message": "Reward added successfully" }`  
- ❌ Duplicate: `{ "error": "Reward already exists for today" }`  

---

### 📅 Get Today’s Stocks  
**GET** `/api/today-stocks/:userId`  
```json
[
  { "stock": "TCS", "quantity": 2, "inrValue": 7450.25 }
]
```

---

### 📜 Get Historical INR Value  
**GET** `/api/historical-inr/:userId`  
```json
[
  { "day": "2025-09-18", "stock": "RELIANCE", "quantity": 3, "inrValue": 8450.50 },
  { "day": "2025-09-17", "stock": "TCS", "quantity": 1, "inrValue": 3725.10 }
]
```

---

### 📊 Get Stats  
**GET** `/api/stats/:userId`  
```json
{
  "todayShares": { "TCS": 2, "RELIANCE": 1 },
  "portfolioValue": 15230.75
}
```

---

### 🧾 Get Portfolio (Bonus)  
**GET** `/api/portfolio/:userId`  
```json
[
  { "stock": "TCS", "totalQuantity": 5, "currentValue": 18250.55 },
  { "stock": "RELIANCE", "totalQuantity": 3, "currentValue": 9600.30 }
]
```

---

## 🧪 Testing Data
Insert sample rewards:
```sql
INSERT INTO rewards (user_id, stock_symbol, quantity, reward_time)
VALUES (101, 'RELIANCE', 3, NOW() - INTERVAL 1 DAY);

INSERT INTO rewards (user_id, stock_symbol, quantity, reward_time)
VALUES (101, 'TCS', 2, NOW());
```
 

---

## 👨‍💻 Author
Developed by **Asmit Gawande** ✨  
