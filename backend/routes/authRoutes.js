const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Customer = require('../models/Customer');
const router = express.Router();
const EMAIL_REGEX = /^(?=[^@]*[A-Za-z])[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/;

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body || {};
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const normalizedPhone = typeof phone === 'string' ? phone.trim() : '';
    if (typeof name !== 'string' || !name.trim() || !normalizedEmail || typeof password !== 'string' || !normalizedPhone) {
      return res.status(400).json({ success: false, message: 'name, email, password and phone are required' });
    }
    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return res.status(400).json({ success: false, message: 'Email must be valid and include a letter before @' });
    }
    if (!PASSWORD_REGEX.test(password)) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 8 characters and include uppercase, lowercase, a number, and a symbol'
      });
    }
    const existing = await Customer.findOne({ email: normalizedEmail });
    if (existing) return res.status(409).json({ success: false, message: 'Email already registered' });
    const customer = await Customer.create({
      name: name.trim(),
      email: normalizedEmail,
      password: await bcrypt.hash(password, 10),
      phone: normalizedPhone,
      role: 'customer'
    });
    res.status(201).json({ success: true, customer: { id: customer._id, name: customer.name, email: customer.email, role: customer.role } });
  } catch (error) { next(error); }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return res.status(400).json({ success: false, message: 'Email must be valid and include a letter before @' });
    }
    if (typeof password !== 'string' || !password) {
      return res.status(400).json({ success: false, message: 'Password is required' });
    }
    const customer = await Customer.findOne({ email: normalizedEmail }).select('+password');
    if (!customer || !(await bcrypt.compare(password, customer.password))) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: customer._id.toString(), role: customer.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ success: true, token, customer: { id: customer._id, name: customer.name, email: customer.email, role: customer.role } });
  } catch (error) { next(error); }
});

module.exports = router;
