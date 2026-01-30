import React from "react";
import _JSXStyle from "styled-jsx/style";

// Wrapper Module
import Wrapper from "../../hoc/wrapper";
import { getCookie } from "../../lib/session";
import CircularUnderLoad from "../../components/loader/circular-loader";
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import { THEME_COLOR } from "../../lib/config";
import { connect } from "react-redux";


class Rules extends React.Component {

  render() {
    const {Rules,isMobile,Loading, locale} =this.props;
    let WebImage =  Rules?.returnsBannerImages?.webUrl;
    

    return (
      <Wrapper>
        {isMobile ? (
          <div className="raffel_rules_mobile">
            <div className="row m-0">
                <div className="col-12 Rules-text">
                    {
                        !Loading ? (
                            <Wrapper>
                                <div className="mb_banner_section">
                                    <img
                                        src = {WebImage}
                                        className="rules-banner"
                                        alt=""
                                    />
                                </div>
                                <h5 className="py-2 text-uppercase">{locale?.GeneralRules}</h5>
                                {Rules && Rules.raffleRulesObj
                                    ? parseStringToHtml(Rules.raffleRulesObj)
                                    : ""}
                            </Wrapper>
                        ) :(
                            <Wrapper>
                                <div className="Raflesrules d-flex pt-4 justify-content-center">
                                    <CircularUnderLoad
                                        loaderStyle={{ color: THEME_COLOR}}
                                        thickness={3}
                                    />
                                </div>
                            </Wrapper>
                        )
                    }
                </div>
            </div>
          </div>
        ) 
        :(
        <div className="row pt-4 justify-content-center">
            <div className="col-10 Rules-text">
                {
                    !Loading ? (
                        <Wrapper>
                            <div className="Banner-section">
                                <img
                                    src = {WebImage}
                                    className="rules-banner"
                                    alt=""
                                />
                            </div>
                            <h5 className="py-2 text-uppercase">{locale?.GeneralRules}</h5>
                            {Rules && Rules.raffleRulesObj
                                ? parseStringToHtml(Rules.raffleRulesObj)
                                : ""}
                        </Wrapper>
                    ) :(
                        <Wrapper>
                            <div className="Raflesrules d-flex pt-4 justify-content-center">
                                <CircularUnderLoad
                                    loaderStyle={{ color: THEME_COLOR}}
                                    thickness={3}
                                />
                            </div>
                        </Wrapper>
                    )
                }
            </div>
        </div>
        )
        }

        <style jsx>
          {`
          .Rules-text {
            font-size:16px;
            color:#000;
          }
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

export default connect(mapStateToProps)(Rules);

