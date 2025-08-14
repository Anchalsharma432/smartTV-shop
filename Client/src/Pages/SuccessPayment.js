import React, { useEffect, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PetContext } from '../Context/Context';
import toast from 'react-hot-toast';

export default function SuccessPayment() {
  const { fetchPaymentStatus } = useContext(PetContext);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const sessionId = searchParams.get('session_id');
    if (sessionId) {
      fetchPaymentStatus(sessionId);
    } else {
      toast.error('Invalid payment session');
    }
  }, [fetchPaymentStatus, searchParams]);

  return (
    <div className="payment-success d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '100vh', paddingTop: '80px' }}>
      <div className="text-center">
        <img 
          src="https://assets.materialup.com/uploads/9ba2d687-d7d3-4361-8aee-7b2a3c074761/preview.gif" 
          alt="Success" 
          style={{ maxWidth: '300px' }}
        />
        <h2 className="mt-4 text-success">Payment Successful!</h2>
        <p className="text-muted">Your order has been placed successfully.</p>
        <p className="text-muted">You will be redirected to the home page shortly...</p>
      </div>
    </div>
  );
}
