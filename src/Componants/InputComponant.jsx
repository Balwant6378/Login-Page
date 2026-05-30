import css from "./style/InputComponant.module.css";
import gphoto from "../assets/gphoto.png";
import fphoto from "../assets/fphoto.png";

const InputComponant = ({ handleChangeEmail, handleChangePass }) => {
  return (
    <>
      <h3>Welcome Back</h3>
      <p className={css["text"]}>please login to your account</p>
      <input
        className={`col-12 ${css["input1"]}`}
        type="email"
        placeholder="Enter your Email"
        onChange={handleChangeEmail}
      />
      <input
        className={`col-12 ${css["input2"]}`}
        type="password"
        placeholder="Password"
        onChange={handleChangePass}
      />
      <p className={css["forget-pass"]}>Forget Password?</p>
      <button className={css["btn"]} onClick={handleChangeEmail, handleChangePass}>
        Login
      </button>
      <p className={css["or-login"]}>
        --------------Or Login with---------------
      </p>
      <div className={css["btn-container"]}>
        <button className={css["Gbtn"]}>
          <img className={css["gimg"]} src={gphoto} alt="" /> Google
        </button>
        <a href=""></a>
        <button className={css["Fbtn"]}>
          <img className={css["fimg"]} src={fphoto} alt="" />
          Facebook
        </button>
      </div>
      <p className={css["no-account"]}>
        Don't have an account?
        <a className={css["sign-up"]} href="#">
          Signup
        </a>
      </p>
      <p>{handleChangeEmail,handleChangePass}</p>
    </>
  );
};

export default InputComponant;
