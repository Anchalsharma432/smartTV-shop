import React from 'react';
import { MDBContainer, MDBRow, MDBCol, MDBCard, MDBCardBody, MDBCardImage } from 'mdb-react-ui-kit';
import { categories } from '../Pages/dummyData';
import '../Styles/Categories.css';

const Categories = () => {
  return (
    <MDBContainer className="py-5">
      <h2 className="text-center mb-5">Shop by Category</h2>
      <MDBRow>
        {categories.map((category) => (
          <MDBCol key={category.id} md="6" className="mb-4">
            <MDBCard className="category-card h-100">
              <MDBCardImage
                src={category.image}
                alt={category.name}
                className="category-image"
              />
              <MDBCardBody className="text-center">
                <h4 className="card-title">{category.name}</h4>
                <p className="card-text">
                  {category.name === 'Indoor TVs' 
                    ? 'Premium indoor televisions for your home entertainment'
                    : 'Weatherproof outdoor TVs for patios and outdoor spaces'
                  }
                </p>
              </MDBCardBody>
            </MDBCard>
          </MDBCol>
        ))}
      </MDBRow>
    </MDBContainer>
  );
};

export default Categories;
