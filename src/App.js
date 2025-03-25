import logo from "./logo.svg";
import "./App.css";
import { HomePage } from "./components/home-page/home-page";
import { Header } from "./components/header/header";
import { Footer } from "./components/footer/footer";
import { Customersignup } from "./components/customersignupp/customersignup";
// import { Cart } from './components/cart/cart';
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Signup from './components/customer-sign-up/customer-signup';
// import { CustomerLogin } from "./components/customerloginpage/customerlogin";
import OrderSuccess from "./components/checkoutpage/checkout";
import MyProfile from "./components/myprofilepage/myprofile";
import { Cart } from "./components/cart/cart";
import MyOrders from "./components/myorders/myorders";
// import { fishProducts } from "./components/home-page/home-page";
export let fishProducts=[]
function App() {
  const [cartList, setCartList] = useState([]);
  const [isCartOpened, setIsCartOpened] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [isLogin,setIsLogin]=useState(false)
  const [username, setusername] = useState("");
  const [displayedPopupList, setDisplayedPopupList] = useState([]);
  const [displayedList, setDisplayedList] = useState([]);
  const [display, setDisplay] = useState([]);
  console.log(username);
  useEffect(() => {
    console.log("cart", cartList);
  }, [cartList]);
useEffect(()=>{
  const getDetails=async ()=>{
    const a="http://127.0.0.1:5000/api/products"
    const b={
      method:"GET"

    }
    const c=await fetch(a,b)
    try{
    if (c.ok){
      const d=await c.json()
      fishProducts=[...d]
      setDisplayedList(d)
      setDisplay(d)
    }
    else{
      console.log("error")
    }
  }
  catch (e){
    console.log(e.message)
  }
  
  }
  getDetails()
},[])

  return (
    <BrowserRouter>
      <div>
        <Header
          setIsCartOpened={setIsCartOpened}
          cartList={cartList}
          setIsSignup={setIsSignup}
          username={username}
          setusername={setusername}
          isLogin={isLogin}
          setIsLogin={setIsLogin}
        />
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                cartList={cartList}
                setCartList={setCartList}
                isCartOpened={isCartOpened}
                setIsCartOpened={setIsCartOpened}
                isSignup={isSignup}
                setIsSignup={setIsSignup}
                displayedPopupList={displayedPopupList}
                setDisplayedPopupList={setDisplayedPopupList}
                displayedList={displayedList}
                setDisplayedList={setDisplayedList}
                display={display}
                setDisplay={setDisplay}
              />
            }
          />
          {/* <Route
            path="/customer/login"
            element={<CustomerLogin setIsSignup={setIsSignup} />}
          /> */}
          <Route
            path="/my/profile"
            element={
              <MyProfile setusername={setusername} cartList={cartList} />
            }
          />
          <Route path="/my/orders" element={<MyOrders cartList={cartList} />} />
          <Route path="/order/success" element={<OrderSuccess />} />
        </Routes>
        {isCartOpened && (
          <Cart
            cartList={cartList}
            setIsCartOpened={setIsCartOpened}
            setDisplay={setDisplay}
            setCartList={setCartList}
            setDisplayedList={setDisplayedList}
            setDisplayedPopupList={setDisplayedPopupList}
            display={display}
            displayedList={displayedList}
            displayedPopupList={displayedPopupList}
          />
        )}

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
