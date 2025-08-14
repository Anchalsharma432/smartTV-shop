import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PetContext } from '../Context/Context';
import { axios } from '../Utils/Axios';
import toast from 'react-hot-toast';

function Orders() {
  const { handlePrice } = useContext(PetContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userID = localStorage.getItem('userID');
        const response = await axios.get(`/api/users/${userID}/orders`);
        setOrders(response.data.data);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load orders');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <section className="products d-flex flex-column align-items-center mb-5" style={{ paddingTop: '80px' }}>
        <div className="text-center">
          <h3>Loading orders...</h3>
        </div>
      </section>
    );
  }

  return (
    <section className="products d-flex flex-column align-items-center mb-5 text-black" style={{ paddingTop: '80px' }}>
      <h1 className="mt-5 mb-5 text-black fw-bolder">
        <span>My</span> Orders
      </h1>

      <div className="dashboard-table pt-5 px-5 w-75">
        {orders.length > 0 ? (
          <table className="w-100 pt-5">
            <thead>
              <tr>
                <th>Product</th>
                <th>Order ID</th>
                <th>Date</th>
                <th>Payment ID</th>
                <th>Total Amount</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {orders.map((order) => (
                <React.Fragment key={order._id}>
                  {order.products.map((product, index) => (
                    <tr key={`${order._id}-${product._id}-${index}`}>
                      <td>
                        <img
                          src={product.image}
                          alt={product.title}
                          style={{ width: '100px', cursor: 'pointer' }}
                          onClick={() => navigate(`/products/${product._id}`)}
                        />
                        <br />
                        <small>{product.title}</small>
                      </td>
                      <td>{order.order_id}</td>
                      <td>{new Date(order.date).toLocaleDateString()}</td>
                      <td>{order.payment_id}</td>
                      <td>{handlePrice(order.total_amount)}</td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center">
            <h3>No Orders Found</h3>
            <p>You haven't placed any orders yet.</p>
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/products')}
            >
              Start Shopping
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Orders;
