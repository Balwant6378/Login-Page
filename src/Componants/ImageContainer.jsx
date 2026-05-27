import css from "./ImageContainer.module.css";
import image from "./image1.png";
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
      <img className={css["img"]} src={image} alt="" />
    </div>
  );
};

export default ImageContainer;
