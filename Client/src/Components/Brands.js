import React from 'react';
import { MDBContainer, MDBRow, MDBCol } from 'mdb-react-ui-kit';

const Brands = () => {
  const brands = [
    { name: 'Samsung', logo: '/images/s1.png' },
    { name: 'LG', logo: '/images/l1.png' },
    { name: 'Sony', logo: '/images/h1.png' },
    { name: 'TCL', logo: '/images/s3.png' },
    { name: 'Vizio', logo: '/images/s2.png' },
    { name: 'Hisense', logo: '/images/t1.png' }
  ];

  return (
    <MDBContainer className="py-5">
      <h2 className="text-center mb-5">Top TV Brands</h2>
      <MDBRow className="justify-content-center">
        {brands.map((brand, index) => (
          <MDBCol key={index} md="2" className="text-center mb-3">
            <img 
              src={brand.logo} 
              alt={brand.name} 
              className="img-fluid"
              style={{ maxHeight: '60px' }}
            />
          </MDBCol>
        ))}
      </MDBRow>
    </MDBContainer>
  );
};

export default Brands;
