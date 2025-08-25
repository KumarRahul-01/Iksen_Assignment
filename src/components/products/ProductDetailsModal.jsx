// single Product Details Modal
import React from "react";

const ProductDetailsModal = ({ isOpen, onClose, productDetails }) => {
  if (!isOpen) return null;
  console.log(productDetails);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      
      <div
        className="fixed inset-0 bg-black opacity-50"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-lg w-full max-w-2xl p-6 shadow-xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="mt-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            {productDetails?.product_name}
          </h2>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsModal;
