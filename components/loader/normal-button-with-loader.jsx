import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import CircularProgress from "@material-ui/core/CircularProgress";
import _JSXStyle from "styled-jsx/style";
import { WHITE_COLOR, THEME_COLOR, BLACK_COLOR, FONT_FAMILY2 } from "../../lib/config";
import Wrapper from "../../hoc/wrapper";
import Button from "../../components/button/button";

const useStyles = makeStyles((theme) => ({
  root: {
    display: "flex",
    alignItems: "center",
    width: "100%",
    fontFamily: `"Poppins", "clanpro-medium", "sans-serif" !important`,
  },
  wrapper: {
    margin: "10px 0",
    position: "relative",
    width: "100%",
  },
  buttonSuccess: {
    backgroundColor: THEME_COLOR,
    textTransform: "capitalize",
    "&:hover": {
      backgroundColor: THEME_COLOR,
      opacity: 0.9,
    },
    "&:active": {
      backgroundColor: THEME_COLOR,
      color: WHITE_COLOR,
    },
    "&:focus": {
      backgroundColor: THEME_COLOR,
      color: WHITE_COLOR,
    },
  },
  buttonProgress: {
    color: THEME_COLOR,
    // position: "absolute",
    // top: "50%",
    // left: "50%",
    // margin: '-7px 0px',
    // marginLeft: -12,
    "&:hover": {
      backgroundColor: THEME_COLOR,
      opacity: 0.9,
    },
  },
}));

export default function NormalProgressButton(props) {
  const classes = useStyles();
  const { buttonText, type, styles, review, driverrating } = props;

  return (
    <Wrapper>
      <Button
        className={
          driverrating
            ? "adddriverBtn"
            : review
            ? "addreviewBtn"
            : "addMoneyBtn"
        }
        disabled={props.loading || props.disabled}
        onClick={props.onClick}
        type={type || "button"}
        style={styles ? { ...styles } : {}}
      >
        {props.loading ? (
          <CircularProgress size={24} className={classes.buttonProgress} />
        ) : (
          props.children
        )}
      </Button>

      {/* {props.loading && (
        <CircularProgress size={24} className={classes.buttonProgress} />
      )} */}

      <style jsx>
        {`
          :global(.addreviewBtn) {
            background: ${THEME_COLOR};
            color: ${WHITE_COLOR};
            opacity: 0.9;
            font-size: 20px;
            border-radius: 5px;
            padding: 10px 15px;
            border: 1px solid ${THEME_COLOR};
            width: auto;
          }

          :global(.addMoneyBtn) {
            background: ${THEME_COLOR};
            color: ${BLACK_COLOR};
            opacity: 0.9;
            font-family:${FONT_FAMILY2};
            font-size: 18px;
            border-radius: 5px;
            padding: 10px 15px;
            border: 1px solid ${THEME_COLOR};
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          :global(.adddriverBtn) {
            background: ${THEME_COLOR};
            color: ${WHITE_COLOR};
            opacity: 0.9;
            font-size: 11px;
            border-radius: 5px;
            padding: 10px 15px;
            border: 1px solid ${THEME_COLOR};
            position: absolute;
            right: 0;
            bottom: 15px;
            width: 100px;
          }

          :global(.addMoneyBtn:disabled, .addMoneyBtn.disabled) {
            color: rgba(0, 0, 0, 0.26) !important;
            background-color: rgba(0, 0, 0, 0.12) !important;
            border: rgba(0, 0, 0, 0.12) !important;
          }
        `}
      </style>
    </Wrapper>
  );
}
