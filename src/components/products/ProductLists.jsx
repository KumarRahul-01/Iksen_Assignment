// Product Lists page
import React, { useState, useEffect } from "react";
import {
  useGetProductsQuery,
  useGetProductDetailsQuery,
} from "../../hooks/react-query/products-query";
import ProductDetailsModal from "./ProductDetailsModal";

const ProductLists = () => {
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const { mutate: getProducts, data: products } = useGetProductsQuery();
  const { mutate: getProductDetails, data: productDetails } =
    useGetProductDetailsQuery();

  useEffect(() => {
    getProducts({
      limit: limit,
      page: page,
    });
  }, [limit, page]);

  const pageLimit = (e) => {
    setLimit(parseInt(e.target.value));
  };

  const pageNumber = (e) => {
    setPage(parseInt(e.target.value));
  };

  const handleProductDetails = (id) => {
    console.log(id);

    getProductDetails(id);
    setIsModalOpen(true);
  };

  return (
    <div style={{ paddingLeft: "100px", paddingRight: "100px" }}>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <select
            name="limit"
            onChange={pageLimit}
            value={limit}
            className="bg-white border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="10">10</option>
            <option value="20">20</option>
          </select>
          <select
            name="page"
            onChange={pageNumber}
            value={page}
            className="bg-white border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="1">1</option>
            <option value="2">2</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products?.data?.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-lg p-6 transition-transform hover:scale-105"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                {product.product_name}
              </h3>
              <button
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                onClick={() => handleProductDetails(product.id)}
              >
                View Details
              </button>
            </div>
          ))}
        </div>

        <ProductDetailsModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          productDetails={productDetails?.product}
        />
      </div>
    </div>
  );
};

export default ProductLists;
