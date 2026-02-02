// src/pages/shoppage/ProductCard.jsx
import React from "react";
import getImageUrl from "../../utils/getImageUrl"; // <-- copy this line
import Rating from "../../components/Rating";
import { FiPlus } from "react-icons/fi";

const ProductCard = ({ product }) => {
  return (
    <div className="border rounded-lg p-4">
      <img
        src={getImageUrl(product.image)}
        alt={product.name}
        className="w-full h-48 object-cover rounded-md"
      />
      <h3 className="font-semibold mt-2">{product.name}</h3>
      <Rating rating={product.rating} />
      <p className="text-gray-500 mt-1">${product.price}</p>
      <button className="mt-2 p-2 bg-primary text-white rounded">
        <FiPlus />
      </button>
    </div>
  );
};

export default ProductCard;
