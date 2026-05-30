import css from "./style/LoginDetail.module.css";
import Logo from "./Logo";
import InputComponant from "./InputComponant";
import { useState } from "react";

const LoginDetail = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleChangeEmail = (e) => {
    setEmail(e.target.value);
  };
  const handleChangePass = (e) => {
    setPassword(e.target.value);
  };
  return (
    <div className={css.loginDetail}>
      <Logo></Logo>
      <InputComponant
        handleChangeEmail={handleChangeEmail}
        handleChangePass={handleChangePass}
      ></InputComponant>
    </div>
  );
};

export default LoginDetail;
