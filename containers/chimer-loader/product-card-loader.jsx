import React from "react";

import SectionLoader from "../../components/loader/chimers";
import SectionLoaderHome from "../../components/loader/chimers-home"
const ProductCardLoader = props => {
  if (props.isHome) {
    return <SectionLoaderHome {...props} />;
  } else {
    return <SectionLoader {...props} />;
  }
};

export default ProductCardLoader;
