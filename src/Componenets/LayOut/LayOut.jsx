import { Outlet } from "react-router-dom";
import Header from "../Header/Header";
import LowerHeader from "../Header/LowerHeader";
import Footer from "../Footer/Footer";

function LayOut() {
  return (
    <div>
      <Header />
      <LowerHeader/>
      <Outlet /> 
      <Footer />
    </div>
  );
}

export default LayOut;
