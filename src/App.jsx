import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
//import { initAuthListener } from "./state/slices/userSlice.js";

import { Routes, Route } from "react-router-dom";

import HomePresenter from "./presenters/homePresenter.jsx";
import ExplorePresenter from "./presenters/explorePresenter.jsx";
import { NavbarPresenter } from "./presenters/navbarPresenter.jsx";

const App = () => {
  //const dispatch = useDispatch();
  //const user = useSelector((state) => state.user.user);

  //useEffect(() => {
  //  dispatch(initAuthListener());
  //}, [dispatch]);

  return (
    <div >
      {/* <p>{user ? `Signed in as ${user.email}` : "Not signed in"}</p> */}

      <NavbarPresenter />
      <Routes>
        <Route path="/" element={<HomePresenter />} />
        <Route path="/explore" element={<ExplorePresenter />} />
      </Routes>
    </div>
  );
};

export default App;
