const express = require('express');
const mongoose = require('mongoose');
const complaintsRouter = require('./routes/complaints');

const app = express();
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/resolvenow', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/complaints', complaintsRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));