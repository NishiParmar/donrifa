import React from "react";
import _JSXStyle from "styled-jsx/style";

// Wrapper Module
import Wrapper from "../../hoc/wrapper";
import { getCookie } from "../../lib/session";
import CircularUnderLoad from "../../components/loader/circular-loader";
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import { CROSS, THEME_COLOR } from "../../lib/config";
import { connect } from "react-redux";


class RulesModel extends React.Component {

  render() {
    const { Rules, isMobile, Loading, locale , Terms ,isRules} = this.props;
    // let WebImage = Rules?.returnsBannerImages?.webUrl;

    return (
      <Wrapper className="RulesModelWrapper">
        {(
          <div className="RulesModel">
            <>
              {isRules ? 
              <div className="col-12 Rules-text">
                {
                  !Loading ? (
                    <Wrapper>
                      <div className="d-flex justify-content-between risk-modal-header">
                        <h5 className="py-2 text-uppercase">{locale?.GeneralRulesTitle}</h5>
                        <img
                          className="ModelCorss"
                          src={CROSS}
                          onClick={this.props.onClose}
                          style={{ cursor: "pointer" }}
                          alt=""
                        />
                      </div>
                      {/* <div className="Banner-section">
                        <img
                          src={WebImage}
                          className="rules-banner"
                        />
                      </div> */}
                      {Rules && Rules
                        ? parseStringToHtml(Rules)
                        : ""}
                    </Wrapper>
                  ) : (
                    <Wrapper>
                      <div className="Raflesrules d-flex pt-4 justify-content-center">
                        <CircularUnderLoad
                          loaderStyle={{ color: THEME_COLOR }}
                          thickness={3}
                        />
                      </div>
                    </Wrapper>
                  )
                }
              </div>
              :
               <div className="col-12 Rules-text">
                {
                  !Loading ? (
                    <Wrapper>
                      <div className="d-flex justify-content-between risk-modal-header">
                        <h5 className="py-2 text-uppercase">{locale?.TermsandConditions}</h5>
                        <img
                          className="ModelCorss"
                          src={CROSS}
                          onClick={this.props.onClose}
                          style={{ cursor: "pointer" }}
                          alt=""
                        />
                      </div>
                      {/* <div className="Banner-section">
                        <img
                          src={WebImage}
                          className="rules-banner"
                        />
                      </div> */}
                      {Terms && Terms
                        ? parseStringToHtml(Terms)
                        : ""}
                    </Wrapper>
                  ) : (
                    <Wrapper>
                      <div className="Raflesrules d-flex pt-4 justify-content-center">
                        <CircularUnderLoad
                          loaderStyle={{ color: THEME_COLOR }}
                          thickness={3}
                        />
                      </div>
                    </Wrapper>
                  )
                }
              </div>
              }
            </>

          </div>
        )
        }

        <style jsx>

          {`
        .risk-modal-header {
    position: sticky;
    top: 0;
    background-color: #ffffff;
    width: 100%;
        padding: 8px;
}
    .RulesModel {
    position: relative;
}
        .RulesModel {
            width: 65vw;
            overflow: auto;
            overflow-y: auto;
            // height: 70vh;
            padding: 0;
            background: var(--background-color);
        }
          .Rules-text {
            font-size:16px;
            color:#000;
          }

          // .RulesModel {
          //     height: 720px;
          //     overflow-y: auto;
          // }

          .rules-banner {
            height: 100%;
            width: 100%;
            object-fit: contain;
        }
        .Banner-section {
            position: relative;
            width: 100%;
            height: 14.725vw;
        }
        .raffel_rules_mobile{
          padding-top: 80px!important;
          height: 100vh;
          background: var(--border-light);
          padding: 15px;
        }
        .mb_banner_section{
          height:auto;
        }
        .ModelCorss {
            cursor: pointer;
            position: absolute;
            right: 12px;
            top: 11px;
            width: 20px;
        }



        @media (max-width: 1024px) {
            .RulesModel{
                // height: 1000px;
                // overflow-y: auto;
                    width: 85vw;
            }
        }
            
          `}
        </style>
      </Wrapper>
    );
  }
}
const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(RulesModel);

