import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import MainComponant from "./Componants/MainComponant";
import css from "./App.module.css";
function App() {
  return (
    <>
      <div className={css["main-container"]}>
        <MainComponant></MainComponant>
      </div>
    </>
  );
}

export default App;
