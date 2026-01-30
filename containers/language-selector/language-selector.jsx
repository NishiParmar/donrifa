import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import { updateLanguage } from "../../redux/actions/language/language";
import { getCookie, setCookie } from "../../lib/session";
import Wrapper from "../../hoc/wrapper";
import { Languages } from "../../fixtures/languages/languages";
import SelectInput from "../../components/selectInput/selectInput";
import { BLACK_COLOR, THEME_COLOR, WHITE_COLOR } from "../../lib/config";
import { isEmpty } from "lodash";
class LanguageSelector extends React.Component {
 state = {
  userLang: getCookie("lang") || "es",
  CurrentLang: Languages.find(l => l.value === getCookie("lang"))?.label || "Spanish" 
};
  // Change Lang Module
  handleLanguageChange = (e) => {
    this.setState({
      userLang: e.value,
      CurrentLang: e.label
    });
  };

  // Save Btn Module
  saveLanguage = () => {
    setCookie("lang", this.state.userLang);
    this.props.dispatch(updateLanguage(this.state.userLang));

    window.location.reload();
  };

  render() {
    const {locale} = this.props;
   return (
        <Wrapper>
          <div className="lang_container">
            <p className="mb-2 mt-3">{locale?.Language}</p>

            <SelectInput 
              options={Languages}
              placeholder={this.state.CurrentLang}          // Shows English / Spanish nicely
              value={Languages.find(l => l.value === this.state.userLang)}   // Correct selected value
              onChange={this.handleLanguageChange}         // Updates correctly
            />
          </div>

        {/* btn Module */}
        <div className="lang_container pb-3">
          <button
            onClick={this.saveLanguage}
            className="btn save_btn_currency font-weight-bold"
          >
            {locale?.APPLY}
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
              width: 200px;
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
              border-radius: 31px;
            }

            .save_btn_currency {
              background-color: ${THEME_COLOR};
              color: ${BLACK_COLOR};
              font-size: 13px;
              padding: 5px 25px !important;
              width: 100%;
              border-radius: 4px;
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
    locale: state.locale,
  };
};

export default connect(mapStateToProp)(LanguageSelector);
