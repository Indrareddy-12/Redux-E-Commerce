import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { Store } from "./reduxStore/ProductsStore.js";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./Pages/Home.jsx";
import CartPage from "./Pages/CartPage.jsx";

const router=createBrowserRouter([{
  path:"/",
  index:true,
  element:<Home/>
},{
  path:'/cartPage',
  element:<CartPage/>
}

])
createRoot(document.getElementById("root")).render(
  <Provider store={Store}>
    <RouterProvider router={router}/>
    <App />
  </Provider>,
);
