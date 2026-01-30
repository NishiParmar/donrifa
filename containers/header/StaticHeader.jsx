import React from "react";
import _JSXStyle from "styled-jsx/style";

// Scss
// import "../../public/scss/signupmodel.scss";

import Image from "../../components/image/image";
import { WHITE_COLOR, CDN_IMAGE, website_logo,} from "../../lib/config";
// import "../../public/scss/header.scss";
// import "../../public/scss/search.scss";
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";
import CustomSnackbar from "../../components/snackbar/snackbar";
import { getService } from "../../services/servicecity";
import { getCookie } from "../../lib/session";
import Router from "next/router";

class StaticHeader extends React.Component {
  handleIcon = () => {
    Router.push("/");
  };

  render() {
    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <nav className="navbar sticky-navbar navbar-expand-lg navbar-light">
                <a className="navbar-brand">
                  <Image
                    src={website_logo}
                    className="Header_logo"
                    onClick={this.handleIcon}
                    priority
                  />
                </a>
              </nav>

              <style jsx>{`
                .navbar {
                  padding: 0;
                  background: ${WHITE_COLOR};
                }

                :global(.Header_logo) {
                  width: 150px;
                  cursor: pointer;
                }

                .sticky-navbar {
                  position: fixed;
                  top: 0;
                  z-index: 999;
                  height: 70px;
                  width: 100%;
                  box-shadow: 0 1px 7px 0 rgba(0, 0, 0, 0.16);
                }
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

export default StaticHeader;
