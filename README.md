📦 Smart Inventory Management System

A full-stack inventory management system built using the MERN Stack with a modern React + Vite frontend.

Smart Inventory helps users manage products, track inventory, manage orders, and organize business data through a simple and responsive dashboard.

🚀 Features

- 🔐 User Registration & Login
- 📊 Interactive Dashboard
- 📦 Product Management
- ➕ Add New Products
- ✏️ Update Products
- 🗑️ Delete Products
- 🖼️ Product Image Upload
- ☁️ Cloudinary Image Storage
- 🛒 Order Management
- 📈 Inventory Tracking
- 🔒 Authentication
- 🗄️ MongoDB Database
- 📱 Responsive UI

🛠️ Technologies Used

Frontend

- React.js
- Vite
- JavaScript
- CSS
- Axios
- React Router

Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Cloudinary

📁 Project Structure

Smart-Inventory/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── assets/
│   ├── App.jsx
│   └── main.jsx
│
├── server/
│   ├── config/
│   ├── routes/
│   ├── models/
│   ├── controllers/
│   ├── middleware/
│   └── server.js
│
├── public/
├── package.json
├── vite.config.js
└── README.md

⚙️ Installation

1. Clone the repository

https://github.com/Arhamkhan12/smart-inventory.git

2. Go to the project folder

cd Smart-Inventory

3. Install frontend dependencies

npm install

4. Install backend dependencies

cd server
npm install

🔐 Environment Variables

Create a ".env" file inside the backend/server folder.

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

Never upload your ".env" file to GitHub.

Add this to ".gitignore":

.env
node_modules/

▶️ Running the Project

Start Backend

cd server
node server.js

For development:

npm run dev

Start Frontend

Open another terminal:

npm run dev

Then open the local Vite URL shown in the terminal.

🗄️ Database

This project uses MongoDB for storing:

- User information
- Products
- Orders
- Inventory data

☁️ Cloudinary

Cloudinary is used for storing and managing product images.

🔒 Security

The application uses authentication and protected API routes to prevent unauthorized access.

Environment variables are used for sensitive credentials such as database and Cloudinary credentials.

🎯 Future Improvements

- 📱 Mobile application
- 📊 Advanced analytics
- 📧 Email notifications
- 📦 Low-stock notifications
- 🧾 Invoice generation
- 👥 Role-based access control
- 📈 Sales reports
- 🔔 Real-time notifications

👨‍💻 Developer

Arham Khan

BCA Student

---

⭐ If you find this project useful, consider giving it a star on GitHub.
