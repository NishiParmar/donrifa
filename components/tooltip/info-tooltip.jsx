import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import Button from "@material-ui/core/Button";
import Tooltip from "@material-ui/core/Tooltip";
import Wrapper from "../../hoc/wrapper";

// jsx style component
import _JSXStyle from "styled-jsx/style";

const useStyles = makeStyles((theme) => ({
  button: {
    // margin: theme.spacing(1)
    position: "absolute",
    top: "-1px",
    fontSize: "11px",
    right: "-16px",
    color: "#999",
    "&:hover": {
      background: "transparent",
    },
    "&:focus": {
      outline: "none",
    },
  },
  customWidth: {
    maxWidth: 500,
  },
  noMaxWidth: {
    maxWidth: "none",
  },
}));

const longText = `
Aliquam eget finibus ante, non facilisis lectus. Sed vitae dignissim est, vel aliquam tellus.
Praesent non nunc mollis, fermentum neque at, semper arcu.
Nullam eget est sed sem iaculis gravida eget vitae justo.
`;

export default function InfoTooltip(props) {
  const classes = useStyles();

  return (
    <Wrapper>
      <Tooltip
        title={props.tooltipContent}
        enterTouchDelay={10}
        onClick={(event) => {
          event.stopPropagation();
          event.preventDefault();
        }}
      >
        <Button className={classes.button}>{props.children}</Button>
      </Tooltip>
      <style jsx>
        {`
          :global(.MuiTooltip-tooltip) {
            background: ${props.color} !important;
            max-width: 15.373vw;
          }
          :global(.MuiTooltip-arrow) {
            color: ${props.color} !important;
          }
          :global(.MuiTooltip-tooltipPlacementBottom) {
            margin: 0.585vw 0;
          }
          :global(.MuiTooltip-tooltipPlacementTop) {
            margin: 0.585vw 0;
          }
          :global(.MuiTooltip-tooltipPlacementRight) {
            max-width: 12.445vw;
            margin: 0 0.585vw;
          }
        `}
      </style>
    </Wrapper>
  );
}
