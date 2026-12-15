const mongoose = require('mongoose');
const Incident = require('../models/Incident');

exports.getIncidents = async (req, res, next) => {
  try {
    const { status, severity } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (severity) filter.severity = severity;

    const incidents = await Incident.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ count: incidents.length, data: incidents });
  } catch (error) {
    next(error);
  }
};

exports.getIncidentStats = async (req, res, next) => {
  try {
    const grouped = await Incident.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const stats = {
      Total: 0,
      Investigating: 0,
      Identified: 0,
      Monitoring: 0,
      Resolved: 0,
    };

    grouped.forEach((item) => {
      if (stats.hasOwnProperty(item._id)) {
        stats[item._id] = item.count;
      }
      stats.Total += item.count;
    });

    res.status(200).json(stats);
  } catch (error) {
    next(error);
  }
};

exports.createIncident = async (req, res, next) => {
  try {
    const incident = await Incident.create(req.body);
    res.status(201).json({ data: incident });
  } catch (error) {
    next(error);
  }
};

exports.updateIncident = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid Incident ID format' });
    }

    const updated = await Incident.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ error: 'Incident not found' });
    }

    res.status(200).json({ data: updated });
  } catch (error) {
    next(error);
  }
};

exports.deleteIncident = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid Incident ID format' });
    }

    const deleted = await Incident.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Incident not found' });
    }

    res.status(200).json({ message: 'Incident deleted successfully' });
  } catch (error) {
    next(error);
  }
};
