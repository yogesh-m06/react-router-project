import React from "react";

import Home from "./components/Home";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import Product from "./components/Product";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Produatlist from "./components/Produatlist";
import Productdetails from "./components/Productdetails";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";

import NavBar from "./components/NovBar";
import Newproduct from "./components/Newproduct";
import UpDateProject from "./components/UpDateProject";

const App = () => {
  return (
    <div className="app">
      <Router>
        <NavBar />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/Product" element={<Product />}>
            <Route index element={<Produatlist />} />

            <Route path="list" element={<Produatlist />} />

            <Route path="details" element={<Productdetails />} />
          </Route>

          <Route path="/NewProduct" element={<Newproduct />} />
          <Route path="/UpDateProject/:id" element={<UpDateProject />} />

          <Route path="/Login/:newuser" element={<Login />} />

          <Route path="/SignUp" element={<SignUp />} />
        </Routes>
      </Router>
    </div>
  );
};

export default App;
