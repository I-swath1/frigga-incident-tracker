const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Incident title is required'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters long'],
    },
    serviceName: {
      type: String,
      required: [true, 'Service name is required'],
      enum: {
        values: ['Auth Service', 'Database Cluster', 'API Gateway', 'CI/CD Pipeline', 'Storage Bucket'],
        message: '{VALUE} is not a supported service',
      },
    },
    severity: {
      type: String,
      required: [true, 'Severity level is required'],
      enum: {
        values: ['Low', 'Medium', 'High', 'Critical'],
        message: '{VALUE} is not a valid severity level',
      },
    },
    status: {
      type: String,
      default: 'Investigating',
      enum: {
        values: ['Investigating', 'Identified', 'Monitoring', 'Resolved'],
        message: '{VALUE} is not a valid status',
      },
    },
    description: {
      type: String,
      required: [true, 'Incident description is required'],
      trim: true,
    },
    resolutionNotes: {
      type: String,
      default: '',
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Incident', incidentSchema);
