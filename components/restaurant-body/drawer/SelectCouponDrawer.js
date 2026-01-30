// Main React Components
import React, { Component } from "react";
import _JSXStyle from "styled-jsx/style";

// Imported Components
import StaticMobileHeader from "../../../containers/header/static-mobile-header";
import TextField from "@material-ui/core/TextField";
import { makeStyles, withStyles } from "@material-ui/core/styles";
import Wrapper from "../../../hoc/wrapper";
import {
  BLACK_COLOR,
  CROSS,
  FLOW_TYPE,
  FONT_FAMILY,
  NO_PROMOCODE,
  RIGHTARROW,
  THEME_COLOR,
} from "../../../lib/config";
import {
  CircularProgress,
  FormControl,
  InputAdornment,
  OutlinedInput,
} from "@material-ui/core";

// moment Components
import moment from "moment";
import CircularProgressButton from "../../loader/progress-loader";
import { analytics_viewPromotion } from "../../Pixel/Google-Analytics";

const TextFields = withStyles({
  root: {
    "& label.Mui-focused": {
      color: "#cccccc",
      borderRadius: "33px",
    },
    "& .MuiInput-underline:after": {
      borderBottomColor: "#cccccc",
      borderRadius: "33px",
    },
    "& .MuiOutlinedInput-root": {
      "& .MuiInputBase-input": {
        padding: "15px",
      },
      "& fieldset": {
        borderColor: "#cccccc",
        border: "1px solid",
        borderRadius: "33px",
      },
      "&:hover fieldset": {
        borderColor: "#cccccc",
        borderRadius: "33px",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#cccccc",
        borderRadius: "33px",
        border: "1px solid",
      },
    },
  },
})(TextField);

class SelectCoupon extends Component {
  state = {
    value: this.props.selectedPromo || "",
    isLoading: false,
  };

 

  componentDidMount() {
    analytics_viewPromotion(this.props.MobilePromo);
  }

  // OnChange Module
  handleChange = (event) => {
    this.setState({
      value: event.target.value,
    });
  };

