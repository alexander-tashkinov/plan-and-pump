// ReactRoot.jsx
// Root component wiring presenters/views

import "../style.css";
import HomePresenter from "./homePresenter.jsx";
import ExplorePresenter from "./explorePresenter.jsx";
import { NavbarPresenter } from "./navbarPresenter.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";

export const ReactRoot = function ReactRoot({ model }) {
  return (
    <BrowserRouter>
      <NavbarPresenter />
      <Routes>
        <Route path="/" element={<HomePresenter model={model} />} />
        <Route path="/explore" element={<ExplorePresenter />} />
      </Routes>
    </BrowserRouter>
  );
};
