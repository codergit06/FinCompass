const pool = require('./db');
const bcrypt = require('bcryptjs');

const initDB = async () => {
  try {
    console.log('Dropping existing tables to re-seed...');
    await pool.query('DROP TABLE IF EXISTS transactions CASCADE');
    await pool.query('DROP TABLE IF EXISTS goals CASCADE');
    await pool.query('DROP TABLE IF EXISTS users CASCADE');

    console.log('Initializing database tables...');
    
    // Note: column names unquoted to be created as lowercase strings by Postgres
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(100) UNIQUE,
        password VARCHAR(255),
        name VARCHAR(100),
        role VARCHAR(50) DEFAULT 'viewer',
        incometype VARCHAR(50) DEFAULT 'employee',
        monthlyincome NUMERIC,
        annualctc NUMERIC
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS transactions (
        id SERIAL PRIMARY KEY,
        "userId" INTEGER REFERENCES users(id),
        date DATE,
        amount NUMERIC,
        category VARCHAR(100),
        type VARCHAR(50) CHECK (type IN ('income', 'expense')),
        description TEXT
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS goals (
        id SERIAL PRIMARY KEY,
        "userId" INTEGER REFERENCES users(id),
        "goalName" VARCHAR(100),
        "targetAmount" NUMERIC,
        "targetDate" DATE,
        priority VARCHAR(50),
        "isCompleted" BOOLEAN DEFAULT false
      );
    `);

    console.log('Seeding Mock Data into Tables...');
    const adminHash = await bcrypt.hash('password123', 10);
    const viewerHash = await bcrypt.hash('viewer123', 10);

    // Seed User Profiles
    await pool.query(`
      INSERT INTO users (id, email, password, name, role, incometype, monthlyincome, annualctc)
      VALUES (1, 'admin@fincompass.com', $1, 'Admin User', 'admin', 'employee', 125000, 1800000);
    `, [adminHash]);

    await pool.query(`
      INSERT INTO users (id, email, password, name, role, incometype, monthlyincome, annualctc)
      VALUES (2, 'viewer@fincompass.com', $1, 'Viewer User', 'viewer', 'employee', 50000, 800000);
    `, [viewerHash]);

    // Seed Transactions
    const transactions = [
      { date: '2026-04-01', amount: 125000, category: 'Salary', type: 'income', description: 'Monthly Salary - April' },
      { date: '2026-04-02', amount: 15000, category: 'Rent', type: 'expense', description: 'Monthly Rent Payment' },
      { date: '2026-04-03', amount: 4500, category: 'Groceries', type: 'expense', description: 'Weekly Groceries - BigBasket' },
      { date: '2026-03-28', amount: 8000, category: 'Dining', type: 'expense', description: 'Team Dinner - The Grand' },
      { date: '2026-03-25', amount: 2500, category: 'Transport', type: 'expense', description: 'Uber rides this week' },
      { date: '2026-03-20', amount: 12000, category: 'Shopping', type: 'expense', description: 'New Running Shoes - Nike' },
      { date: '2026-03-18', amount: 35000, category: 'Freelance', type: 'income', description: 'UI Design Project Payment' },
      { date: '2026-03-15', amount: 3000, category: 'Utilities', type: 'expense', description: 'Electricity & Water Bill' },
      { date: '2026-03-12', amount: 6500, category: 'Health', type: 'expense', description: 'Annual Health Checkup' },
      { date: '2026-03-10', amount: 1500, category: 'Entertainment', type: 'expense', description: 'Netflix + Spotify Subscription' },
      { date: '2026-03-08', amount: 125000, category: 'Salary', type: 'income', description: 'Monthly Salary - March' },
      { date: '2026-03-05', amount: 20000, category: 'Investment', type: 'expense', description: 'SIP - Mutual Fund' },
      { date: '2026-02-28', amount: 9000, category: 'Shopping', type: 'expense', description: 'Winter Jacket - Zara' },
      { date: '2026-02-25', amount: 15000, category: 'Rent', type: 'expense', description: 'Monthly Rent Payment' },
      { date: '2026-02-20', amount: 125000, category: 'Salary', type: 'income', description: 'Monthly Salary - February' },
      { date: '2026-04-02', amount: 7500, category: 'Education', type: 'expense', description: 'Online Course - Advanced React' },
    ];

    for (let tx of transactions) {
      await pool.query(
        'INSERT INTO transactions ("userId", date, amount, category, type, description) VALUES ($1, $2, $3, $4, $5, $6)',
        [1, tx.date, tx.amount, tx.category, tx.type, tx.description]
      );
    }

    // Seed Goals
    const goals = [
      { title: 'MacBook Pro M4', targetAmount: 250000, deadline: '2026-06-01', completed: false, category: 'Tech' },
      { title: 'Goa Vacation', targetAmount: 60000, deadline: '2026-05-15', completed: true, category: 'Travel' },
      { title: 'Emergency Fund', targetAmount: 500000, deadline: '2026-12-31', completed: false, category: 'Savings' },
      { title: 'Home Gym Setup', targetAmount: 80000, deadline: '2026-08-01', completed: false, category: 'Fitness' },
    ];

    for (let g of goals) {
      await pool.query(
        'INSERT INTO goals ("userId", "goalName", "targetAmount", "targetDate", priority, "isCompleted") VALUES ($1, $2, $3, $4, $5, $6)',
        [1, g.title, g.targetAmount, g.deadline, g.category, g.completed]
      );
    }

    console.log('Database tables re-initialized and seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
};

initDB();
