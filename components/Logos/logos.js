import React from "react";
import _JSXStyle from "styled-jsx/style";
import { Store_icon2, Store_icon1 } from "../../lib/config";

class Logos extends React.Component {
  render() {
    const { FooterData } = this.props;

    return (
      <>
        <div className="row">
          <div className="col-auto pr-0">
            <a
              href={
                (FooterData &&
                  FooterData.homepage &&
                  FooterData.homepage.androidAppLink) ||
                "https://play.google.com/store/apps/details?id=com.donrifa.donrifa&hl=en_IN"
              }
              target="_blank"
            >
              <img src={Store_icon2} className="appLogos" alt="appstore-icon" />
            </a>
          </div>
          <div className="col-auto">
            <a
              href={
                (FooterData &&
                  FooterData.homepage &&
                  FooterData.homepage.iosAppLink) ||
                "https://apps.apple.com/us/app/don-rifa/id1497938169"
              }
              target="_blank"
            >
              <img src={Store_icon1} className="appLogos" alt="appstore-icon" />
            </a>
          </div>
        </div>

        <style jsx>{`
          .appLogos {
            width: 100px;
            height: 30px;
          }
        `}</style>
      </>
    );
  }
}

export default Logos;
