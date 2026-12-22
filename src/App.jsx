import { Outlet, Route, Routes } from "react-router-dom";
import App2 from "./App2";
import "./Style.css";
import Athena from "./components/Athena";
import Button from "./components/Button";
import CardShop from "./components/CardShop";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import { products } from "./components/Products";
import PropsShow from "./components/PropsShow";
import UserCard from "./components/UserCard";
import Netflix from "./pages/Netflix";
import ProductGrid from "./components/ProductsGrids";
import Counter from "./components/Counter";
import StateBasics from "./components/StateBasics";
import Todolist from "./components/Todolist";
import ApiProducts from "./pages/ApiProducts";
import Blogs from "./pages/Blogs";
import News from "./pages/News";
import ProductDetail from "./components/ProductDetail";
import Login from "./pages/Login";
import UserDashboard from "./pages/user/UserDashboard";
import UserRoutes from "./routes/UserRoutes";
import { useState } from "react";

function App() {
  const users = [
    {
      name: "aron angdembe",
      age: 23,
      address: "sankhamul",
      isMarried: false,
    },
    {
      name: "amosh shrestha",
      age: 18,
      address: "balaju",
      isMarried: false,
    },
    {
      name: "roshan khan",
      age: 23,
      address: "kalanki",
      isMarried: false,
    },
    {
      name: "manish giri",
      age: 19,
      address: "jhapa",
      isMarried: false,
    },
  ];

  const cars = {
    brand: "bmw",
  };

  const { brand } = cars;

  const numbers = [1, 2, 3, 44, 55, 66, 77];

  const userbelow20 = users.filter((item, index) => item.age < 20);
  const abc = numbers.map((item, index) => item);

  
  return (
    <>
      



      <Routes>
       <Route path="/" element = {<div>
        <Navbar />
            <Outlet/>
       </div>}>
         <Route index element={<Athena  />} />
        <Route path="products" element={<ProductGrid />} />
        <Route path="athena" element={<Athena />} />
        <Route path="cards" element={<PropsShow />} />
        <Route path="services" element={<Netflix />} />
        <Route path="netflix" element={<Netflix />} />
        <Route path="counter" element={<Counter />} />
        <Route path="state" element={<StateBasics />} />
        <Route path="todo" element={<Todolist />} />
        <Route path="api" element={<ApiProducts />} />
        <Route path="blogs" element={<Blogs />} />
        <Route path="news" element={<News />} />
        <Route path="login" element={<Login />} />
        <Route path="products/:id" element = {<ProductDetail/>}/>
        {/* <Route path="course/:name/:age" element={<Athena />} /> */}
        {/* <Route path="jpt" element={<h1>Jpt ko page</h1>} /> */}
        <Route path="*" element= {<h1>Page not found</h1>}/>
       </Route>


        <Route path="user" element = {<UserRoutes/>  } >

        <Route path="profile" element = {<h1>User profile page</h1>}/>
        <Route path="dashboard" element = {<UserDashboard/>}/>

        </Route>

      </Routes>
      {/* <Footer /> */}


      {/* {
    id: 4,
    name: "Cotton T-Shirt",
    price: 19.99,
    category: "Clothing",
    stock: 50,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  }, */}

      {/* <div className="cardsss">
    {products.map((item,index)=>(
 <ProductCard item = {item}/>
  ))}
  </div> */}


    </>
  );
}

export default App;
