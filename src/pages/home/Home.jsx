/** @format */

import React, { useEffect } from "react";
import Banner from "../../components/banner/Banner";
import Category from "../../components/category/Category";
import SpecialOffers from "../../components/special-offers/SpecialOffers";
import HeadingTitle from "../../components/slider/HeadingTitle";
import Slider from "../../components/slider/Slider";
import Brands from "../../components/brands/Brands";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts} from "../../redux/apiCalls/productApiCall";

const Home = () => {
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  const laptops = products.filter((p) => p.isLaptop === true && p.category === "mobiles");
  const mobiles = products.filter((p) => p.isLaptop === false && p.category === "mobiles");
  const basis = products.filter((p) =>p.category === "basis")
  const clothes = products.filter((p) => p.category === "clothes")
  const Boots = products.filter((p) =>p.category === "Boots")

  return (
    <>
      <Banner />
      <Category />
      <SpecialOffers />
      <HeadingTitle title="الجديد من اللابتوبات" />
      <Slider data={laptops} />
      <HeadingTitle title="الجديد من الهواتف" />
      <Slider data={mobiles} />
      <HeadingTitle title="الجديد من المنزل والمطبخ" />
      <Slider data={basis} />
      <HeadingTitle title="الجديد من الملابس" />
      <Slider data={clothes} />
      <HeadingTitle title="الجديد من الاحذيه" />
      <Slider data={Boots} />
      <HeadingTitle title="تسوق حسب الماركة" />
      <Brands />
    </>
  );
};

export default Home;
