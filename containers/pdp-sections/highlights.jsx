import React from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import { BLACK_COLOR, FONT_FAMILY_IM, FONT_FAMILY_NEWS } from "../../lib/config";
import { connect } from "react-redux";

const Highlights = (props) => {
  const { highlights, locale, QuickView } = props;

  return (
    <Wrapper>
      <div className="ProductHighlights">
        <div className="py-3 row px-3 px-xl-0">
          <div className="col-12">
            <p className="unitName m-0">{locale.Highlight} :</p>
          </div>
          <div className="col-12" style={{ marginTop: "5px" }}>
            <ul>
              {highlights &&
                highlights.map((highlight, hlghIndex) => (
                  <li className="p-0" key={"high-" + hlghIndex} style={{ fontSize: "12px" }}>
                    {highlight}
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </div>

      <style jsx>{`
      
        .fieldName {
          font-size: 14px;
          color: ${BLACK_COLOR};
        }

        .ProductHighlights {
          // border-top: ${QuickView ? "" : "0.3px solid #e0e0e0"};
        }

        .ProductHighlights > div > div:nth-child(1) p {
          color: #6c6c6c;
          font-family:${FONT_FAMILY_NEWS};
        }

        .ProductHighlights > div > div:nth-child(2) > ul {
          margin-bottom: 0;
          padding-left: 15px;
          font-family:${FONT_FAMILY_NEWS};
        }
        .ProductHighlights > div > div:nth-child(2) > ul > li {
          margin-bottom: 0;
          padding-left: 15px;
          font-family:${FONT_FAMILY_NEWS};
        }
          .unitName {
              color: #000000!important;
              text-transform: uppercase !important;
              font-family: ${FONT_FAMILY_IM} !important;
              font-size:16px !important;
            }
      `}</style>
    </Wrapper>
  );
};

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProps, null)(Highlights);
