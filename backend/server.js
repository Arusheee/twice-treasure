require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const itemsRoutes = require('./routes/items');
const ngosRoutes = require('./routes/ngos');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL ||'*', }));
app.use(express.json());
app.use("/uploads", express.static("uploads"));


connectDB(process.env.MONGO_URI);

app.use('/api/auth', authRoutes);
app.use('/api/items', itemsRoutes);
app.use('/api/ngos', ngosRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api/auth", require("./routes/auth"));


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Server Error',
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
