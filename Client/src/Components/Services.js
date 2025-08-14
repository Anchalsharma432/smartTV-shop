import React from 'react';
import { MDBContainer, MDBRow, MDBCol, MDBIcon } from 'mdb-react-ui-kit';
import { services } from '../Pages/dummyData';

const Services = () => {
  return (
    <MDBContainer className="py-5 bg-light">
      <h2 className="text-center mb-5">Our Services</h2>
      <MDBRow>
        {services.map((service) => (
          <MDBCol key={service.id} md="4" className="mb-4">
            <div className="text-center">
              <img 
                src={service.image} 
                alt={service.title} 
                className="img-fluid mb-3"
                style={{ maxHeight: '80px', maxWidth: '120px' }}
              />
              <MDBIcon 
                fas 
                icon={service.icon.split(' ')[1]} 
                className="fs-1 text-primary mb-3"
              />
              <h4>{service.title}</h4>
              <p className="text-muted">{service.description}</p>
            </div>
          </MDBCol>
        ))}
      </MDBRow>
    </MDBContainer>
  );
};

export default Services;
