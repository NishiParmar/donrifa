import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import { getCookie, setCookie } from "../../lib/session";
import Wrapper from "../../hoc/wrapper";
import SelectInput from "../../components/selectInput/selectInput";
import { BLACK_COLOR, THEME_COLOR, WHITE_COLOR } from "../../lib/config";
import { getCurrency } from "../../services/search";

class CurrencySelector extends React.Component {
  state = {
    CurrentCurrency: "",
  };

  componentDidMount = () => {
    let CurrentCurrency = {
      value: getCookie("currencyCode") ? getCookie("currencyCode") : "USD",
      label: getCookie("currencyCode") ? getCookie("currencyCode") : "USD",
    };

   ;

    this.setState({
      CurrentCurrency: CurrentCurrency
    });

    // Get Currency API Call
    getCurrency()
      .then((data) => {
        const res = data && data.data && data.data.data ? data.data.data : [];
        this.setState({
          storeCurrency: res,
        });
      })
      .catch((err) => {
        this.setState({
          storeCurrency: [],
        });
      });
  };

  // Currency Change Module
  handleCurrency = (e) => { 
    let CurrentCurrency = {
      value: e && e.currencyCode,
      label: e && e.currencyCode,
    };

    this.setState({
      CurrentCurrency: CurrentCurrency,
      UserLangSymbol: e && e.currencySymbol,
      CurrencyCode: e && e.currencyCode,
    });
  };


  // Save Btn Module
  saveCurrency = () => {
    var EncodedString = Buffer.from(
      this.state.UserLangSymbol,
      "utf-8"
    ).toString("base64");
    setCookie("currencySymbol", EncodedString);
    setCookie("currencyCode",this.state.CurrencyCode)
  
    


    window.location.reload();
  };


  render() {
    const { storeCurrency } = this.state;

    const Currency =
      storeCurrency && storeCurrency.length > 0
        ? storeCurrency.map((currency, currencyIndex) => {
          return {
            value: currency.currencyCode,
            label: `${currency.currencyCode} - ${currency.name}`,
            currencyCode: currency.currencyCode,
            currencySymbol: currency.currencySymbol,
            currencyCountryCode: currency.countryCode,
          };
        })
        : "";

    return (
      <Wrapper>
        {/* Currency Module */}
        <div className="lang_container">
          <p className="mb-2">Currency</p>
          <SelectInput
            placeholder="Change Currency"
            options={Currency}
            value={this.state.CurrentCurrency}
            onChange={this.handleCurrency}
          />
        </div>

        {/* btn Module */}
        <div className="lang_container pb-3">
          <button
            onClick={this.saveCurrency}
            className="btn save_btn font-weight-bold"
          >
            Apply
          </button>
        </div>

        <style jsx>
          {`
            .selectlang option {
              font-size: 12px;
            }

            .selectlang {
              font-size: 12px;
              width: 100%;
              border: 1.5px solid #9999996e;
              margin-top: 5px;
              margin-bottom: 5px;
              padding: 3px 5px;
            }

            .lang_container {
              width: 100%;
              padding: 5px 15px;
            }

            .lang_container p {
              font-size: 12px;
              //font-weight: 600;
            }

            :global(.lang_container > div > div:nth-child(1)) {
              background-color: ${WHITE_COLOR};
              min-height: 39px;
              height: 39px;
            }

            .save_btn {
              background-color: ${THEME_COLOR};
              color: ${BLACK_COLOR};
              font-size: 13px;
              border-radius: 4px;
              padding: 5px 25px !important;
              width: 100%;
              margin-top: 10px;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProp = (state) => {
  return {
    selectedLang: state.selectedLang,
  };
};

export default connect(mapStateToProp)(CurrencySelector);
