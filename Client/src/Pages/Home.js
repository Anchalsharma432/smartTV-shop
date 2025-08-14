import React, { useContext } from 'react';
import ProductList from '../Components/ProductList';
import Pagination from '../Components/Pagination';
import Header from '../Components/Header';
import Categories from '../Components/Categories';
import Services from '../Components/Services';
import Brands from '../Components/Brands';
import { PetContext } from '../Context/Context';
import '../Styles/Products.css';

export default function Home() {
  const { products } = useContext(PetContext);

  return (
    <>
      <Header />
      <Categories />
      <section className="products d-flex flex-column align-items-center mb-5">
        <h1 className="mt-5 text-black fw-bolder">
          <span>Premium</span> TVs
        </h1>
        <ProductList products={products} />
        <Pagination />
      </section>
      <Services />
      <Brands />
    </>
  );
}
