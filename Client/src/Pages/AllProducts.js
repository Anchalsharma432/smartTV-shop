import React, { useContext } from 'react';
import ProductList from '../Components/ProductList';
import Pagination from '../Components/Pagination';
import { PetContext } from '../Context/Context';

export default function AllProducts() {
  const { products } = useContext(PetContext);

  return (
    <div className="container" style={{ marginTop: '100px', paddingTop: '20px', minHeight: '100vh' }}>
      <h1 className="text-center mb-4">All TVs</h1>
      <p className="text-center text-muted mb-5">
        Browse our complete collection of premium indoor and outdoor televisions
      </p>
      <ProductList products={products} />
      <Pagination />
    </div>
  );
}
