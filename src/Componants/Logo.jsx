import logo from "./logo.png";
import css from "./Logo.module.css";
const Logo = () => {
  return (
    <div className={css["logo-container"]}>
      <img className={css["logo-img"]} src={logo} alt="" />
      <p className={css["site-name"]}>E Spurt</p>
    </div>
  );
};

export default Logo;
