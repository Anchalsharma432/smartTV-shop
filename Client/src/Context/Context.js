import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { axios } from '../Utils/Axios';
import toast from 'react-hot-toast';

const PetContext = createContext();

const PetProvider = ({ children }) => {
  const userID = localStorage.getItem('userID');
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalProducts: 0,
    productsPerPage: 4,
    hasNextPage: false,
    hasPrevPage: false
  });
  const [loginStatus, setLoginStatus] = useState(userID ? true : false);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      if (userID) {
        const response = await axios.get(`/api/users/${userID}/cart`);
        setCart(response.data.data || []);
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
      setCart([]);
    }
  };

  const fetchWishlist = async () => {
    try {
      if (loginStatus && userID) {
        const response = await axios.get(`/api/users/${userID}/wishlist`);
        setWishlist(response.data.data || []);
      }
    } catch (error) {
      console.error('Error fetching wishlist:', error);
      setWishlist([]);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Paginated fetch for main product listing
        const response = await axios.get('/api/users/products?page=1&limit=4');
        setProducts(response.data.data);
        setPagination(response.data.pagination);
      } catch (error) {
        toast.error(error.response.data.message);
      }
    };
    fetchData();
  }, []);

  // Fetch cart and wishlist when user logs in
  useEffect(() => {
    if (loginStatus && userID) {
      fetchCart();
      fetchWishlist();
    } else {
      // Clear cart and wishlist when user logs out
      setCart([]);
      setWishlist([]);
    }
  }, [loginStatus, userID]);

  const fetchCatFood = async () => {
    try {
      const response = await axios.get('/api/users/products/category/Indoor');
      return response.data.data;
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const fetchDogFood = async () => {
    try {
      const response = await axios.get('/api/users/products/category/Outdoor');
      return response.data.data;
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const fetchProductDetails = async (id) => {
    try {
      const response = await axios.get(`/api/users/products/${id}`);
      return response.data.data;
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const addToCart = async (productID) => {
    try {
      await axios.post(`/api/users/${userID}/cart`, { productID });
      const response = await axios.get(`/api/users/${userID}/cart`);
      setCart(response.data.data);
      toast.success('Added to cart');
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  // Remove an item from the cart
  const removeFromCart = async (productID) => {
    try {
      await axios.delete(`/api/users/${userID}/cart/${productID}`);
      const response = await axios.get(`/api/users/${userID}/cart`);
      setCart(response.data.data);
      toast.success('Removed from cart');
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  // Handle changes in item quantity
  const handleQuantity = async (cartID, quantityChange) => {
    const data = { id: cartID, quantityChange };
    try {
      await axios.put(`/api/users/${userID}/cart`, data);
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const addToWishlist = async (productID) => {
    try {
      await axios.post(`/api/users/${userID}/wishlist`, { productID });
      const response = await axios.get(`/api/users/${userID}/wishlist`);
      toast.success('Added to wishlist');
      setWishlist(response.data.data);
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const removeFromWishlist = async (productID) => {
    try {
      await axios.delete(`/api/users/${userID}/wishlist/${productID}`);
      const response = await axios.get(`/api/users/${userID}/wishlist`);
      toast.success('Removed from wishlist');
      setWishlist(response.data.data);
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  // Function to format a price ($1,000, $10,000)
  const handlePrice = (price) => `$${Number(price).toLocaleString('en-US')}`;

  //  Calculate the total price of items in the cart
  const totalPrice = cart?.reduce((acc, item) => {
    if (item && item.product && item.product.price) {
      return acc + (item.product.price * item.quantity);
    }
    return acc;
  }, 0) || 0;

  // Handle the checkout process
  const handleCheckout = async () => {
    try {
      const response = await axios.post(`/api/users/${userID}/payment`);
      const url = response.data.url;
      const confirmation = window.confirm('You are being redirected to the Stripe payment gateway. Continue?');
      if (confirmation) window.location.replace(url);
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const fetchPaymentStatus = async (sessionId) => {
    try {
      await axios.get(`/api/users/payment/success?session_id=${sessionId}`);
      // Clear cart after successful payment
      setCart([]);
      toast.success('Payment successful! Your order has been placed.');
      setTimeout(() => {
        navigate('/');
      }, 3000);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Payment verification failed');
      navigate('/');
    }
  };

  // Function to refresh products list (for admin use)
  const refreshProducts = async () => {
    try {
      const role = localStorage.getItem('role');
      const endpoint = role === 'admin' ? '/api/admin/products' : '/api/users/products';
      const response = await axios.get(endpoint);
      setProducts(response.data.data);
    } catch (error) {
      console.error('Error refreshing products:', error);
    }
  };

  // Function to set product details (for admin use)
  const setProductDetails = (updatedProducts) => {
    setProducts(updatedProducts);
  };

  // Pagination functions
  const fetchProductsByPage = async (page) => {
    try {
      const response = await axios.get(`/api/users/products?page=${page}&limit=4`);
      setProducts(response.data.data);
      setPagination(response.data.pagination);
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const goToNextPage = () => {
    if (pagination.hasNextPage) {
      fetchProductsByPage(pagination.currentPage + 1);
    }
  };

  const goToPrevPage = () => {
    if (pagination.hasPrevPage) {
      fetchProductsByPage(pagination.currentPage - 1);
    }
  };

  const goToPage = (page) => {
    fetchProductsByPage(page);
  };

  return (
    <PetContext.Provider
      value={{
        products,
        pagination,
        fetchProductsByPage,
        goToNextPage,
        goToPrevPage,
        goToPage,
        fetchProductDetails,
        fetchCatFood,
        fetchDogFood,
        fetchCart,
        addToCart,
        removeFromCart,
        handleQuantity,
        cart,
        loginStatus,
        setLoginStatus,
        fetchWishlist,
        addToWishlist,
        removeFromWishlist,
        wishlist,
        handlePrice,
        totalPrice,
        handleCheckout,
        fetchPaymentStatus,
        refreshProducts,
        setProductDetails,
      }}
    >
      {children}
    </PetContext.Provider>
  );
};

export { PetContext, PetProvider };
