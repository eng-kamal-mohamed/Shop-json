import React, { useEffect, useState } from 'react'
import ProductSidebar from './ProductSidebar'
import ProductList from './ProductList'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../../redux/apiCalls/productApiCall'
import "./products.css";
import Pagination from './Pagination'
const Products = () => {

  const dispatch = useDispatch()
  const { products } = useSelector((state) => state.product);

  const [sortItem, setSortItem] = useState("select");
  const [filterItem, setFilterItem] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(fetchProducts())
  }, []);

  // Filter Product
  const category = products.filter((product) => product.category === "mobiles");
  
    const filteredProduct = category.filter((product) =>
      filterItem === "laptop"
        ? product.isLaptop === true
        : filterItem === "mobile"
        ? product.isLaptop === false
        : product
    );

      // Sort Product
    const sortedProductList =
      sortItem === "low"
      ? filteredProduct.sort((a, b) => a.price - b.price)
      : sortItem === "high"
      ? filteredProduct.sort((a, b) => b.price - a.price)
      : filteredProduct.sort((a, b) => (a.title > b.title ? 1 : -1));

        // Pagnination
    const PRODUCT_PER_PAGE = 6;
    const pages = Math.ceil(sortedProductList.length / PRODUCT_PER_PAGE);
    const startIndex = (currentPage - 1) * PRODUCT_PER_PAGE;
    const finishIndex = currentPage * PRODUCT_PER_PAGE;

    const orderedProducts = sortedProductList.slice(startIndex, finishIndex);


  return (
    <>
    <section className="products">
      <ProductSidebar 
        filterItem={filterItem} 
        setFilterItem={setFilterItem} 
        sortItem={sortItem} 
        setSortItem={setSortItem} 
      />
      <ProductList products={orderedProducts}/>
    </section>
    <Pagination 
    pages={pages}
    currentPage={currentPage}
    setCurrentPage={setCurrentPage}
    />
  </>
  )
}

export default Products