const { User, userRegisterSchema, userLoginSchema } = require('../Models/userSchema');
const { Product } = require('../Models/productSchema');
const Order = require('../Models/orderSchema');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

module.exports = {
  register: async (req, res) => {
    const { error, value } = userRegisterSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const { name, email, password } = value;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email is already registered.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ name, email, password: hashedPassword });

    res.status(201).json({
      status: 'success',
      message: 'Registration successful! You can now login.',
    });
  },

  createAdmin: async (req, res) => {
    const { error, value } = userRegisterSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const { name, email, password } = value;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email is already registered.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ name, email, password: hashedPassword, isAdmin: true });

    res.status(201).json({
      status: 'success',
      message: 'Admin user created successfully!',
    });
  },

  login: async (req, res) => {
    const { error, value } = userLoginSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    const { email, password } = value;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Email not found. Please register.' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: 'Incorrect Password. Try again.' });
    }

    // Check if user is admin
    if (user.isAdmin) {
      const accessToken = jwt.sign({ email, isAdmin: true }, process.env.ADMIN_ACCESS_TOKEN_SECRET, { expiresIn: '10m' });
      const refreshToken = jwt.sign({ email, isAdmin: true }, process.env.USER_REFRESH_TOKEN_SECRET, { expiresIn: '3d' });

      res
        .status(200)
        .cookie('refreshToken', refreshToken, {
          httpOnly: true,
          sameSite: 'none',
          path: '/',
          maxAge: 3 * 24 * 60 * 60 * 1000,
        })
        .json({
          status: 'success',
          message: 'Successfully Logged In as Admin.',
          data: { jwt_token: accessToken, name: user.name, userID: user._id, isAdmin: true },
        });
    } else {
      const accessToken = jwt.sign({ email }, process.env.USER_ACCESS_TOKEN_SECRET, { expiresIn: '10m' });
      const refreshToken = jwt.sign({ email }, process.env.USER_REFRESH_TOKEN_SECRET, { expiresIn: '3d' });

      res
        .status(200)
        .cookie('refreshToken', refreshToken, {
          httpOnly: true,
          sameSite: 'none',
          path: '/',
          maxAge: 3 * 24 * 60 * 60 * 1000,
        })
        .json({
          status: 'success',
          message: 'Successfully Logged In.',
          data: { jwt_token: accessToken, name: user.name, userID: user._id, isAdmin: false },
        });
    }
  },

  getAllProducts: async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = req.query.limit ? parseInt(req.query.limit) : null;

    let products, totalProducts, totalPages;
    if (limit) {
      const skip = (page - 1) * limit;
      totalProducts = await Product.countDocuments();
      totalPages = Math.ceil(totalProducts / limit);
      products = await Product.find().skip(skip).limit(limit);
    } else {
      products = await Product.find();
      totalProducts = products.length;
      totalPages = 1;
    }

    if (products.length == 0) {
      return res.json({ message: 'Product collection is empty!' });
    }

    res.status(200).json({
      status: 'success',
      message: 'Successfully fetched products detail.',
      data: products,
      pagination: {
        currentPage: page,
        totalPages: totalPages,
        totalProducts: totalProducts,
        productsPerPage: limit || totalProducts,
        hasNextPage: limit ? page < totalPages : false,
        hasPrevPage: limit ? page > 1 : false
      }
    });
  },

  getProductById: async (req, res) => {
    const productID = req.params.id;
    const product = await Product.findById(productID);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json({
      status: 'success',
      message: 'Successfully fetched product details.',
      data: product,
    });
  },

  getTopSellingProducts: async (req, res) => {
    const DogFood = await Product.find({ category: 'Dog' }).limit(4);
    const CatFood = await Product.find({ category: 'Cat' }).limit(4);
    res.status(200).json({
      status: 'success',
      message: 'Successfully fetched products.',
      data: [...DogFood, ...CatFood],
    });
  },

  getProductsByCategory: async (req, res) => {
    const category = req.params.categoryname;
    const products = await Product.find({ category });
    res.status(200).json({
      status: 'success',
      message: 'Successfully fetched products details.',
      data: products,
    });
  },

  showCart: async (req, res) => {
    const userID = req.params.id;
    const user = await User.findById(userID).populate('cart.product');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      status: 'success',
      message: 'Successfully fetched cart items.',
      data: user.cart,
    });
  },

  addToCart: async (req, res) => {
    const userID = req.params.id;
    const user = await User.findById(userID);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { productID } = req.body;
    const product = await Product.findById(productID);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check if product already exists in cart
    const existingCartItem = user.cart.find(item => item.product.toString() === productID);
    
    if (existingCartItem) {
      // Increment quantity if product already exists
      existingCartItem.quantity += 1;
    } else {
      // Add new product with quantity 1
      user.cart.push({ product: productID, quantity: 1 });
    }
    
    await user.save();

    res.status(200).json({
      status: 'success',
      message: 'Product added to cart',
      cart: user.cart,
    });
  },

  updateCartItemQuantity: async (req, res) => {
    const userID = req.params.id;
    const { id, quantityChange } = req.body;

    const user = await User.findById(userID);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const cartItem = user.cart.id(id);
    if (!cartItem) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    const newQuantity = cartItem.quantity + quantityChange;
    
    if (newQuantity <= 0) {
      // Remove item if quantity becomes 0 or negative
      user.cart.pull(id);
    } else {
      // Update quantity
      cartItem.quantity = newQuantity;
    }
    
    await user.save();

    res.status(200).json({
      status: 'success',
      message: 'Cart item quantity updated',
      data: user.cart,
    });
  },

  removeFromCart: async (req, res) => {
    const userID = req.params.id;
    const productID = req.params.product;

    const user = await User.findById(userID);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Remove the cart item with the specified product ID
    user.cart = user.cart.filter(item => item.product.toString() !== productID);
    await user.save();
    
    res.status(200).json({
      status: 'success',
      message: 'Successfully removed from cart',
    });
  },

  showWishlist: async (req, res) => {
    const userID = req.params.id;
    const user = await User.findById(userID).populate('wishlist');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      status: 'success',
      message: 'Successfully fetched wishlist.',
      data: user.wishlist,
    });
  },

  addToWishlist: async (req, res) => {
    const userID = req.params.id;
    const user = await User.findById(userID);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { productID } = req.body;
    const product = await Product.findById(productID);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const updatedUser = await User.findByIdAndUpdate(userID, { $addToSet: { wishlist: productID } }, { new: true });
    res.status(200).json({
      status: 'success',
      message: 'Successfully added to wishlist',
      data: updatedUser.wishlist,
    });
  },

  removeFromWishlist: async (req, res) => {
    const userID = req.params.id;
    const productID = req.params.product;

    const user = await User.findById(userID);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    await User.findByIdAndUpdate(userID, { $pull: { wishlist: productID } });
    res.status(200).json({
      status: 'success',
      message: 'Successfully removed from wishlist',
    });
  },

  payment: async (req, res) => {
    try {
      const userID = req.params.id;
      const user = await User.findById(userID).populate('cart.product');
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      
      if (user.cart.length === 0) {
        return res.status(400).json({ message: 'Cart is empty' });
      }

      // Calculate total amount
      const totalAmount = user.cart.reduce((total, item) => {
        if (item && item.product && item.product.price) {
          return total + (item.product.price * item.quantity);
        }
        return total;
      }, 0);

      if (totalAmount <= 0) {
        return res.status(400).json({ message: 'Invalid total amount' });
      }

      const line_items = user.cart
        .filter(item => item && item.product) // Filter out items without product data
        .map((item) => {
          // Ensure we always have a valid image URL for Stripe
          let imageUrl = item.product.image;
          
          console.log('Processing product image:', {
            productName: item.product.title,
            originalImage: imageUrl,
            isLocalPath: imageUrl && imageUrl.startsWith('/images/'),
            isHttpUrl: imageUrl && imageUrl.startsWith('http')
          });
          
          // If image is missing, null, or a local path, use a placeholder
          if (!imageUrl || imageUrl.startsWith('/images/') || !imageUrl.startsWith('http')) {
            imageUrl = 'https://via.placeholder.com/400x400?text=Product+Image';
            console.log('Using placeholder image for:', item.product.title);
          }
          
          return {
            price_data: {
              currency: 'usd',
              product_data: {
                name: item.product.title,
                images: [imageUrl],
              },
              unit_amount: Math.round(item.product.price * 100), // Convert to cents
            },
            quantity: item.quantity,
          };
        });

      console.log('Creating Stripe session with:', {
        line_items,
        totalAmount,
        userID
      });

      let session;
      try {
        session = await stripe.checkout.sessions.create({
          payment_method_types: ['card'],
          line_items,
          mode: 'payment',
          success_url: 'http://localhost:3000/payment/success?session_id={CHECKOUT_SESSION_ID}',
          cancel_url: 'http://localhost:3000/cart',
          metadata: {
            userID: userID,
          },
        });
        console.log('Stripe session created:', session.id);
      } catch (stripeError) {
        console.error('Stripe session creation error:', {
          error: stripeError.message,
          type: stripeError.type,
          code: stripeError.code,
          line_items: line_items
        });
        return res.status(400).json({
          status: 'error',
          message: `Stripe error: ${stripeError.message}`,
        });
      }

      // Store order details in database temporarily
      const tempOrder = await Order.create({
        products: user.cart
          .filter(item => item && item.product) // Filter out items without product data
          .map((item) => new mongoose.Types.ObjectId(item.product._id)),
        order_id: Date.now(),
        payment_id: session.id,
        total_amount: totalAmount,
        user: userID,
        status: 'pending'
      });

      res.status(200).json({
        status: 'success',
        message: 'Stripe Checkout session created',
        sessionId: session.id,
        url: session.url,
      });
    } catch (error) {
      console.error('Payment error:', error);
      res.status(500).json({
        status: 'error',
        message: error.message || 'Failed to create payment session',
      });
    }
  },

  success: async (req, res) => {
    try {
      const { session_id } = req.query;
      
      if (!session_id) {
        return res.status(400).json({ message: 'Session ID is required' });
      }

      console.log('Processing payment success for session:', session_id);

      // Verify the session with Stripe
      const session = await stripe.checkout.sessions.retrieve(session_id);
      
      if (session.payment_status !== 'paid') {
        return res.status(400).json({ message: 'Payment not completed' });
      }

      // Find the pending order by payment_id (session_id)
      const order = await Order.findOne({ payment_id: session_id, status: 'pending' });
      
      if (!order) {
        console.log('Order not found for session:', session_id);
        return res.status(404).json({ message: 'Order not found' });
      }

      console.log('Found order:', order._id);

      // Update order status to completed
      order.status = 'completed';
      order.date = new Date();
      await order.save();

      // Add order to user's orders
      await User.findByIdAndUpdate(order.user, { $push: { orders: order._id } });

      // Clear user's cart
      await User.findByIdAndUpdate(order.user, { $set: { cart: [] } });

      console.log('Payment processed successfully for user:', order.user);

      res.status(200).json({
        status: 'success',
        message: 'Payment was successful',
      });
    } catch (error) {
      console.error('Payment success error:', error);
      res.status(500).json({
        status: 'error',
        message: 'Failed to process payment success',
      });
    }
  },

  cancel: async (req, res) => {
    res.status(200).json({
      status: 'failure',
      message: 'Payment was cancelled',
    });
  },

  showOrders: async (req, res) => {
    const userID = req.params.id;
    const user = await User.findById(userID);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const userOrders = user.orders;
    if (userOrders.length === 0) {
      return res.status(200).json({
        status: 'success',
        message: 'No orders found',
        data: []
      });
    }

    const orderDetails = await Order.find({ 
      _id: { $in: userOrders },
      status: 'completed'
    }).populate('products');

    res.status(200).json({
      status: 'success',
      message: 'Successfully fetched order details.',
      data: orderDetails,
    });
  },

  getUserProfile: async (req, res) => {
    const userID = req.params.id;
    const user = await User.findById(userID).populate('orders').populate('wishlist').populate('cart.product');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      status: 'success',
      message: 'Successfully fetched user profile.',
      data: user,
    });
  },
};
