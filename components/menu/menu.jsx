import React from "react";
import { withStyles } from "@material-ui/core/styles";
import Button from "@material-ui/core/Button";
import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";

import _JSXStyle from "styled-jsx/style";

const StyledMenu = withStyles({
  paper: {
    // border: "1px solid #d3d4d5"
  },
})((props) => (
  <Menu
    elevation={0}
    getContentAnchorEl={null}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "center",
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "center",
    }}
    {...props}
    className="menu_container"
  />
));

export default function CustomizedMenus(props) {
  const [anchorEl, setAnchorEl] = React.useState(null);

  function handleClick(event) {
    props.handleHover ? props.handleHover() : "";
    setAnchorEl(event.currentTarget);
  }

  const Closemenu=()=>{
    setAnchorEl(false)
  }

  function handleHover(event) {
    props.handleHover ? props.handleHover() : "";
    setAnchorEl(event.currentTarget);
  }

  function handleClose() {
    setAnchorEl(null);
    props.onClose ? props.onClose() : "";
  }

  const { menuLabel, left } = props;

  return (
    <div>
      <Button
        aria-controls="customized-menu"
        aria-haspopup="true"
        variant="contained"
        style={{
          backgroundColor: "transparent !important",
          boxShadow: "none",
          textTransform: "capitalize",
        }}
        className={`menuLabel ${props.className}`}
        onClick={handleClick}
        onMouseEnter={props.isHoverEnable ? handleHover : null}
      >
        {menuLabel}
      </Button>

      <StyledMenu
        id="customized-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        <div className="locPointer"></div>
        <div onClick={Closemenu}>{props.children}</div>
        
      </StyledMenu>

      <style jsx>{`
        :global(#customized-menu) {
          cursor: pointer;
        }

        :global(.MuiPopover-root > div:nth-child(1)) {
          background-color: rgba(0, 0, 0, 0.3) !important;
        }

        :global(.menuLabel) {
          background-color:transparent !important;
        }

        :global(.MuiPopover-paper) {
          overflow-x: initial !important;
          overflow-y: initial !important;
        }

        :global(.menu_container) {
          top: 10px !important;
        }

        :global(.MuiList-padding) {
          padding-top: 0px !important;
          padding-bottom: 0px !important;
        }

        .locPointer {
          position: absolute;
          width: 20px;
          height: 20px;
          transform: rotate(45deg);
          background: white;
          z-index: 1;
          margin-top: -6px;
          top: 0;
          left: ${left};
        }
      `}</style>
    </div>
  );
}
