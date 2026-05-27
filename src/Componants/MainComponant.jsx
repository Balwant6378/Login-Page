import css from "./MainComponant.module.css";
import ImageContainer from "./ImageContainer";
import LoginDetail from "./LoginDetail";
const MainComponant = () => {
  return (
    <div className={css["main-componant-container"]}>
      <ImageContainer></ImageContainer>
      <LoginDetail></LoginDetail>
    </div>
  );
};
export default MainComponant;
