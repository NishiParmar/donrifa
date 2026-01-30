import React from "react";
import Head from "next/head";

import FACEBOOK_PIXEL_1 from "./facebook/pixel-1";
import FACEBOOK_PIXEL_2 from "./facebook/pixel-2";
import FACEBOOK_PIXEL_3 from "./facebook/pixel-3";

export const PIXEL1 = ({ name }) => {
  return <Head>{name === "FACEBOOK_PIXEL_1" && <FACEBOOK_PIXEL_1 />}</Head>;
};

export const PIXEL2 = ({ name }) => {
  return <Head>{name === "FACEBOOK_PIXEL_2" && <FACEBOOK_PIXEL_2 />}</Head>;
};

export const PIXEL3 = ({ name }) => {
  return <Head>{name === "FACEBOOK_PIXEL_3" && <FACEBOOK_PIXEL_3 />}</Head>;
};
