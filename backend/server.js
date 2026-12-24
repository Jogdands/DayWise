require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

async function start() {
  if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
    throw new Error('Set MONGO_URI and JWT_SECRET in backend/.env');
  }
  await connectDB();
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`API running on port ${port}`));
}
start().catch((err) => { console.error(err.message); process.exit(1); });
