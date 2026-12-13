import Footer from "./components/footer/Footet";
import Header from "./components/header/Header";
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Home from "./pages/home/Home";
import Cart from "./pages/cart/Cart";
import Products from "./pages/products/Products";
import SingleProduct from "./pages/single-product/SingleProduct";
import SpecialOfferPage from "./pages/special-offer-page/SpecialOfferPage";
import ProductBasis from "./pages/products/category/ProductBasis";
import ProductClothes from "./pages/products/category/ProductClothes";
import ProductBoots from "./pages/products/category/ProductBoots";
import Productions from "./components/special-offers/Productions";
import Production from "./pages/special-offer-page/Productions";
import Admin from "./pages/admin/Admin";


function App() {
  return (
    <BrowserRouter className="App">
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="/" element={ <> <Header/> <Home/> <Footer/> </>} />
        <Route path="/cart" element={ <> <Header/> <Cart/> <Footer/> </>} />
        <Route path="/products" element={ <> <Header/> <Products/> <Footer/> </>} />
        <Route path="/productBasis" element={ <> <Header/> <ProductBasis/> <Footer/> </>} />
        <Route path="/productClothes" element={ <> <Header/> <ProductClothes/> <Footer/> </>} />
        <Route path="/productBoots" element={ <> <Header/> <ProductBoots/> <Footer/> </>} />
        <Route path="/products/:id" element={ <> <Header/> <SingleProduct/> <Footer/> </>} />
        <Route path="/productions" element={ <> <Productions/> <Footer/> </>} />
        <Route path="/special-offers/:id" element={ <> <Header/> <SpecialOfferPage/> <Footer/> </>} />
        <Route path="/productions/:id" element={ <> <Header/> <Production/> <Footer/> </>} />
        <Route path='*' element={<div style={{display:'flex', alignItems:'center', flexDirection:'column', }}><h1 style={{color:'red', fontSize:'50px' ,fontWeight:'bold'}}>ERROR 505 </h1> <h3 >Page Not Found</h3></div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
