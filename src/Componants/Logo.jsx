import logo from "./logo.png";
import css from "./Logo.module.css";
const Logo = () => {
  return (
    <div className={css["logo-container"]}>
      <img className={css["logo-img"]} src={logo} alt="" />
      <p>E Spurt</p>
    </div>
  );
};

export default Logo;
