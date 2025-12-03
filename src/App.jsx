import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
//import { initAuthListener } from "./state/slices/userSlice.js";

import { Routes, Route } from "react-router-dom";
import { Home } from "./views/home.jsx";
import Explore from "./views/explore.jsx";

const App = () => {
  //const dispatch = useDispatch();
  //const user = useSelector((state) => state.user.user);

  //useEffect(() => {
  //  dispatch(initAuthListener());
  //}, [dispatch]);

  return (
    <div >
      <h1>PlanPump</h1>
      {/* <p>{user ? `Signed in as ${user.email}` : "Not signed in"}</p> */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
      </Routes>
    </div>
  );
};

export default App;
