
// ReactRoot.jsx
// Root component wiring presenters/views

import "../style.css";
import { observer } from "mobx-react-lite";
import HomePresenter from "./homePresenter.jsx";
import ExplorePresenter from "./explorePresenter.jsx";
import ProfilePresenter2 from "./profilePresenter2.jsx";
import { NavbarPresenter } from "./navbarPresenter.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom"
import EditWorkoutPresenter from "./editWorkoutPresenter.jsx";
import { SuspenseView } from "../views/suspenseView.jsx";

export const ReactRoot = observer(function ReactRoot({ model }) {
  if (!model?.firebase?.authReady) {
    return <SuspenseView promise={true} />;
  }

  return (
    <BrowserRouter>
      <NavbarPresenter model = {model}/>
      <Routes>
        <Route path="/" element={<HomePresenter model={model} />} />
        <Route path="/login" element={<HomePresenter model={model} initialMode="login" />} />
        <Route path="/explore" element={<ExplorePresenter model = { model } />} />
        <Route path="/profile" element={<ProfilePresenter2 model = {model}/>} />
        <Route path="/edit" element = {<EditWorkoutPresenter model = {model}/>}/>
        <Route path="/history" element={<ProfilePresenter2 model={model} />} />
      </Routes>
    </BrowserRouter>
  );
});
