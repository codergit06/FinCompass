# FinCompass Frontend

The modern React, Vite, and Zustand Web Application for the FinCompass platform.

## Technologies Used
- **Vite & React**: Fast build tool and component framework
- **Zustand**: Global state management
- **Tailwind CSS & ShadCN UI**: Utility-first CSS and beautiful radix-based UI components
- **Framer Motion**: Smooth micro-animations
- **Recharts**: Data visualization and charts
- **React Router**: Protected page-based routing

## Setup

1. **Install Dependencies**
   Run `npm install` inside the `frontend` directory.

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   The application will start on `http://localhost:5173`. Make sure the Node.js Backend is running simultaneously on port `5000` to feed the database information.

3. **Build for Production**
   ```bash
   npm run build
   ```

## Features
- **JWT Protected Routes**: Access is locked behind an authentication layer, ensuring data is tied securely to your session.
- **Dynamic Dashboard**: Summary cards, spending donuts, and trend charts derive accurate live data from REST APIs.
- **Transaction & Goal Management**: Create, update, and securely delete transactions and goals. Action confirmations via ShadCN alert dialogs.
- **Market Ticker**: Real-time mock data for Gold, Silver, and Bank FDs.

## Logging in
You can test the frontend by using the default seeded database credentials:
- **Admin Full Access**: `admin@fincompass.com` / `password123`
- **Viewer Isolation**: `viewer@fincompass.com` / `viewer123`
