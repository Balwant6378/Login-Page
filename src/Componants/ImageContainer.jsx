import css from "./style/ImageContainer.module.css";
import image from "../assets/image1.png";
const ImageContainer = () => {
  return (
    <div className={css["image-container"]}>
      <p className={css["text-heading"]}>
        Simplify <br /> management with our dashboard
      </p>
      <p className={css["text-detail"]}>
        Simplify your e-commerce management with our user-friendly admin
        deshboard
      </p>
      <img className={css["image"]} src={image} alt="" />
    </div>
  );
};

export default ImageContainer;
