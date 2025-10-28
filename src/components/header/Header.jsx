/** @format */

import React, { useEffect, useState } from "react";
import "./header.css";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../redux/apiCalls/productApiCall";

const Header = () => {

    const dispatch = useDispatch()
    const { products } = useSelector((state) => state.product);
  const { cartItems } = useSelector((state) => state.cart);

    useEffect(() => {
      dispatch(fetchProducts())
    }, []);

  const [toggle, setToggle] = useState(false);
  return (
    <header className="header">
      <div className="top-header">
        <div onClick={() => setToggle(true)} className="top-header-menu">
          <i className="bi bi-list"></i>
        </div>
        <div className="top-header-logo">
          <i className="bi bi-basket2"></i>
          ابن مصر
        </div>
        <div className="top-header-text">اهلا و سهلا بكم</div>
        <div className="top-header-phone">
          <a href="tel:+201017232631"> 0101-723-2631 </a>
          <i className="bi bi-telephone"></i>
        </div>
      </div>
      <div className="middle-header">
        <div className="middle-header-search-box">
          <input
            type="search"
            placeholder="ماذا ترید؟"
          />
          <button className="search-box-btn">ابحث</button>
        </div>
        <Link to="/cart" className="middle-header-shopping-cart">
          سله التسوق
          <i className="bi bi-cart3"></i>
          {cartItems.length > 0 && (
            <span className="cart-notification">{cartItems.length}</span>
          )}
        </Link>
      </div>
      <div className="navbar" style={{ right: toggle && "0" }}>
        <div className="navbar-close-icon">
          <i onClick={() => setToggle(false)} className="bi bi-x-lg"></i>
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
        </ul>
      </div>
    </header>
  );
};

export default Header;
