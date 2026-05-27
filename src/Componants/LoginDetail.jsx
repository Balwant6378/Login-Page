import css from "./LoginDetail.module.css";
import Logo from "./Logo";
import InputComponant from "./InputComponant";
const LoginDetail = () => {
  return (
    <div className={css["login-detail-container"]}>
      <Logo></Logo>
      <InputComponant></InputComponant>
    </div>
  );
};

export default LoginDetail;
