// require('dotenv').config();
// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const path = require('path');

// const app = express();
// const PORT = process.env.PORT || 5000;

// // Routes
// const dataOfficerRoutes = require("./routes/dataOfficerRoutes");
// const authRoutes = require('./routes/auth'); 
// const adminDashboardRoutes = require('./routes/adminDashboard');
// const dashboardRoutes = require("./routes/dashboardRoutes");

// app.use(cors());
// app.use(express.json());
// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// // Register routes
// app.use('/api/auth', authRoutes);
// app.use('/api/admin', adminDashboardRoutes);
// app.use("/api/data-officer", dataOfficerRoutes);
// app.use("/api", dashboardRoutes);
// // Health & test
// app.get('/', (req, res) => res.json({ ok: true, message: 'PNGO backend running' }));
// app.get('/api/test', (req, res) => res.json({ message: 'Backend is working!' }));

// // Start server & MongoDB
// async function start() {
//   try {
//     const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/pngo';
//     await mongoose.connect(mongoUri);
//     console.log('MongoDB connected');
//     app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
//   } catch (err) {
//     console.error('Failed to start server', err);
//     process.exit(1);
//   }
// }

// start();


require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

const dataOfficerRoutes = require("./routes/dataOfficerRoutes");
const authRoutes = require('./routes/auth'); 
const adminDashboardRoutes = require('./routes/adminDashboard');

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminDashboardRoutes);
app.use("/api/data-officer", dataOfficerRoutes);

app.get('/', (req, res) => res.json({ ok: true, message: 'PNGO backend running' }));
app.get('/api/test', (req, res) => res.json({ message: 'Backend is working!' }));

async function start() {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/pngo';
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
}

start();
