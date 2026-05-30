import logo from "../assets/logo.png";
import css from "./style/Logo.module.css";
const Logo = () => {
  return (
    <div className={css["logo-container"]}>
      <img className={css["logo-img"]} src={logo} alt="" />
      <p className={css["site-name"]}>E Spurt</p>
    </div>
  );
};

export default Logo;
