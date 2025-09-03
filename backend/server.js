const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db.js');
const { configDotenv } = require('dotenv');
const authRoutes = require('./routes/auth.js');
const itemRoutes = require('./routes/item.js');
const app = express();
app.use(cors());
configDotenv({ debug: false, quiet: true });

connectDB();

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
