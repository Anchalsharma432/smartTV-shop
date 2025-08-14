import React from 'react';
import { MDBContainer, MDBRow, MDBCol } from 'mdb-react-ui-kit';

const Header = () => {
  return (
    <div style={{ 
  backgroundImage: "url(/images/bg5.jpg)",
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  paddingTop: '100px',
  paddingBottom: '80px',
  marginTop: '0',
  position: 'relative',
  zIndex: 1
}}>
  {/* Optional overlay for better contrast */}
  <div style={{
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    // backgroundColor: 'rgba(0, 0, 0, 0.4)', // dark transparent overlay
    zIndex: 2
  }}></div>
      <MDBContainer fluid>
        <MDBRow className="align-items-center">
          <MDBCol md="6">
            <h1 className="display-4 fw-bold text-white mb-3">
              Premium TV Store
            </h1>
            <p className="lead text-white mb-4">
              Discover the latest in television technology with our premium collection of indoor and outdoor TVs
            </p>
            <button className="btn btn-primary btn-lg">Shop Now</button>
          </MDBCol>
          <MDBCol md="6" className="text-center">
            <img
              src="/images/ban2.png"
              alt="Premium TV"
              className="img-fluid rounded"
              style={{ maxHeight: '900px' }}
            />
          </MDBCol>
        </MDBRow>
      </MDBContainer>
    </div>
  );
};

export default Header;
