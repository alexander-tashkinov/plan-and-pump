import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { initAuthListener } from "./state/slices/userSlice.js";

const App = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.user);

  useEffect(() => {
    dispatch(initAuthListener());
  }, [dispatch]);

  return (
    <div >
      <h1>PlanPump</h1>
      <p>{user ? `Signed in as ${user.email}` : "Not signed in"}</p>
    </div>
  );
};

export default App;
