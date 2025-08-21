const express = require('express');
const Complaint = require('../models/Complaint');
const router = express.Router();

// Get all complaints
router.get('/', async (req, res) => {
  const complaints = await Complaint.find();
  res.json(complaints);
});

// Create a new complaint
router.post('/', async (req, res) => {
  const complaint = new Complaint(req.body);
  await complaint.save();
  res.status(201).json(complaint);
});

module.exports = router;