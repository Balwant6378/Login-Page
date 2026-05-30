import { useLocation } from "react-router-dom";

function Home() {
  const location = useLocation();
  return (
    <div>
      <h1>Home Page</h1>
      <h2>Email:{location.state.email}</h2>
      <h2>Password:{location.state.password}</h2>
    </div>
  );
}
export default Home;
