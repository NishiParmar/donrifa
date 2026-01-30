import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import FormLabel from "@material-ui/core/FormLabel";
import FormControl from "@material-ui/core/FormControl";
import FormGroup from "@material-ui/core/FormGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormHelperText from "@material-ui/core/FormHelperText";
import Checkbox from "@material-ui/core/Checkbox";
import CircularProgress from "@material-ui/core/CircularProgress";

// Assets and Color
import {
  THEME_COLOR,
  WHITE_COLOR,
  RETAIL_CAT_TEXT,
  STORE_CATEGORY_ID,
} from "../../../lib/config";

// Redux Components
import { connect } from "react-redux";

// Services Components
import { updateDistributorData } from "../../../services/distributor";
import { getCountries, getCities } from "../../../services/generic";
import { authUserSignUpNew } from "../../../services/userAuth";

import {
  setupToken,
  setupUserId,
  setupUserLocation,
  setupUserCity,
  setupUserType,
  setupUserFCMTopic,
} from "../../../lib/data-handler/data-handler";
import { getCookie } from "../../../lib/session";

const styles = (theme) => ({
  root: {
    color: "black",
    "&$checked": {
      color: "blue",
    },
  },
  labellabel: {
    margin: 0,
  },
  progress: {
    margin: theme.spacing(2),
  },
});

let inactive = {
  background: "#aeaec5",
  position: "absolute",
  right: "20px",
  bottom: "15px",
  fontSize: "26px",
  padding: "8px 15px",
  borderRadius: "50%",
  color: "#fff",
};

let active = {
  background: "#393D7F",
  position: "absolute",
  right: "20px",
  bottom: "15px",
  fontSize: "26px",
  padding: "8px 15px",
  borderRadius: "50%",
  color: "#fff",
};

let SelectedCity = [];

class SelectCity extends React.Component {
  state = {
    SelectedCity: [],
    valid: false,
    loader: false,
  };

  componentDidMount() {
    this.getCitiesFunc();
  }

  handleback = () => {
    this.props.onClose("City");
  };

  handleConform = () => {
    this.props.onClose("Country");
    this.props.onClose("City");
  };

  handlebackcountry = () => {
    this.props.updateScreen("Country", "");
  };

  handleCityMobileOperation = (data, key) => {
    let cityoperation = data;
    this.setState({ cityoperation: cityoperation }, () => {
    });
  };

  // Change City and Adding in Array
  handleChange = (name) => (event) => {
    if (event.target.checked) {
      SelectedCity.push(name);
      this.setState({ SelectedCity: SelectedCity, valid: true }, () => {
        {
          this.props.mobile
            ? this.handleCityMobileOperation(this.state.SelectedCity, "city")
            : this.props.handleOpration(this.state.SelectedCity, "city");
          this.props.handleScrrendata(this.state.SelectedCity, "city");
        }
      });
    } else {
      SelectedCity.splice(0, 1);
      this.state.SelectedCity && this.state.SelectedCity.length == 0
        ? this.setState({
            valid: false,
          })
        : "";
    }
  };

  // Start loader
  startloading = () => {
    this.setState({ loader: true });
  };

  // Stop loader
  stoploading = () => {
    this.setState({ loader: false });
  };

  // Get City's Module
  getCitiesFunc = () => {
    let cityPayload = {
      countryId:
        this.props.selectedcountryid && this.props.selectedcountryid._id,
    };

    getCities(cityPayload)
      .then((data) => {
        let cityData = data.data.data;
        this.setState({ cityData: cityData }, () => {
        });
      })
      .catch((err) => {
      });
  };

  // Final API Call
  updateDistributorDataFunc = () => {
    this.startloading();

    let countryData = {
      operationCountryData: [this.props.selectedcountryid],
    };

    let cityData = {
      operationCityData: this.state.SelectedCity,
    };

    let patchPayload = {
      ...this.props.signUpPayload,
      ...this.props.distributorPayload,
      ...this.props.selectedcountryid,
      ...countryData,
      ...cityData,
      categoryId: STORE_CATEGORY_ID,
      categoryName: {
        en: "E-Commerce Patner ",
        ar: "",
        ms: "",
      },
      billingAddress: {
        googlePlaceId: "",
        googlePlaceName: "",
        address: "",
        city: "",
        postCode: "",
        areaOrDistrict: "",
        state: "",
        country: "",
        lat: 0,
        long: 0,
      },
      businessLocationAddress: {
        googlePlaceId: "",
        googlePlaceName: "",
        address: "",
        city: "",
        postCode: "",
        areaOrDistrict: "",
        state: "",
        country: "",
        lat: 0,
        long: 0,
      },
      userType: 2,
      signUpType: 1,
      customerType: 2,
    };

    // move headOfficeCountryCode and headOfficeNumber from main payload to headOffice object.
    patchPayload["headOffice"]
      ? ((patchPayload["headOffice"]["headOfficeCountryCode"] =
          patchPayload["headOfficeCountryCode"]),
        (patchPayload["headOffice"]["headOfficeNumber"] =
          patchPayload["headOfficeNumber"]))
      : "";

    // remove unwanted keys from payload ( only in use at front end side )
    delete patchPayload["headOfficeCountryCode"];
    delete patchPayload["headOfficeNumber"];
    delete patchPayload["confirm_password"];
    delete patchPayload["_id"];
    delete patchPayload["country"];


    this.state.valid == true
      ? authUserSignUpNew(patchPayload)
          .then((data) => {
            this.props.updateScreen("showSuccess", "");
            let regResponse = data.data.data;
            if (regResponse) {
              let userLocation = regResponse.location;

              setupToken(regResponse.token.accessToken);
              setupToken(regResponse.token.accessToken);
              setupUserId(regResponse.sid || regResponse.userId);

              if (RETAIL_CAT_TEXT === getCookie("service")) {
                if (userLocation.lat && userLocation.long) {
                  // setupUserLocation(userLocation.lat, userLocation.long);
                } else {
                  setupUserLocation(
                    userLocation.location.lat,
                    userLocation.location.long
                  );
                }
                setupUserCity(regResponse.city);
              }
              setupUserType(regResponse.userType);
              setupUserFCMTopic(regResponse.fcmTopic);
              this.stoploading();
            } // save new token to cookie
            Router.push("/");
            window.location.href("/");
          })
          .catch((err) => {
            this.stoploading();
          })
      : "";
  };

