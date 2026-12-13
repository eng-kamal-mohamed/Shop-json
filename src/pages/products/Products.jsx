import React, { useEffect, useMemo, useState } from 'react'
import ProductSidebar from './ProductSidebar'
import ProductList from './ProductList'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../../redux/apiCalls/productApiCall'
import "./products.css";
import Pagination from './Pagination'
import { useSearchParams } from 'react-router-dom'
const Products = () => {

  const dispatch = useDispatch()
  const { products } = useSelector((state) => state.product);
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search")?.trim().toLocaleLowerCase() || "";

  const [sortItem, setSortItem] = useState("select");
  const [filterItem, setFilterItem] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterItem, sortItem]);

  const sortedProductList = useMemo(() => {
    const categoryProducts = searchQuery
      ? products
      : products.filter((product) => product.category === "mobiles");
    const filteredProducts = categoryProducts.filter((product) => {
      const matchesSearch =
        !searchQuery || String(product.title || "").toLocaleLowerCase().includes(searchQuery);
      const matchesType =
        searchQuery || filterItem === "all"
          ? true
          : filterItem === "laptop"
          ? product.isLaptop === true
          : product.isLaptop === false;
      return matchesSearch && matchesType;
    });

    return [...filteredProducts].sort((a, b) =>
      sortItem === "low"
        ? a.price - b.price
        : sortItem === "high"
        ? b.price - a.price
        : String(a.title).localeCompare(String(b.title))
    );
  }, [products, searchQuery, filterItem, sortItem]);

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