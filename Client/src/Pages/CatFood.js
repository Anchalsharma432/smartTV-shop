import React, { useContext, useEffect, useState } from 'react';
import ProductList from '../Components/ProductList';
import { PetContext } from '../Context/Context';
import '../Styles/Products.css';

export default function IndoorTVs() {
  const { fetchCatFood } = useContext(PetContext);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchCatFood();
      setProducts(data);
    };
    fetchData();
  }, [fetchCatFood]);

  return (
    <div style={{ marginTop: '100px', paddingTop: '20px', minHeight: '100vh' }}>
      <h1 className="text-center mb-4">Indoor TVs</h1>
      <p className="text-center text-muted mb-5">
        Discover our premium collection of indoor televisions for your home entertainment
      </p>
      <ProductList products={products} />
    </div>
  );
}
