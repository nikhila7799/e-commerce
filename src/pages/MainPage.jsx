import React from "react";
import Banner from "../shoppingfolder/components/Banner";
import Collections from "../shoppingfolder/components/collections";
import Footer from "../Footer";
import Header from "../header";

import { Gents, Ladies } from "./data";
import WomenCollection from "../Womencollections";

const MainPage = () => {
  return (
    <div>
      <Header />
      <Banner />
      <Collections collection={Gents} />
      <WomenCollection collection={Ladies} />
      <Footer />
    </div>
  );
};

export default MainPage;
