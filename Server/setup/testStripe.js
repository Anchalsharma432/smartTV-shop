require('dotenv').config();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

async function testStripe() {
  try {
    console.log('Testing Stripe connection...');
    console.log('Stripe key:', process.env.STRIPE_SECRET_KEY ? 'Present' : 'Missing');
    
    // Test creating a simple session with minimum amount ($1.00)
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Test Product',
            },
            unit_amount: 100, // $1.00 (meets minimum requirement)
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: 'http://localhost:3000/success',
      cancel_url: 'http://localhost:3000/cancel',
    });

    console.log('✅ Stripe test successful!');
    console.log('Session ID:', session.id);
    console.log('Checkout URL:', session.url);
    
  } catch (error) {
    console.error('❌ Stripe test failed:', error.message);
    console.error('Full error:', error);
  }
}

testStripe(); 