import React from "react";
import Head from "next/head";

import TAGMANAGER1 from "./tagmanager/tagmanager-1";

export default ({ name }) => {
  return <Head>{name === "TAGMANAGER1" && <TAGMANAGER1 />}</Head>;
};
