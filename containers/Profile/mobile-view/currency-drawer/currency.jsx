import React, { Component } from "react";
import Wrapper from "../../../../hoc/wrapper";
import _JSXStyle from "styled-jsx/style";
import MobileHeader from "../../../../components/mobile-header/header";
import {
  BLACK_COLOR,
  CROSS,
  GREY_VARIANT_1,
  PLACE_HOLDER2,
  SEARCH,
  THEME_COLOR,
} from "../../../../lib/config";
import { getCurrency, getCurrencySearch } from "../../../../services/search";
import { getCookie, setCookie } from "../../../../lib/session";
import CircularUnderLoad from "../../../../components/loader/circular-loader";

class Currency extends Component {
  state = {
    storeCurrency: [],
    loading: true,
    CurrentCurrency: "",
    showClose: false,
  };

  componentDidMount() {
    let CurrentCurrency = {
      value: getCookie("currencyCode") ? getCookie("currencyCode") : "INR",
      label: getCookie("currencyCode") ? getCookie("currencyCode") : "INR",
    };

    this.setState({
      CurrentCurrency: CurrentCurrency,
    });
    this.handleGetCurrency();
  }

  // Get Currency API Call
  handleGetCurrency = () => {
    getCurrency()
      .then((data) => {
        const res = data && data.data && data.data.data ? data.data.data : [];
        this.setState({
          storeCurrency: res,
          loading: false,
        });
      })
      .catch((err) => {
        this.setState({
          storeCurrency: [],
        });
      });
  };

  // Close Drawer
  handleClose = () => {
    this.props.onClose("currency");
  };

  // Currency Change Module
  handleCurrency = (currency) => {
    let CurrentCurrency = {
      value: currency.currencyCode,
      label: currency.currencyCode,
    };

    this.setState(
      {
        CurrentCurrency: CurrentCurrency,
        UserLang: currency.currencyCode,
        UserLangSymbol: currency.currencySymbol,
      },
      () => this.handleSave()
    );
  };

  // used to Filtered Currency
  handleSearch = (event) => {
    let UserSearch = event && event.target.value;

    if (UserSearch && UserSearch.length > 0) {
      this.setState({ showClose: true });

      let payload = {
        search: UserSearch,
      };

      // Get Filtered Currency API Call
      getCurrencySearch(payload)
        .then((data) => {
          const res = data && data.data && data.data.data ? data.data.data : [];
          this.setState({
            storeCurrency: res,
            loading: false,
          });
        })
        .catch((err) => {
          this.setState({
            storeCurrency: [],
          });
        });
    } else {
      this.setState({ showClose: false });
      this.handleGetCurrency();
    }
  };

  handleCloseSearch = () => {
    document.getElementById("UserInput").value = "";
    this.setState({
      showClose: false,
    });
    this.handleGetCurrency();
  };

  handleSave = () => {
    // Currency Module
    setCookie("currencyCode", this.state.UserLang);

    var EncodedString = Buffer.from(
      this.state.UserLangSymbol,
      "utf-8"
    ).toString("base64");

    setCookie("currencySymbol", EncodedString);

    // Languges Module
    setCookie("lang", "en");
    window.location.reload();
  };

  render() {
    const { storeCurrency, loading, filteredCurrency, showClose } = this.state;
    return (
      <Wrapper>
        <div className="card_content">
          {/* Header Module */}
          <MobileHeader
            Headername="Select Currency"
            icon="fa fa-arrow-left"
            onClose={this.handleClose}
          />

          {loading ? (
            <div
              className="position-absolute col-12 d-flex justify-content-center align-items-center"
              style={{ height: "100vh" }}
            >
              <CircularUnderLoad
                loaderStyle={{ color: THEME_COLOR }}
                thickness={3}
              />
            </div>
          ) : (
            <div className="col-12 px-0">
              <div className="col-12 pb-2 pt-3 px-2">
                <div className="input_currencies position-relative">
                  <img src={SEARCH} className="search_icon" />

                  <input
                    className="user_input"
                    type="text"
                    placeholder="Search Currency"
                    id="UserInput"
                    onChange={this.handleSearch}
                    alt=""
                  />

                  {showClose ? (
                    <img
                      src={CROSS}
                      className="close_icon"
                      onClick={this.handleCloseSearch}
                      alt=""
                    />
                  ) : (
                    ""
                  )}
                </div>
              </div>

              {storeCurrency && storeCurrency.length > 0 ? (
                storeCurrency.map((currency) => (
                  <div
                    className="row mx-0 my-2 border-bottom pb-2 align-items-center"
                    key={currency._id}
                    onClick={() => this.handleCurrency(currency)}
                  >
                    {/* <div className="col-2">
                      <img src={PLACE_HOLDER2} width={50} height={50} />
                    </div> */}
                    <div className="col-12">
                      <p className="currency_name m-0">{currency.name}</p>
                      <p className="mb-0 currencyDesp">
                        {currency.currencyName} ({currency.currencySymbol})
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-12 no_currency">
                  <p>No Currency Found!</p>
                </div>
              )}
            </div>
          )}
        </div>

        <style jsx>{`
          .card_content {
            width: 100vw;
          }

          .currency_name {
            font-size: 13px;
            color: ${BLACK_COLOR};
            // font-weight: 500;
          }

          .currencyDesp {
            color: ${GREY_VARIANT_1};
            font-size: 11px;
          }

          .no_currency {
            height: 80vh;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .no_currency p {
            font-size: 15px;
          }

          .form-row:hover {
            border-bottom: 1px dotted black;
          }

          .user_input:focus {
            outline: none;
          }

          .input_currencies {
            padding: 0px 5px;
          }

          .input_currencies input {
            // background: #f5f5f5;
            background: #fff;
            border: 1px solid #d1d1d1;
            height: 42px;
            width: 100%;
            color: #888888 !important;
            border-radius: 7px;
            padding-left: 32px;
            padding-right: 40px;
          }

          .search_icon {
            position: absolute;
            left: 16px;
            top: 14px;
            width: 15px;
          }

          .close_icon {
            position: absolute;
            right: 16px;
            top: 14px;
            width: 13px;
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default Currency;
