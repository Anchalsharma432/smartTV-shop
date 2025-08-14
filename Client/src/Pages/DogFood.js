import React, { useContext, useEffect, useState } from 'react';
import ProductList from '../Components/ProductList';
import { PetContext } from '../Context/Context';
import '../Styles/Products.css';

export default function OutdoorTVs() {
  const { fetchDogFood } = useContext(PetContext);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchDogFood();
      setProducts(data);
    };
    fetchData();
  }, [fetchDogFood]);

  return (
    <div style={{ marginTop: '100px', paddingTop: '20px', minHeight: '100vh' }}>
      <h1 className="text-center mb-4">Outdoor TVs</h1>
      <p className="text-center text-muted mb-5">
        Weatherproof outdoor televisions perfect for patios, decks, and outdoor entertainment areas
      </p>
      <ProductList products={products} />
    </div>
  );
}
