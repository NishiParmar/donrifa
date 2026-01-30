import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";

// Imported Components
import CircularProgressButton from "../../../../components/loader/progress-loader";
import StaticMobileHeader from "../../../../containers/header/static-mobile-header";

// Redux Components
import { connect } from "react-redux";
import { NAME } from "../../../../lib/input-control-data/input-definitions";
import { CircularProgress, FormControlLabel, FormGroup, Radio, RadioGroup } from "@material-ui/core";
import { CROSS, FONT_FAMILY, THEME_COLOR } from "../../../../lib/config";
import { getCurrency, getCurrencySearch } from "../../../../services/search";
import Image from "../../../../components/image/image";
import { patchProfileData } from "../../../../services/profile";
import { SHOW_SNACKBAR } from "../../../../redux/actions/actionTypes";

const styles = (theme) => ({
    radioRoot: {
      width: "2px !important",
      height: "2px !important",
      margin: "10px",
    },
    checked: {
      color: `${THEME_COLOR}!important`,
    },
    label: {
      // fontSize: "10px",
      width: "100%",
      fontFamily: FONT_FAMILY,
      color: "var(--font-color-2)"
    },
    formControl: {
      width: "100%",
    },
    labelRoot: {
      padding: "5px 0",
      margin: 0,
      width: '100%'
    },
    buttonProgress: {
        color: THEME_COLOR,
        position: "absolute",
        top: "50%",
        left: "50%",
        marginTop: -12,
        marginLeft: -12,
        "&:hover": {
          backgroundColor: THEME_COLOR,
          opacity: 0.9,
        },
      },
    smallRadioButton: {
        "& svg": {
          width: "0.8em",
          height: "0.8em"
        }
      }
  });

class ChangeNationality extends React.Component {
  state = {
    countryCode: "",
    isFormValid: false,
    loading: true,
    
    inputpayload: {},
  };

    componentDidMount = () => {
        this.handleGetNationality();
    }

    // Get Nationality API Call
    handleGetNationality = () => {
        getCurrency()
        .then((data) => {
            const res = data && data.data && data.data.data ? data.data.data : [];
            this.setState({
                nationalityData: res,
                loading: false,
            });
        })
        .catch((err) => {
            this.setState({
                nationalityData: [],
                loading: false,
            });
        });
    };

    checkIfFormValid = () => {
        let isFormValid = false;
        isFormValid = this.state.selectedCountry ? true
            : false;
        this.setState({ isFormValid: isFormValid });
    };

    
    // used to Filtered Nationality
    handleSearchCountry = (event) => {
        let UserSearch = event && event.target.value;

        this.setState({ showClose: true, UserSearch, loading: true });
        if (UserSearch && UserSearch.length > 0) {

        let payload = {
            search: UserSearch,
        };

        // Get Filtered Nationality API Call
        getCurrencySearch(payload)
            .then((data) => {
                const res = data && data.data && data.data.data ? data.data.data : [];
                this.setState({
                    nationalityData: res,
                    loading: false,
                });
            })
            .catch((err) => {
                this.setState({
                    nationalityData: [],
                    loading: false,
                });
            });
        } else {
            this.setState({ showClose: false });
            this.handleGetNationality();
        }
    };

    handleCloseSearch = () => {
        this.setState({
            showClose: false,
            UserSearch: "",
            loading: true
        });
        this.handleGetNationality();
    };

    handleChangeNationality = (event) => {
        let tempProfileEditPayload = this.state.inputpayload;
        tempProfileEditPayload['nationality'] = event.target.value;
    
        this.setState({
          inputpayload: tempProfileEditPayload,
          selectedCountry: event.target.value,
        }, () => this.checkIfFormValid());
    }

  startloading = () => {
    this.setState({ loading: true });
  };

  stoploading = () => {
    this.setState({ loading: false });
  };

