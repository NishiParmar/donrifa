import React from "react";
import _JSXStyle from "styled-jsx/style";
import Image from "../image/image";

// imported Components
import { MOBILE_NEXTARROW, THEME_COLOR } from "../../lib/config";

let next_arrow = {
  background: "#aeaec5",
  position: "absolute",
  right: "25px",
  bottom: "25px",
  padding: "20px 15px",
  borderRadius: "60px"
};

let next_arrow_active = {
  background: THEME_COLOR,
  position: "absolute",
  right: "25px",
  bottom: "25px",
  padding: "20px 15px",
  borderRadius: "60px"
};

class LoginSelectionMobile extends React.Component {
  render() {
    return (
      <div>
        <Image
          src={MOBILE_NEXTARROW}
          style={
            this.props.disable ? { ...next_arrow_active } : { ...next_arrow }
          }
          onClick={this.props.onClick}
          priority
        />
      </div>
    );
  }
}

export default LoginSelectionMobile;
