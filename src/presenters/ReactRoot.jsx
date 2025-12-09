
// ReactRoot.jsx
// Root component wiring presenters/views

import "../style.css";
import HomePresenter from "./homePresenter.jsx";
import ExplorePresenter from "./explorePresenter.jsx";
import PlansPresenter from "./plansPresenter.jsx";
import ProfilePresenter from "./profilePresenter.jsx";
import { NavbarPresenter } from "./navbarPresenter.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { EditWorkoutPresenter } from "./editWorkoutPresenter.jsx";

export const ReactRoot = function ReactRoot({ model }) {
  return (
    <BrowserRouter>
      <NavbarPresenter model = {model}/>
      <Routes>
        <Route path="/" element={<HomePresenter model={model} />} />
        <Route path="/login" element={<HomePresenter model={model} initialMode="login" />} />
        <Route path="/explore" element={<ExplorePresenter model = { model } />} />
        <Route path="/plans" element={<PlansPresenter model = {model}/>} />
        <Route path="/profile" element={<ProfilePresenter model = {model}/>} />
        <Route path="/edit" element = {<EditWorkoutPresenter model = {model}/>}/>
      </Routes>
    </BrowserRouter>
  );
};
