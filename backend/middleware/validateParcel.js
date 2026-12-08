module.exports = function validateParcel(req, res, next) {
  const { destinationCity, weightKg, serviceType } = req.body;
  if (!destinationCity || !String(destinationCity).trim()) {
    return res.status(400).json({ success: false, message: 'destinationCity is required' });
  }
  if (typeof weightKg !== 'number') {
    return res.status(400).json({ success: false, message: 'weightKg must be a number' });
  }
  if (serviceType && !['standard', 'express'].includes(serviceType)) {
    return res.status(400).json({ success: false, message: 'Invalid serviceType' });
  }
  next();
};
