import css from "./InputComponant.module.css";
import gphoto from "./gphoto.png";
import fphoto from "./fphoto.png";

const InputComponant = () => {
  return (
    <>
      <h3>Welcome Back</h3>
      <p className={css["text"]}>please login to your account</p>
      <div>
        <input
          className={`col-12 ${css["input1"]}`}
          type="text"
          placeholder="Enter your Email"
        />
        <input
          className={`col-12 ${css["input2"]}`}
          type="password"
          placeholder="Password"
        />
      </div>
      <p className={css["forget-pass"]}>Forget Password?</p>
      <button type="submit" className={css["btn"]}>
        Login
      </button>
      <p className={css["or-login"]}>
        --------------Or Login with---------------
      </p>
      <div className={css["btn-container"]}>
        <button className={css["Gbtn"]}>
          {" "}
          <img className={css["gimg"]} src={gphoto} alt="" srcset="" /> Google
        </button>
        <button className={css["Fbtn"]}>
          {" "}
          <img className={css["fimg"]} src={fphoto} alt="" srcset="" />
          Facebook
        </button>
      </div>
      <p className={css["no-account"]}>
        Don't have an account?
        <a className={css["sign-up"]} href="#">
          Signup
        </a>
      </p>
    </>
  );
};

export default InputComponant;
