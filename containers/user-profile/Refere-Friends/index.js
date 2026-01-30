// Main react components
import React, { Component } from "react";

// Wrapper components
import Wrapper from "../../../hoc/wrapper";

// Redux Components
import { connect } from "react-redux";

// Material-UI Components
import { CopyToClipboard } from "react-copy-to-clipboard";
import Tooltip from "@material-ui/core/Tooltip";
import { APP_NAME, FONT_FAMILY, FONT_FAMILY2, FONT_FAMILY_LIGHT, REFERE_FRND, THEME_COLOR } from "../../../lib/config";
import { getReferCode } from "../../../services/referralCode";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";

class RefereFriends extends Component {
  state = {
    referCode: "",
  };

  componentDidMount() {
    getReferCode()
      .then((data) => {
        this.setState({
          referCode: data.data.data && data.data.data.referralCode,
        });
      })
      .catch((err) => {});
  }

  handleShareRefer = () => {
    if (navigator.share) {
      navigator
        .share({
          title: APP_NAME,
          text: `Tap on the link to download the app and use my invitation code ${this.state.referCode} to register on DonRifa for some amazing rewards`,
          url: "https://play.google.com/store/apps/details?id=com.donrifa.donrifa&hl=en_IN",
        })
        .then(() => {})
        .catch(console.error);
    } else {
    }
  };

  handleCopy = () => {
    const{locale} = this.props;
    this.props.dispatch({
      type: SHOW_SNACKBAR,
      data: {
        vertical: "bottom",
        horizontal: "left",
        message: locale.codeCopyMsg,
        variant: "success",
        timeout: 3000,
        open: true,
      },
    });
  };

  render() {
    const {locale} = this.props;
    return (
      <Wrapper>
        <div className="Refere_friend">
          <div className="col-12 pb-2 pt-0">
            <h6 className="heading">{locale.REFERFRIENDS}</h6>
          </div>
          <div className="main-class d-flex justify-content-center">
            <div className="image">
              <img src={REFERE_FRND} alt="refere-friend" className="image1" />
            </div>
          </div>
          <div className="main-class-text  text-center py-3">
            <span>{locale.RefereFrndMsg1}</span>
            <div className="py-2">
              <p>{locale.RefereFrndMsg2}</p>
              <p>{locale.RefereFrndMsg3}</p>
            </div>
          </div>
          <div className="d-flex justify-content-center" style={{ cursor: "pointer" }}>
            <CopyToClipboard text={this.state.referCode} onCopy={() => this.handleCopy()}>
              <div
                className="my_code w-25"
                onClick={(event) => {
                  event.stopPropagation();
                  event.preventDefault();
                }}
              >
                {this.state.referCode}
              </div>
            </CopyToClipboard>
          </div>
          <p className="code_copy_text py-2"  style={{ textAlign: "center", color: "#858AA8", fontSize: "13px" }} >
            {locale.tapToCopy}
          </p>
          <div className="d-flex justify-content-center">
            <div className="Share" onClick={() => this.handleShareRefer()}>
              {locale.share}
            </div>
          </div>
        </div>

        <style>
          {`
            .heading {
                font-family: ${FONT_FAMILY2};
                font-size:20px;

            }
            .image1 {
                height:100%;
                width:100%;
            }
            .code_copy_text{
              font-family: ${FONT_FAMILY};
            }
            .main-class-text span {
                color: #000;
                font-size: 22px;
                // font-weight: bold;
                text-transform: uppercase;
                font-family: ${FONT_FAMILY};
            }
            .main-class-text  p {
                color:#858AA8;
                font-family: ${FONT_FAMILY_LIGHT};
                font-size:14px;
                margin:0px !important;
            }
            .my_code {
                font-size: 19px;
                width: 100%;
                //font-weight: 700;
                border: 1px dotted ${THEME_COLOR};
                padding: 10px;
                color: ${THEME_COLOR} !important;
                text-align: center;
                font-family: ${FONT_FAMILY};
              }
              .Share {
                border: 1px solid ${THEME_COLOR};
                padding: 10px;
                width: 35%;
                text-align: center;
                background: ${THEME_COLOR};
                text-transform: uppercase;
                font-family: ${FONT_FAMILY};

                font-size:16px;
                cursor:pointer;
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
    myCart: state.myCart,
    cartProducts: state.cartProducts,
  };
};

export default connect(mapStateToProps)(RefereFriends);
