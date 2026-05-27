import css from "./ImageContainer.module.css";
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
    </div>
  );
};

export default ImageContainer;
