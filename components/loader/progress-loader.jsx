import React from "react";
import clsx from "clsx";
import { makeStyles } from "@material-ui/core/styles";
import CircularProgress from "@material-ui/core/CircularProgress";
import Button from "@material-ui/core/Button";
import _JSXStyle from "styled-jsx/style";
import { WHITE_COLOR, THEME_COLOR, FONT_FAMILY_IM, BLACK_COLOR, FONT_FAMILY_LIGHT, FONT_FAMILY, FONT_FAMILY3_REGULAR } from "../../lib/config";
import Wrapper from "../../hoc/wrapper";

const useStyles = makeStyles((theme) => ({
  root: {
    display: "flex",
    alignItems: "center",
    width: "100%",
    fontFamily: `${FONT_FAMILY_IM}`,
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
      color: BLACK_COLOR,
    },
    "&:focus": {
      backgroundColor: THEME_COLOR,
      color: WHITE_COLOR,
    },
  },
  buttonProgress: {
    color: THEME_COLOR,
    position: "absolute",
    top: "50%",
    left: "50%",
    marginTop: -12,
    marginLeft: -12,
    "&:hover": {
      backgroundColor: THEME_COLOR,
      opacity: 0.9,
    },
  },
}));

export default function CircularProgressButton(props) {
  const classes = useStyles();
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const timer = React.useRef();

  const buttonClassname = clsx({
    [classes.buttonSuccess]: success,
  });

  React.useEffect(() => {
    return () => {
      clearTimeout(timer.current);
    };
  }, []);

  function handleButtonClick() {
    if (!loading) {
      setSuccess(false);
      setLoading(true);
      timer.current = setTimeout(() => {
        setSuccess(true);
        setLoading(false);
      }, 2000);
    }
  }

  const { buttonText, type, styles, btnCss = "" } = props;

  return (
    <Wrapper>
      <div className={`${classes.root} progressLoader`}>
        <div className={classes.wrapper}>
          <Button
            variant="contained"
            // color="primary"
            className={buttonClassname + `c_button CircularProgresBtn ${btnCss}`}
            disabled={props.loading || props.disabled}
            onClick={props.onClick}
            type={type || "button"}
            style={styles ? { ...styles } : {}}
          >
            {buttonText}
          </Button>
          {props.loading && (
            <CircularProgress size={24} className={classes.buttonProgress} />
          )}
        </div>
      </div>

      <style jsx>
        {`
          :global(.progressLoader .MuiButton-contained:hover) {
            background-color: ${THEME_COLOR} !important;
            opacity: 0.7;
            transition: 0.4s;
          }

          :global(.progressLoader .MuiButton-contained:focus) {
            background-color: ${THEME_COLOR} !important;
            color: ${BLACK_COLOR} !important;
          }

          :global(.progressLoader .MuiButton-contained:active) {
            background-color: ${THEME_COLOR} !important;
            color: ${BLACK_COLOR} !important;
          }

          :global(.progressLoader .MuiButton-contained) {
            background-color: ${THEME_COLOR}!important;
            color: ${BLACK_COLOR} !imporatant;
            border-radius: 4px;
          }

          :global(.progressLoader .MuiButton-contained.Mui-disabled) {
            color: #85868F;
            box-shadow: none !important;
            background-color: #C9CBDD!important;
            width:100%;
            border-radius: 4px !important;
          }

          :global(.c_button span) {
            font-family: ${FONT_FAMILY3_REGULAR} !important;
            // color:#85868F;
            font-size: 18px;
          }
          :global(.CircularProgresBtn .MuiButtonBase-root){
            width:100% !important;
            border-radius: 4px !important;
          }
        `}
      </style>
    </Wrapper>
  );
}
