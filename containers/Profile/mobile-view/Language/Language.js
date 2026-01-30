import React from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import { RadioGroup, FormControl, FormControlLabel, Radio, Box } from "@material-ui/core";

// Imported Components
import MobileHeader from "../../../../components/mobile-header/header";
import CircularProgressButton from "../../../../components/loader/progress-loader";
import { updateLanguage } from "../../../../redux/actions/language/language";

// Assect && Color
import { THEME_COLOR, WHITE_COLOR, DEFAULT_LANGUAGE } from "../../../../lib/config";
import { getCookie, setCookie } from "../../../../lib/session";

// Redux Components
import { connect } from "react-redux";
import { Languages } from "../../../../fixtures/languages/languages";
import { isEmpty } from "lodash";

const styles = (theme) => ({
  radioRoot: {
    width: "2px !important",
    height: "2px !important",
    margin: "10px",
    marginRight: "0px !important",
  },
  checked: {
    color: `${THEME_COLOR} !important`,
  },
  label: {
    fontSize: "10px",
    width: "100%",
  },
  formControl: {
    width: "100%",
  },
  labelRoot: {
    padding: "5px 0",
    borderBottom: `2px dotted #f8f8f8`,
    margin: 0,
  },
});

class Language extends React.Component {
  state = {
    currentLang: !isEmpty(getCookie("lang")) ? getCookie("lang") : "Eng",
  };

  // Close Drawer
  handleClose = () => {
    this.props.onClose("Language");
  };
  handleSave = () => {
    this.setState(
      {
        selectedLang: this.state.currentLang,
      },
      () => {
        setCookie("lang", this.state.currentLang);
        this.props.onClose("Language");
        this.props.dispatch(updateLanguage(this.state.userLang));
        window.location.reload();
      }
    );
  };

  componentDidMount() {
    const lang = !isEmpty(getCookie("lang")) ? getCookie("lang") : "Eng";
    this.setState({
      selectedLang: lang,
      currentLang: lang,
    });
  }

  handleLanguage = (lan) => {
    this.setState({
      currentLang: lan.value,
    });
  };

  render() {
    const { classes, CurrentLanguage, handleLanguage, locale} = this.props;
    const { selectedLang, currentLang } = this.state;

    return (
      <Wrapper>
        <div className="card_content">
          {/* Header Module */}
          <MobileHeader Headername={locale?.Language} icon="fa fa-arrow-left" onClose={this.handleClose} />

          {/* Radio btn Module */}
          <div className="col-12">
            {Languages &&
              Languages &&
              Languages.map((lan, index) => (
                <FormControl classes={{ root: classes.formControl }} component="fieldset">
                  <RadioGroup name="Cards" value={currentLang} onChange={() => this.handleLanguage(lan)}>
                    <FormControlLabel
                      labelPlacement="start"
                      classes={{
                        root: classes.labelRoot,
                        label: classes.label,
                      }}
                      value={lan.value}
                      control={
                        <Radio
                          classes={{
                            root: classes.radioRoot,
                            checked: classes.checked,
                          }}
                        />
                      }
                      label={<p className="m-0 filter_title">{lan.label}</p>}
                    />
                  </RadioGroup>
                </FormControl>
              ))}

            {/* btn */}
            <div className="p-0 col-12 Continue_btn">
              <CircularProgressButton buttonText={locale?.savebtn} onClick={this.handleSave} />
            </div>
          </div>
        </div>

        <style jsx>{`
          .card_content {
            width: 100vw;
            height: 100vh;
          }

          :global(.Continue_btn > div > div > button) {
            background: ${THEME_COLOR};
            color: #2F2F2F;
            width: 92%;
            position: fixed;
            bottom: 15px;
          }

          :global(.filter_title) {
            font-size: 15px;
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
export default connect(mapStateToProps)(withStyles(styles)(Language));
