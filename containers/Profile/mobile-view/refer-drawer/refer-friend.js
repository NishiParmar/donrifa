import React from "react";
import _JSXStyle from "styled-jsx/style";

import Tooltip from "@material-ui/core/Tooltip";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Imported Components
import MobileHeader from "../../../../components/mobile-header/header";
import CircularProgressButton from "../../../../components/loader/progress-loader";

// Assect && Color
import {
  THEME_COLOR,
  WHITE_COLOR,
  CROSS,
  DUMMY_IMAGE,
  REFER,
  APP_NAME,
  BLACK_COLOR,
} from "../../../../lib/config";

// Redux Components
import { connect } from "react-redux";

// Copy Code Module
import { CopyToClipboard } from "react-copy-to-clipboard";
import { getReferCode } from "../../../../services/referralCode";

const styles = (theme) => ({});

class ReferFriend extends React.Component {
  state = {
    Filter: false,
    copied: false,
    referCode: "",
  };

  // to go back Drawer
  handleGoBack = () => {
    this.props.onClose("ReferFriend");
  };
  componentDidMount() {
    getReferCode()
      .then((data) => {
        this.setState({
          referCode: data.data.data && data.data.data.referralCode,
        });
      })
      .catch((err) => {
      });
  }

  handleShareRefer = () => {
    if (navigator.share) {
      const {locale} = this.props;
      navigator
        .share({
          title: APP_NAME,
          text: `${locale?.DownloadLinkMsg} ${this.state.referCode} ${locale?.RewardsMsg}`,
          url: "https://play.google.com/store/apps/details?id=com.donrifa.donrifa&hl=en_IN",
        })
        .then(() => {
        })
        .catch(console.error);
    } else {
    }
  };

  render() {
    const { classes, locale } = this.props;
    
    return (
      <Wrapper>
        <div className="card_content">
          {/* Header Module */}
          <MobileHeader
            Headername={locale?.ReferYourFriend}
            icon="fa fa-arrow-left"
            onClose={this.handleGoBack}
          />

          {/* Body Module */}
          <div className="col-12 refer_content">
            <img src={REFER} alt=""/>
            <p className="m-0 inviate_title">
              {locale?.ReferRewardMsg}
            </p>
            <p className="m-0 inviate_dec">
              {locale.referNote || locale?.ReferYourFriend}
            </p>

            <div className="py-4 row w-50">
              <CopyToClipboard
                text={this.state.referCode}
                onCopy={() =>
                  this.setState({ copied: true }
                  
                  )
                }
              >
                <Tooltip
                  placement="top"
                  title={locale?.CodeCopyMsg}
                  enterTouchDelay={10}
                  onClick={(event) => {
                    event.stopPropagation();
                    event.preventDefault();
                  }}
                  arrow
                >
                  <div className="my_code">{this.state.referCode}</div>
                </Tooltip>
              </CopyToClipboard>
            </div>
            <p className="m-0 copy_code">{locale?.tapToCopy}</p>

            {/* {this.state.copied ? <span>Copied.</span> : ""} */}
          </div>

          {/* btn */}
          <div className="col-12 Continue_btn">
            <CircularProgressButton
              buttonText={locale?.share}
              onClick={() => this.handleShareRefer()}
            />
          </div>
        </div>

        <style jsx>{`
          .card_content {
            width: 100vw;
            height: 100vh;
          }

          .refer_content {
            text-align: center;
            display: flex;
            -moz-box-pack: center;
            justify-content: center;
            flex-direction: column;
            -moz-box-align: center;
            align-items: center;
            height: 82vh;
          }

          :global(.Continue_btn > div > div > button) {
            background: ${THEME_COLOR};
            color:#2F2F2F;
            width: 100%;
            // position: absolute;
            bottom: 0px;
          }

          .inviate_title {
            font-size: 21px;
            //font-weight: 600;
          }

          .inviate_dec {
            font-size: 14px;
            color: #9d9d9d;
            width: 90%;
          }

          .my_code {
            font-size: 19px;
            width: 100%;
            //font-weight: 700;
            border: 1px dotted ${THEME_COLOR};
            padding: 10px;
            color: ${THEME_COLOR} !important;
          }

          .copy_code {
            font-size: 12px;
            color: #9a9a9a;
          }
        `}</style>
      </Wrapper>
    );
       
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(ReferFriend));