  handleSaveUserDetail = async () => {
    let ProPic = "";

    // Profile Pic AWS Upload
    if (this.state.profilepic) {
      ProPic = await this.uploadFilesProfile(this.state.profilepic);
    }

    // Profile Pic Object
    let profilepicImg = {
      profilePic: ProPic,
    };

    let Apiresponse = this.props.UserProfiledata;
    let { firstName, mobile, email, profilePic, lastName, nationality,dateOfBirth } = Apiresponse;

    let finalpayload = {
      nationality: this.state.inputpayload && this.state.inputpayload.nationality
                    ? this.state.inputpayload.nationality : nationality,
      mobile: mobile,
      firstName: firstName,
      lastName: lastName,
      dateOfBirth :dateOfBirth,
      email: email,
      storeName: {},
      logoImages: {},
      profilePic: profilePic || "",
      officeNumber: {},
      websiteUrl: "",
      headOffice: {},
      citiesOfOperation: {},
    };

    // Profile Pic Key Value for API
    profilepicImg["profilePic"]
      ? (finalpayload["profilePic"] = profilepicImg["profilePic"])
      : (finalpayload["profilePic"] = profilePic);

    patchProfileData(finalpayload)
      .then((data) => {
        const {locale} = this.props;
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: locale?.UserProfileUpdateMsg,
            variant: "success",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
          
        });
        this.props.handleUpdatedData();
        this.props.onClose();
      })
      .catch((err) => {
        this.throwError(err.response);
        this.props.onClose();
      });
  };

    // Showing Error
    throwError = (errData) => {
        switch (errData ? errData.status : "DEFAULT") {
          case 400:
            this.props.dispatch({
              type:SHOW_SNACKBAR,
              data:{
                message: errData.data.message,
                variant: "error",
                timeout: 3000,
                horizontal: "left",
                vertical: "bottom",
                open:true,
              }
            });
            break;
    
          default:
            if (errData && errData.status === 500) {
              this.props.dispatch({
                type:SHOW_SNACKBAR,
                data:{
                  message: errData.data.message,
                  variant: "error",
                  timeout: 3000,
                  horizontal: "left",
                  vertical: "bottom",
                  open:true,
                }
              });
            } else {
              this.props.dispatch({
                type:SHOW_SNACKBAR,
                data:{
                  message: errData.data.message,
                  variant: "error",
                  timeout: 3000,
                  horizontal: "left",
                  vertical: "bottom",
                  open:true,
                }
              });
            }
            break;
        }
    
        setTimeout(() => {
          this.clearError();
        }, 10000);
      };

  render() {
    const { loading, nationalityData, showClose, UserSearch } = this.state;
    const { handleChangeNationality, classes, onClose, locale } = this.props;
    const nationalityOptions =
    nationalityData && nationalityData.length > 0
      ? nationalityData.map((currency, currencyIndex) => ({
          value: currency.name,
          label: currency.name,
          currencyCode: currency.currencyCode,
          currencySymbol: currency.currencySymbol,
          currencyCountryCode: currency.countryCode,
        }))
      : "";
    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              {!this.state.currentScreen ? (
                <div className="Nationality_container">
                  {/* Header Module */}
                  <StaticMobileHeader
                    HeaderName="Change Nationality"
                    onClose={onClose}
                  />
                  <div className="py-1 col-12" style={{ marginTop: "50px" }}>
                    <form>
                      <div className="input_mobile position-relative">
                        <TextField
                          id="standard-name"
                          label={
                            <Wrapper>
                              {locale?.nationality} <span className="redcir">*</span>
                            </Wrapper>
                          }
                          placeholder={locale?.SearchNationality}
                          multiline
                          className={"c_textField"}
                          defaultValue={this.props.UserProfiledata.nationality}
                          value={UserSearch}
                          onChange={(event) => this.handleSearchCountry(event)}
                          margin="normal"
                          name={NAME}
                        />
                        {showClose ? (
                            <Image
                                src={CROSS}
                                className="close_icon"
                                alt="clear_search"
                                onClick={this.handleCloseSearch}
                                priority
                            />
                        ) : (
                            ""
                        )}
                      </div>

                       <div className="contaionSection sectionArea">
                            {loading ? (
                                <div className="loader_section">
                                    {/* <CircularUnderLoad
                                        loaderStyle={{ color: THEME_COLOR }}
                                        thickness={2}
                                    /> */}
                                    <CircularProgress size={34} className={classes.buttonProgress} />
                                </div>
                            ) : (
                                <div className="cmn_tablecell sectionArea">
                                    <div className="cmn_tablecell">
                                        <form >
                                            <FormGroup>
                                                <div className="col-12 px-0 mt-1 d-flex justify-content-between">
                                                    <div className="position-relative w-100 nationalityOptions">
                                                        {nationalityOptions && nationalityOptions.length > 0
                                                            ? nationalityOptions.map((rating, ratingIndex) => (
                                                                <RadioGroup
                                                                aria-label="rating-filter"
                                                                name="rating-filter"
                                                                // value={currentPrice}
                                                                onChange={(event) =>
                                                                    this.handleChangeNationality(event)
                                                                }
                                                                >
                                                                <FormControlLabel
                                                                    key={"rating-desk-price" + ratingIndex}
                                                                    value={rating.value}
                                                                    classes={{
                                                                        root: classes.labelRoot,
                                                                        label: classes.label,
                                                                    }}
                                                                    className={classes.smallRadioButton}
                                                                    labelPlacement="start"
                                                                    checked={
                                                                      this.state.selectedCountry ? rating.value == this.state.selectedCountry : this.props.UserProfiledata.nationality === rating.value
                                                                    }
                                                                    control={
                                                                    <Radio
                                                                        classes={{
                                                                            root: classes.radioRoot,
                                                                            checked: classes.checked,
                                                                        }}
                                                                        style={{color:"var(--font-color)"}}
                                                                    />
                                                                    }
                                                                    // label={rating.name}
                                                                    label={<div className={`text-left NationalityLable ${this.state.selectedCountry == rating.value ? `activeColor` : ``}`}>{rating.name || rating.label}</div>}
                                                                />
                                                                </RadioGroup>
                                                            )
                                                        ) : (
                                                            <div className="text-center">{locale?.CountriesNotFound}</div>
                                                        )}
                                                    </div>    
                                                </div>

                                            </FormGroup>
                                        </form>
                                    </div>
                                </div>
                            )}
                        </div>

                      <div className="change_btn">
                        <CircularProgressButton
                          buttonText={locale?.UpdateNationality}
                          onClick={this.handleSaveUserDetail}
                          disabled={!this.state.isFormValid}
                        //   loading={loading}
                        />
                      </div>
                    </form>
                  </div>
                </div>
              ) : (
                this.state.currentScreen
              )}

              <style jsx>{`
                .Nationality_container {
                  width: 100vw;
                  height: calc(100vh - 54px);
                }

                .activeColor{
                    color: ${THEME_COLOR}
                }

                .nationalityOptions{
                    height: 517px;
                    overflow: auto;
                }

                .loader_section{
                    height: 517px;
                }

                .errmsg {
                  font-size: 13px;
                  color: red;
                }

                :global(.change_btn > div > div > button) {
                  background: #393d7f;
                  color: #2F2F2F;
                  width: 100%;
                  text-transform: none;
                }
                :global(.close_icon) {
                    position: absolute;
                    right: 13px;
                    cursor: pointer;
                    top: 38px;
                    width: 10px;
                }

                  
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(ChangeNationality));