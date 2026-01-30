// Main react Components
import React from "react";

import CircularProgress from "@material-ui/core/CircularProgress";

export default function CircularUnderLoad(props) {
  let { loaderStyle, thickness } = props;
  loaderStyle = loaderStyle ? { ...loaderStyle } : {};

  return (
    <CircularProgress
      disableShrink
      thickness={thickness || 5}
      style={{ height: "55px", width: "55px", ...loaderStyle }}
    />
  );
}
