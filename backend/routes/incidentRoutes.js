const express = require('express');
const router = express.Router();
const {
  getIncidents,
  getIncidentStats,
  createIncident,
  updateIncident,
  deleteIncident,
} = require('../controllers/incidentController');

router.get('/stats', getIncidentStats);
router.route('/').get(getIncidents).post(createIncident);
router.route('/:id').patch(updateIncident).delete(deleteIncident);

module.exports = router;