  // Apply Promo Module
  handleApply = (data, status) => {
    if (status == 1) {
      this.handleLoader();
      this.props.SavePromocode(data);
    } else {
      this.handleLoader();
      this.props.SavePromocode(data);
      // this.props.handleCouponDrawer();
    }
  };
  handleClear = () => {
    this.setState({
      value: "",
    });
  };
  handleLoader = () => {
    this.setState({
      isLoading: !this.state.isLoading,
    });
  };
  render() {
    const { Promotion, locale  } = this.props;

    const getDate = (data) => {
      return data.end_time ? moment.unix(data.end_time).format("MMM YYYY") : 99;
    };

    return (
      <Wrapper>
        {this.state.isLoading && (
          <div className="loaderPosition">
            <CircularProgress />
          </div>
        )}

        {/* Header Module */}
        <div className="drwer_header">
          <StaticMobileHeader
            HeaderName={locale?.ApplyCoupon}
            onClose={this.props.handleCouponDrawer}
            img={RIGHTARROW}
          />
        </div>

        {/* TextBox Module */}
        <div className="col-12 px-4 mt-4 codeField pb-3">
          <label className="promocodeLabel col-12 p-0">{locale?.EnterPromo}</label>
          <TextFields
            type="text"
            id="outlined-adornment-weight"
            value={this.state.value}
            className="w-100"
            onChange={this.handleChange}
            // endAdornment={
            //   this.state.value != "" && (
            //     <InputAdornment position="end" onClick={this.handleClear}>
            //       {/* <span className="applyBtn">APPLY</span> */}
            //       <img src={CROSS} />
            //     </InputAdornment>
            //   )
            // }
            placeholder={locale?.EnterPromo}
            aria-describedby="outlined-weight-helper-text"
            inputProps={{
              "aria-label": "promo",
            }}
            labelWidth={0}
            variant="outlined"
          />
           {
              this.state.value != "" && (
                <div onClick={this.handleClear} className="crossImg">
                  {/* <span className="applyBtn">APPLY</span> */}
                  <img src={CROSS} alt="CROSSimg" height={13} width={13} />
                </div>
              )
            }
        </div>

        {/* PromoCode List Module */}
        <div className="col-12 px-4 pb-4 pt-2 border-top h-100">
          {Promotion && Promotion.length > 0 ? (
            Promotion.map((data, index) => (
              <div key={index} className="mpromo_card py-3">
                <div className="p-3 promocode">
                  <div className="m-0 row align-items-center">
                    <div className="col-6 text-left pl-0">
                      <p className="mpromocode">{data.code}</p>
                    </div>
                    <div className="col-6 text-right pr-0">
                      <a
                        className="mapplypromo"
                        onClick={() => this.handleApply(data, 2)}
                      >
                        {locale?.APPLY}
                      </a>
                    </div>
                  </div>
                  <p className="mpromodata">{data.title}</p>
                  <div className="m-0 row">
                    <div className="col-6 text-left pl-0">
                      <p className="mpromocode_date">
                        {locale?.ValidTill} {getDate(data)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="centerInScreenCss">
              <div className="text-center">
                <img src={NO_PROMOCODE} alt="" className="" />
                <p className="noPromo pt-2">{locale?.NoCouponFound}</p>
              </div>
            </div>
          )}
        </div>

        <div className="promoApplyBtn col-12">
          <CircularProgressButton
            buttonText={locale?.APPLY}
            btnCss="w-100"
            onClick={() =>
              this.handleApply({ code: this.state.value, promo_id: "" }, 2)
            }
            type={"submit"}
          />
        </div>

        <style jsx>{`
          .promoApplyBtn {
            position: fixed;
            bottom: 0px;
            padding: 10px 20px;
          }
          .promoApplyBtn :global(button) {
            padding: 10px 30px;
            font-family: ${FONT_FAMILY};
            width: 50%;
          }
          .crossImg{
            position: absolute;
            right: 42px;
            top: 45px;
            width: 13px;
            cursor:pointer;
          }
          .promocode{
            border: 1px solid ${THEME_COLOR};
            border-radius: 10px;
          }
          .loaderPosition {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translateX(-50%) translateY(-50%);
          }
          .border-top {
            border-top: 4px solid #f7f8ff;
          }
          :globle(.promoApplyBtn button) {
            width: 100%;
            height: 44px;
          }
          .centerInScreenCss {
            display: flex;
            height: 100%;
            flex-direction: column;
            justify-content: center;
            
            // position: fixed;
            // top: 50%;
            // left: 50%;
            // transform: translateX(-50%) translateY(-50%);
          }
          .drwer_header {
            width: 100vw;
            height: 60px;
          }
          .noPromo {
            color: ${BLACK_COLOR};
            font-size: 16px;
            //font-weight: 600;
          }
          .mpromo_card {
            border-bottom: 1px solid #d3dafc;
          }

          .mpromo_card:last-child {
            border-bottom: none;
          }

          .mpromocode {
            font-size: 12px;
            color: ${THEME_COLOR};
            //font-weight: 600;
            padding: 5px 0px;
            border-radius: 33px;
            text-align: center;
            margin: 0px;
            border: 2px solid ${THEME_COLOR};
            border-style: dashed;
          }

          .mapplypromo {
            font-size: 14px;
            color: ${THEME_COLOR} !important;
            //font-weight: 600;
            margin: 0;
            cursor: pointer;
          }

          .mpromodata {
            font-size: 13px;
            padding: 10px 0px 0px;
            margin: 0;
            // border-bottom: 1px dotted #444;
          }

          .mpromocode_date {
            margin: 0;
            padding-top: 10px;
            font-size: 11px;
          }

          .field1 {
            width: 100%;
          }

          .applyBtn {
            font-size: 14px;
            //font-weight: 600;
            color: ${THEME_COLOR};
          }

          :global(.MuiFormControl-root) {
            width: 100%;
          }

          :global(.MuiFormControl-root input) {
            font-family: ${FONT_FAMILY};
          }

          .promocodeLabel {
            color: #b6b8ce;
            // font-weight: 500;
            font-size: 13px;
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default SelectCoupon;
