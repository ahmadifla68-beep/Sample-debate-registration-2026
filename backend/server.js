const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
//
mongoose.set('strictQuery', false);
// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ Connection error:', err));

// Participant Schema
const participantSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  department: String,
  year: String,
});
const Participant = mongoose.model('Participant', participantSchema);

// --- ROUTES ---

// 1. Register Route (with 150 limit)
app.post('/register', async (req, res) => {
  try {
    const count = await Participant.countDocuments();
    if (count >= 150) {
      return res.status(403).json({ error: 'Sorry, the competition is full!' });
    }
    const participant = new Participant(req.body);
    await participant.save();
    res.status(201).json({ message: 'Registration successful!' });
  } catch (err) {
    res.status(400).json({ error: 'Email already registered!' });
  }
});

// 2. Admin Route (Get all participants)
app.get('/participants', async (req, res) => {
  try {
    const list = await Participant.find();
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));