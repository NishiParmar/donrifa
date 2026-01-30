// Main react Components
import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";

// Img && Color
import { BLACK_COLOR, CROSS, NO_PROMOCODE, THEME_COLOR } from "../../../lib/config";

// Wrapper Components
import Wrapper from "../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// moment Components
import moment from "moment";

// Services Components

import { analytics_viewPromotion } from "../../../components/Pixel/Google-Analytics";

const styles = () => ({});

class PromoCode extends React.Component {
  state = {
    dateString: [],
    Promo: false,
  };

  constructor(props) {
    super(props);
    this.handleuserCoupon = this.handleuserCoupon.bind(this);
  }

  // Coupon onChange Module
  handleuserCoupon(event) {
    this.setState(
      {
        UserCoupon: event.target.value,
        usertextlength: event.target.value ? event.target.value.length > 0 : "",
      },
      () => {
        // this.props.dispatch(setPromotion("promo_code", this.state.UserCoupon));
      }
    );
  }

  

  componentDidMount() {
    analytics_viewPromotion(this.props.PromotionCoupon);
  }
  // Manual User Type Promotion API Call
  ApplyCoupon = () => {
    // this.props.handleCouponData(this.state.UserCoupon);
    this.props.handleUserPromoCode(this.state.UserCoupon, true);

    this.setState({ promoapllied: true }, () => {
      // setTimeout(() => {
      //   this.props.dispatch(getPromotion(this.props.Promotion));
      // }, 500);

      this.props.handleClosePromo(1);
    });
  };

  // Apply Promo Code From API
  ApplyPromo = (data) => {
    // this.props.dispatch(setPromotion("promo_code", data.code));

    // setTimeout(() => {
    //   this.props.dispatch(getPromotion(this.props.Promotion));
    // }, 500);

    // this.props.handleCouponData(data.code);
    this.props.handleClosePromo(1);
    this.props.handleUserPromoCode(data, false);
  };

  render() {
    const { PromotionCoupon, PromotionData } = this.props;
    const getDate = (data) => {
      return data.end_time ? moment.unix(data.end_time).format("D MMM YYYY, h:mm a") : 99;
    };

    return (
      <Wrapper>
        <div className="col-12 promo_content pt-3">
          <div className="d-flex justify-content-between">
            <h5 style={{ fontWeight: "700" }}>Apply Coupon</h5>
            <img
              src={CROSS}
              width={"20px"}
              onClick={this.props.handleClosePromo}
              style={{ cursor: "pointer" }}
              alt=""
            />
          </div>

          {/* Enter Coupon Module */}
          <div className="enter_promo">
            <label className="inputLabel">Enter Coupon Code</label>
            <input
              type="text"
              placeholder="Enter Coupon Code"
              onChange={this.handleuserCoupon}
              autoFocus
            />

            <button disabled={!this.state.UserCoupon} onClick={this.ApplyCoupon}>APPLY</button>

            {PromotionData && PromotionData.error ? (
              <p className="errcode">{PromotionData.error}</p>
            ) : (
              ""
            )}
          </div>

          {/* Coupon Module */}
          <div className="promo_body">
            {PromotionCoupon && PromotionCoupon.length > 0 ? (
              <>
              <p className="promo_header">Available Coupons</p>
              {PromotionCoupon.map((data, index) => (
                <div key={index} className="promo_card px-3 py-2">
                  <div className="m-0 row">
                    <div className="col-6 text-left pl-0">
                      <p className="promocode">{data.code}</p>
                    </div>
                    <div className="col-6 text-right pr-0">
                      <a
                        className="applypromo"
                        onClick={this.ApplyPromo.bind(this, data)}
                      >
                        APPLY
                      </a>
                    </div>
                  </div>
                  <p className="promodata">{data.title}</p>
                  <div className="m-0 row">
                    <div className="col-6 text-left pl-0">
                      <p className="promocode_date">
                      Coupon Valid Till {getDate(data)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              </>
            ) : (
              <div className="centerInScreenCss text-center">
                <img src={NO_PROMOCODE} alt="" className="" />
                <p className="noPromo pt-2">No Coupon Code found</p>
              </div>
            )}
          </div>
        </div>

        <style jsx>{`

          .noPromo {
            color: ${BLACK_COLOR};
            font-size: 13px;
            //font-weight: 600;
          }
          .errcode {
            margin: 0;
            font-size: 13px;
            margin-top: 10px;
            color: red;
            // font-weight: 500;
            text-transform: lowercase;
          }

          .promo_card {
            border: 1px solid #f3f3f3;
            background: #f3f3f3;
            margin-top: 20px;
            margin-bottom: 20px;
          }

          .promo_body {
            padding-top: 30px;
          }

          .enter_promo {
            padding-top: 30px;
            padding-bottom: 30px;
            border-bottom: 1px solid #bbb;
            position: relative;
          }
          .inputLabel {
            text-align: left;
            font: bold 12px / 21px clanpro-medium;
            letter-spacing: 0.36px;
            color: rgb(182, 184, 206);
            opacity: 1;
          }
          .enter_promo input {
            border: 1px solid rgb(187, 187, 187);
            width: 100%;
            padding: 12px;
            border-radius: 24px;
          }

          .enter_promo button {
            position: absolute;
            right: 25px;
            top: 74px;
            //font-weight: 600;
            background: transparent;
            border: none;
            color: ${THEME_COLOR};
            cursor: pointer;
          }

          .enter_promo button:disabled{
            color: grey;
          }
          .centerInScreenCss {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translateX(-50%) translateY(-50%);
          }

          .promocode_date {
            margin: 0;
            padding-top: 10px;
            font-size: 11px;
          }

          .promodata {
            font-size: 13px;
            padding: 10px 0;
            margin: 0;
            border-bottom: 1px dotted #444;
          }

          .promocode {
            font-size: 16px;
            color: green;
            //font-weight: 600;
            margin: 0;
          }

          .applypromo {
            font-size: 16px;
            color: ${THEME_COLOR} !important;
            //font-weight: 600;
            margin: 0;
            cursor: pointer;
          }

          .promo_content {
            width: 505px;
            height: 100vh;
          }

          .promo_header {
            //font-weight: 600;
            font-size: 17px;
            margin: 0;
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
    Promotion: state.Promotion,
    PromotionData: state.PromotionData,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(PromoCode));
