import React, { useContext } from 'react';
import { PetContext } from '../Context/Context';
import { MDBBtn, MDBBtnGroup } from 'mdb-react-ui-kit';
const Pagination = () => {
  const { pagination, goToNextPage, goToPrevPage, goToPage } = useContext(PetContext);
  const renderPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= pagination.totalPages; i++) {
      pages.push(
        <MDBBtn
          key={i}
          color={pagination.currentPage === i ? 'primary' : 'light'}
          onClick={() => goToPage(i)}
          className="mx-1"
          size="sm"
        >
          {i}
        </MDBBtn>
      );
    }
    return pages;
  };
  if (pagination.totalPages <= 1) {
    return null;
  }
  return (
    <div className="d-flex justify-content-center align-items-center mt-4 mb-4">
      <MDBBtnGroup>
        <MDBBtn
          color="light"
          onClick={goToPrevPage}
          disabled={!pagination.hasPrevPage}
          size="sm"
        >
          Previous
        </MDBBtn>
        
        {renderPageNumbers()}
        
        <MDBBtn
          color="light"
          onClick={goToNextPage}
          disabled={!pagination.hasNextPage}
          size="sm"
        >
          Next
        </MDBBtn>
      </MDBBtnGroup>
      
      <div className="ms-3 text-muted">
        Page {pagination.currentPage} of {pagination.totalPages} 
        ({pagination.totalProducts} products)
      </div>
    </div>
  );
};

export default Pagination; 