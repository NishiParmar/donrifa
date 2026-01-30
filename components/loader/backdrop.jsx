// Main React Components
import React from "react";

// Materia;-UI Components
import Backdrop from "@material-ui/core/Backdrop";
import CircularProgress from "@material-ui/core/CircularProgress";
import { makeStyles } from "@material-ui/core/styles";

// Color
import { THEME_COLOR } from "../../lib/config";

const useStyles = makeStyles((theme) => ({
  backdrop: {
    zIndex: theme.zIndex.drawer + 1,
    color: "#fff",
  },
}));

export default function BackdropLoader() {
  const classes = useStyles();

  return (
    <Backdrop className={classes.backdrop} open={true}>
      <CircularProgress
        color={THEME_COLOR}
        thickness={3}
        style={{ height: "55px", width: "55px" }}
      />
    </Backdrop>
  );
}
