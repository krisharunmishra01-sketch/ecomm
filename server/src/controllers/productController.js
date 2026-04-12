import asyncHandler from 'express-async-handler';
import Product from '../models/Product.js';

export const getProducts = asyncHandler(async (req, res) => {
  const pageSize = Number(req.query.limit) || 8;
  const page = Number(req.query.page) || 1;
  const keyword = req.query.keyword
    ? { $text: { $search: req.query.keyword } }
    : {};
  const category = req.query.category ? { category: req.query.category } : {};
  const filter = { ...keyword, ...category };

  const count = await Product.countDocuments(filter);
  const products = await Product.find(filter)
    .sort(req.query.sort === 'price-asc' ? { price: 1 } : req.query.sort === 'price-desc' ? { price: -1 } : { createdAt: -1 })
    .limit(pageSize)
    .skip(pageSize * (page - 1));

  res.json({ products, page, pages: Math.ceil(count / pageSize), count });
});

export const getFeaturedProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ featured: true }).limit(6);
  res.json(products);
});

export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    res.json(product);
    return;
  }
  res.status(404);
  throw new Error('Product not found');
});

export const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create({
    name: req.body.name,
    image: req.body.image,
    brand: req.body.brand,
    category: req.body.category,
    description: req.body.description,
    price: req.body.price,
    countInStock: req.body.countInStock,
    featured: Boolean(req.body.featured)
  });
  res.status(201).json(product);
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  Object.assign(product, {
    name: req.body.name ?? product.name,
    image: req.body.image ?? product.image,
    brand: req.body.brand ?? product.brand,
    category: req.body.category ?? product.category,
    description: req.body.description ?? product.description,
    price: req.body.price ?? product.price,
    countInStock: req.body.countInStock ?? product.countInStock,
    featured: req.body.featured ?? product.featured
  });

  res.json(await product.save());
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  await product.deleteOne();
  res.json({ message: 'Product removed' });
});

export const createProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const alreadyReviewed = product.reviews.find((review) => review.user.toString() === req.user._id.toString());
  if (alreadyReviewed) {
    res.status(400);
    throw new Error('Product already reviewed');
  }

  product.reviews.push({ name: req.user.name, rating: Number(rating), comment, user: req.user._id });
  product.numReviews = product.reviews.length;
  product.rating = product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length;
  await product.save();
  res.status(201).json({ message: 'Review added' });
});
