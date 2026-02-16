import { Route, Routes } from "react-router-dom";
import { Header, Footer } from "../Components/Layout";
import {
  AccessDenied,
  AuthenticationTest,
  AuthenticationTestAdmin,
  OrderConfirmed,
  Home,
  Login,
  MenuItemDetails,
  NotFound,
  Payment,
  Register,
  ShoppingCart,
  MyOrders,
  OrderDetails,
  MenuItemList,
  MenuItemUpsert,
} from "../Pages";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useGetShoppingCartQuery } from "../apis/shoppingCartApi";
import { setShoppingCart } from "../Storage/Redux/shoppingCartSlice";
import { userModel } from "../Interfaces";
import jwtDecode from "jwt-decode";
import { setLoggedInUser } from "../Storage/Redux/userAuthSlice";
import { RootState } from "../Storage/Redux/store";

function App() {
  const dispatch = useDispatch();
  const userData = useSelector((state: RootState) => state.userAuthStore);
  const { data, isLoading } = useGetShoppingCartQuery(userData.id);

  useEffect(() => {
    if (!isLoading) {
      // console.log(data.result);
      dispatch(setShoppingCart(data.result?.cartItems));
    }
  }, [data]);
  /* 
this useEffect to keep the user logged in if we refresh the 
page cause redux store it can be emoty after refreshing page
but localStorae it still has the token so will get token back 
and will dispatch action to keep loged in 
*/
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const { fullName, id, email, role }: userModel = jwtDecode(token);
      dispatch(setLoggedInUser({ fullName, id, email, role }));
    }
  }, []);

  return (
    <div>
      <Header />
      <div className="pb-5">
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route
            path="/menuItemDetails/:menuItemId"
            element={<MenuItemDetails />}
          ></Route>
          <Route path="/shoppingCart" element={<ShoppingCart />}></Route>
          <Route path="/register" element={<Register />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route
            path="/authentication"
            element={<AuthenticationTest />}
          ></Route>
          <Route
            path="/authorization"
            element={<AuthenticationTestAdmin />}
          ></Route>
          <Route path="/accessDenied" element={<AccessDenied />}></Route>
          <Route path="/payment" element={<Payment />}></Route>
          <Route
            path="/order/orderconfirmed/:id"
            element={<OrderConfirmed />}
          ></Route>
          <Route path="/order/myOrders" element={<MyOrders />}></Route>
          <Route
            path="/order/orderDetails/:id"
            element={<OrderDetails />}
          ></Route>
          <Route
            path="/menuItem/menuitemlist"
            element={<MenuItemList />}
          ></Route>
          <Route
            path="/menuitem/menuitemupsert/:id"
            element={<MenuItemUpsert />}
          ></Route>
          <Route
            path="/menuitem/menuitemupsert"
            element={<MenuItemUpsert />}
          ></Route>
          <Route path="*" element={<NotFound />}></Route>
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
