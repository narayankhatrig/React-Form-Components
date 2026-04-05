import React from 'react';
import { useParams } from 'react-router';

const ProductDetailPage = () => {

const { id } = useParams();

  return (
    <div style={{ minHeight: "100vh"}}>
      <h1>Product Detail page for product Id: {id}</h1>
    </div>
  );
};

export default ProductDetailPage;
