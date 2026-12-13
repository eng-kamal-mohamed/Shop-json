/** @format */

import React, { useEffect, useState } from "react";
import "./header.css";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../redux/apiCalls/productApiCall";

const Header = () => {
  const dispatch = useDispatch()
  const { cartItems } = useSelector((state) => state.cart);
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch]);

  const [toggle, setToggle] = useState(false);

  const handleSearch = (event) => {
    event.preventDefault();
    const query = search.trim();
    if (query) navigate(`/products?search=${encodeURIComponent(query)}`);
  };

  return (
    <header className="header">
      <div className="top-header">
        <button type="button" aria-label="فتح القائمة" onClick={() => setToggle(true)} className="top-header-menu">
          <i className="bi bi-list"></i>
        </button>
        <Link to="/" className="top-header-logo">
          <span className="top-header-logo-icon"><i className="bi bi-basket2"></i></span>
          ابن مصر
        </Link>
        <div className="top-header-text">اختيارات مميزة، كل يوم</div>
        <a className="top-header-phone" href="tel:+201017232631">
          0101-723-2631
          <i className="bi bi-telephone"></i>
        </a>
      </div>
      <div className="middle-header">
        <form className="middle-header-search-box" onSubmit={handleSearch}>
          <i className="bi bi-search middle-header-search-icon" aria-hidden="true"></i>
          <input
            type="search"
            placeholder="ماذا ترید؟"
            aria-label="ابحث في المنتجات"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button type="submit" className="search-box-btn">ابحث</button>
        </form>
        <Link to="/cart" className="middle-header-shopping-cart">
          <span className="cart-label">سله التسوق</span>
          <i className="bi bi-cart3"></i>
          {cartItems.length > 0 && (
            <span className="cart-notification">{cartItems.length}</span>
          )}
        </Link>
      </div>
      <div className="navbar" style={{ right: toggle && "0" }}>
        <div className="navbar-close-icon">
          <button type="button" aria-label="إغلاق القائمة" onClick={() => setToggle(false)} className="navbar-close-button"><i className="bi bi-x-lg"></i></button>
        </div>
        <ul className="navbar-links">
          <Link to="/" className="navbar-link" onClick={() => setToggle(false)}>
            الصفحه الرئیسیه
          </Link>
          <Link
            to="/products"
            className="navbar-link"
            onClick={() => setToggle(false)}
          >
            الإلكترونيات و الموبايلات
          </Link>
          <Link
            to="/productBasis"
            className="navbar-link"
            onClick={() => setToggle(false)}
          >
            المنزل و المطبخ
          </Link>
          <Link
            to="/productClothes"
            className="navbar-link"
            onClick={() => setToggle(false)}
          >
            ملابس{" "}
          </Link>
          <Link
            to="/productBoots"
            className="navbar-link"
            onClick={() => setToggle(false)}
          >
            احذيه
          </Link>
          <Link to="/admin" className="navbar-link navbar-admin-link" onClick={() => setToggle(false)}>
            <i className="bi bi-sliders2"></i> الإدارة
          </Link>
        </ul>
      </div>
    </header>
  );
};

export default Header;