  throwError = (errData) => {
    const { locale } = this.props;

    switch (errData ? errData.status : "DEFAULT") {
      default:
        if (!errData) {
          this.setState({
            errMsg:
              "Something went wrong while updating the data! Please try again later",
          });
          return;
        }
        if (errData && errData.status >= 500)
          this.setState({ errMsg: "Something went wrong" });
        else
          this.setState({
            errMsg:
              "Something went wrong while updating the data! Please try again later",
          });

        break;
    }

    setTimeout(() => {
      this.clearError();
    }, 3000);
  };

  clearError = () => {
    this.setState({ errMsg: null });
  };

  render() {
    const { classes } = this.props;
    const { cityData, loader } = this.state;

    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <div className="select_content">
                <div className="pt-4 pb-3 col-12">
                  {this.props.mobile ? (
                    <i
                      className="back_arrow fa fa-arrow-left"
                      onClick={this.handlebackcountry}
                    />
                  ) : (
                    <i
                      className="back_arrow fa fa-arrow-left"
                      onClick={this.handleback}
                    />
                  )}

                  <h5 className="m-0 pt-3 citi_title">Select Cities</h5>
                </div>

                <div className="col-12">
                  {/* Filter Module */}
                  <div className="pb-2 col-12 text-right">
                    <div className="row">
                      <div className="col-12 p-0 input_wishlist position-relative">
                        <i className="fas fa-search search_icon" />
                        <input
                          type="text"
                          placeholder="Search Cities"
                          className="coun_search"
                          // onChange={event => this.handleTextChange(event)}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-12">
                  {cityData && cityData.length > 0
                    ? cityData.map((data, index) => (
                        <FormControl className="col-12">
                          <FormGroup>
                            <FormControlLabel
                              control={
                                <Checkbox
                                  color="primary"
                                  id={data.cityId}
                                  onChange={this.handleChange(data)}
                                  classes={{
                                    root: classes.root,
                                    checked: classes.checked,
                                  }}
                                />
                              }
                              labelPlacement="start"
                              label={data.cityName}
                              className={classes.labellabel}
                            />
                          </FormGroup>
                        </FormControl>
                      ))
                    : ""}
                </div>
              </div>

              {/* save btn */}
              <div className="col-12">
                {this.props.mobile ? (
                  loader ? (
                    <div className="col-12 loading_api">
                      <CircularProgress className={classes.progress} />
                    </div>
                  ) : (
                    <div
                      style={
                        this.state.valid
                          ? {
                              ...active,
                            }
                          : { ...inactive }
                      }
                    >
                      <i
                        className="fas fa-arrow-right"
                        onClick={this.updateDistributorDataFunc}
                      />
                    </div>
                  )
                ) : (
                  <div className="save_drawerbtn">
                    <i
                      className="fas fa-arrow-right"
                      onClick={this.handleConform}
                    />
                  </div>
                )}
              </div>

              <style jsx>{`
                .select_content {
                  width: 100vw;
                  height: 100vh;
                }

                .loading_api {
                  position: absolute;
                  right: 10px;
                  bottom: 15px;
                }

                .search_icon {
                  position: absolute;
                  left: 10px;
                  top: 13px;
                }

                .save_drawerbtn > i {
                  font-size: 26px;
                  position: absolute;
                  right: 20px;
                  bottom: 15px;
                  background: ${THEME_COLOR};
                  color: ${WHITE_COLOR};
                  padding: 15px;
                  border-radius: 50%;
                }

                :global(.MuiTypography-body1) {
                  position: absolute;
                  left: 0;
                }

                .back_arrow {
                  font-size: 26px;
                }

                filter_wishlist {
                  padding: 10px;
                  border-radius: 7px;
                  border: 1px solid rgb(209, 209, 209);
                  background: #f5f5f5;
                }

                :global(.Continue_btn > div > div > button) {
                  background: ${THEME_COLOR};
                  color: #2F2F2F;
                  width: 92%;
                  position: fixed;
                  bottom: 15px;
                }

                .sort_title {
                  font-size: 18px;
                  // font-weight: 500;
                }

                .no_wishlist {
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  height: 70vh;
                }

                .input_wishlist input {
                  background: #f5f5f5;
                  border: 1px solid #d1d1d1;
                  height: 42px;
                  width: 100%;
                  border-radius: 7px;
                  padding: 0 10px;
                }

                .input_wishlist input:focus {
                  outline: none;
                }

                .coun_search {
                  padding-left: 35px !important;
                }

                .filter {
                  font-size: 24px;
                  border: 1px solid #919191;
                  padding: 7px 12px;
                  border-radius: 4px;
                }

                :global(.filter_title) {
                  font-size: 15px;
                }

                .old_price {
                  font-size: 11px;
                  color: #7a7a7a;
                  text-decoration: line-through;
                }

                .new_price {
                  font-size: 15px;
                  //font-weight: 600;
                }

                .delete_pro {
                  position: absolute;
                }

                .main_border {
                  border-bottom: 1px dotted #000;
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

export default connect(mapStateToProps)(withStyles(styles)(SelectCity));
