const mongoose = require('mongoose');

const recordTypes = ['income', 'expense'];

const recordSchema = mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    type: {
      type: String,
      enum: recordTypes,
      required: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    description: {
      type: String,
      trim: true,
    },
    createdBy: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: 'User',
      required: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes to optimize analytics grouping and filtering
recordSchema.index({ type: 1, date: 1 });
recordSchema.index({ category: 1, date: 1 });
recordSchema.index({ date: 1 });

const Record = mongoose.model('Record', recordSchema);

module.exports = Record;
