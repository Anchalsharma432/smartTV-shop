const mongoose = require('mongoose');
const Joi = require('joi');

const productSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  image: String,
  category: String,
});

const productValidationSchema = Joi.object({
  id: Joi.string(),
  title: Joi.string().min(3).required(),
  description: Joi.string().min(10).required(),
  price: Joi.number().min(1).max(100000).required().messages({
    'number.min': 'Price must be at least $1',
    'number.max': 'Price cannot exceed $100,000',
    'number.base': 'Price must be a valid number',
    'any.required': 'Price is required'
  }),
  image: Joi.string().required(),
  category: Joi.string().min(3).max(20).required(),
});

const productUpdateValidationSchema = Joi.object({
  id: Joi.string().required(),
  title: Joi.string().min(3).optional(),
  description: Joi.string().min(10).optional(),
  price: Joi.number().min(1).max(100000).optional().messages({
    'number.min': 'Price must be at least $1',
    'number.max': 'Price cannot exceed $100,000',
    'number.base': 'Price must be a valid number'
  }),
  image: Joi.string().optional(),
  category: Joi.string().min(3).max(20).optional(),
});

const Product = mongoose.model('Product', productSchema);

module.exports = { Product, productValidationSchema, productUpdateValidationSchema };
