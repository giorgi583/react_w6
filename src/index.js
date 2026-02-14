import React, { useState } from "react";
import ReactDom from "react-dom/client";

// components
import GifSearch from "./components/GifSearch";
import Notifications from "./components/Notifications";
// context
import { context } from "./context/context";
import "./style.css";

export const App = () => {
  const notifications = [
    "you are followed",
    "someone liked your comment",
    "dato invited you to like events...",
  ];
  return (
    <div>
      <GifSearch />
      <context.Provider value={[notifications]}>
        <Notifications></Notifications>
      </context.Provider>
    </div>
  );
};
const root = ReactDom.createRoot(document.getElementById("root"));
root.render(<App></App>);
