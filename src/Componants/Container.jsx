import css from "./style/container.module.css";
import ImageContainer from "./ImageContainer";
import LoginDetail from "./LoginDetail";

const Container = () => {
  return (
    <div className={css["container"]}>
      <ImageContainer></ImageContainer>
      <LoginDetail></LoginDetail>
    </div>
  );
};

export default Container;
