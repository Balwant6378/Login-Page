import css from "./MainComponant.module.css";
import ImageContainer from "./ImageContainer";
const MainComponant = () => {
  return (
    <div className={css["main-componant-container"]}>
      <ImageContainer></ImageContainer>
    </div>
  );
};
export default MainComponant;
