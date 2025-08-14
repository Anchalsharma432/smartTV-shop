import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PetContext } from '../Context/Context';
import { axios } from '../Utils/Axios';
import { MDBIcon } from 'mdb-react-ui-kit';
import toast from 'react-hot-toast';

function Profile() {
  const navigate = useNavigate();
  const { loginStatus } = useContext(PetContext);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!loginStatus) {
      navigate('/login');
      return;
    }

    const fetchUserProfile = async () => {
      try {
        const userID = localStorage.getItem('userID');
        const response = await axios.get(`/api/users/${userID}/profile`);
        setUser(response.data.data);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [loginStatus, navigate]);

  if (loading) {
    return (
      <section className="products d-flex flex-column align-items-center mb-5" style={{ paddingTop: '80px' }}>
        <div className="text-center">
          <MDBIcon fas icon="spinner" spin size="2x" />
          <p className="mt-3">Loading profile...</p>
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="products d-flex flex-column align-items-center mb-5" style={{ paddingTop: '80px' }}>
        <div className="text-center">
          <h3>Profile not found</h3>
        </div>
      </section>
    );
  }

  return (
    <section className="products d-flex flex-column align-items-center mb-5" style={{ paddingTop: '80px' }}>
      <h1 className="mt-5 mb-5 text-black fw-bolder">
        <span>My</span> Profile
      </h1>

      <div className="dashboard-table pt-5 px-5 w-75">
        <div className="d-flex align-items-center gap-3 mb-4">
          <MDBIcon fas icon="user-circle" className="text-muted" style={{ fontSize: '100px' }} />
          <div>
            <h3>{user.name}</h3>
            <h6 className="text-muted">{user.email}</h6>
          </div>
        </div>

        <div className="row mt-4">
          <div className="col-md-6">
            <div className="card p-3 mb-3">
              <h5>Account Information</h5>
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Account Type:</strong> {user.isAdmin ? 'Admin' : 'User'}</p>
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="card p-3 mb-3">
              <h5>Account Statistics</h5>
              <p><strong>Total Orders:</strong> {user.orders?.length || 0}</p>
              <p><strong>Wishlist Items:</strong> {user.wishlist?.length || 0}</p>
              <p><strong>Cart Items:</strong> {user.cart?.length || 0}</p>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <button 
            className="btn btn-outline-primary me-2"
            onClick={() => navigate('/orders')}
          >
            View Orders
          </button>
          <button 
            className="btn btn-outline-info"
            onClick={() => navigate('/cart')}
          >
            View Cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default Profile; 