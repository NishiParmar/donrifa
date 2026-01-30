// Main React Components
import React, { useEffect, useState } from "react";
import _JSXStyle from "styled-jsx/style";

// Material UI components
import Popover from "@material-ui/core/Popover";

function PopoverItem(props) {

  // useEffect(() => {
  //   if (!props.open) {
  //     handleClose()
  //   }
  // })
  const [anchorEl, setAnchorEl] = useState(null);

  function handleClick(event) {
    document.body.classList.add("scrolling");
    props.handleHover ? props.handleHover() : "";
    setAnchorEl(event.currentTarget);
  }

  function handleHover(event) {
    document.body.classList.add("scrolling");
    setAnchorEl(event.currentTarget);
    props.handleHover ? props.handleHover() : "";
  }

  function handleClose() {
    document.body.classList.remove("scrolling");
    setAnchorEl(null);
    props.onClose ? props.onClose() : "";
  }

  return (
    <div>
      <a onMouseEnter={handleHover} onClick={handleClick}>
        {props.filterItem}
      </a>
      <Popover
        id="simple-popover"
        open={Boolean(anchorEl)}
        onClose={handleClose}
        anchorEl={anchorEl}
        className={`popper_container ${props.className}`}
        classes={{ paper: "MuiPopover-Paper" }}
      >
        {props.children}
      </Popover>

      <style jsx>{`
        :global(.popper_container) {
          top: 55px !important;
        }

        // :global(.scrolling) {
        //   height: 100vh;
        //   overflow-y: hidden;
        // }

        :global(.MuiPopover-Paper) {
          overflow-x: initial !important;
          position: relative;
          overflow-y: initial !important;
        }

        :global(.MuiPaper-elevation8) {
          box-shadow: none !important;
        }
      `}</style>
    </div>
  );
}

export default PopoverItem;
