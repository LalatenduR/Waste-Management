const mongoose = require('mongoose');

const validCategories = [
  'Food',
  'Clothes',
  'Electronics',
  'Furniture',
  'Books',
  'Toys',
  'Other',
];

const ItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, enum: validCategories, required: true },
  imageUrl: { type: String },
  imageKitFileId: { type: String },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  claimedByUsername: { type: String },
  status: {
    type: String,
    enum: ['available', 'claimed'],
    default: 'available',
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Item', ItemSchema);
