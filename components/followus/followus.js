import React from "react";
import _JSXStyle from "styled-jsx/style";
import {
  Facebook_icon,
  Twitter_icon,
  Instagram_icon,
  Linkedin_icon
} from "../../lib/config";

class Followus extends React.Component {
  state = {};
  render() {
    return (
      <>
        <div className="d-flex">
          <div className="paddingRight">
            <a href="https://www.facebook.com/" target="_blank">
              <img
                src={Facebook_icon}
                className="socialIcons"
                alt="facebook-icon"
              />
            </a>
          </div>
          <div className="paddingRight">
            <a href="https://twitter.com/" target="_blank">
              <img src={Twitter_icon} className="socialIcons" alt="twitter-icon" />
            </a>
          </div>
          <div className="paddingRight">
            <a href="https://www.instagram.com/" target="_blank">
              <img
                src={Instagram_icon}
                className="socialIcons"
                alt="instagram-icon"
              />
            </a>
          </div>
          <div className="paddingRight">
            <a href="https://in.linkedin.com/" target="_blank">
              <img
                src={Linkedin_icon}
                className="socialIcons"
                alt="LinkedIn-icon"
              />
            </a>
          </div>
        </div>
        <style jsx>{`
          .socialIcons {
            width: 25px;
            height: 25px;
          }
          .paddingRight {
            padding-right: 10px
          }
        `}</style>
      </>
    );
  }
}

export default Followus;
