import React, { Component } from "react";
import Wrapper from "../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import Chip from "@material-ui/core/Chip";
import Paper from "@material-ui/core/Paper";
import TagFacesIcon from "@material-ui/icons/TagFaces";
import AddIcon from "@material-ui/icons/Add";

// Assets && Color
import {
  FONT_FAMILY,
  WHITE_COLOR,
  THEME_COLOR_LIGHT,
  GREY_VARIANT_4,
  GREY_VARIANT_3,
  GREEN_COLOR,
  RED_COLOR,
  THEME_COLOR
} from "../../../lib/config";

// Imported Component
import CircularProgressButton from "../../../components/loader/progress-loader";

// Services
import { getCountries, getCities } from "../../../services/generic";
import { patchProfileData } from "../../../services/profile";

const styles = theme => ({
  container: {
    display: "flex",
    flexWrap: "wrap"
  },
  textField: {
    marginLeft: 0,
    marginRight: 0,
    width: 450,
    marginTop: 15
  },
  textFieldinner: {
    marginLeft: 0,
    marginRight: 0,
    width: 175,
    marginTop: 15
  },
  root: {
    display: "flex",
    flexWrap: "wrap",
    boxShadow: "none"
  },
  formControl: {
    margin: theme.spacing.unit,
    minWidth: 380,
    marginRight: 0,
    marginLeft: 0
  },
  selectEmpty: {
    marginTop: theme.spacing(2)
  },
  textField: {
    width: 380,
    marginTop: 0,
    marginBottom: 0
  },
  root: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    boxShadow: "none",
    fontFamily: FONT_FAMILY,
    padding: theme.spacing.unit / 2
  },
  chip: {
    marginTop: "5px",
    marginRight: "3px",
    fontFamily: FONT_FAMILY
  }
});

class CityOpeation extends Component {
  state = {
    chipData: []
  };

  handleChange = event => {
    this.setState({ [event.target.name]: event.target.value });
  };

  onCountryChange = event => {
    let selectedCountry = this.state.countryData
      ? this.state.countryData.findIndex(
          item => item._id === event.target.value
        )
      : -1;
    this.setState({
      selectedCityData: [],
      selectedCountryData:
        selectedCountry > -1 ? this.state.countryData[selectedCountry] : null
    });
    this.getCitiesFunc(event.target.value);
  };

  handleChipSelection = data => {
    let tempCityData = this.state.selectedCityData || [];
    let exist = tempCityData.findIndex(city => city.cityId === data.cityId);
    if (exist < 0) {
      tempCityData.push({ ...data });
    } else {
      tempCityData.splice(exist, 1);
    }

    this.setState({
      selectedCityData: tempCityData,
      isFormValid: tempCityData && tempCityData.length > 0 ? true : false
    });
  };

  getCitiesFunc = countryId => {
    let cityPayload = {
      countryId: countryId
    };

    getCities(cityPayload)
      .then(data => {
        let cityData = data.data.data;
        this.setState({ cityData: cityData });
      })
      .catch(err => {});
  };

  getCountriesFunc = () => {
    getCountries()
      .then(data => {
        let countryData = data.data.data;
        this.setState(
          {
            countryData: countryData,
            selectedCountryData: countryData ? countryData[0] : null
          },
          () => {
            this.getCitiesFunc(
              this.state.countryData ? this.state.countryData[0]["_id"] : ""
            );
          }
        );
      })
      .catch(err => {});
  };

  startLoading = () => {
    this.setState({ loading: true });
  };

  stopLoading = () => {
    this.setState({ loading: false });
  };

  updateDistributorDataFunc = () => {
    this.startLoading();

    let CountryOpeation = {
      city: this.state.selectedCityData,
      country: [this.state.selectedCountryData]
    };

    // Merging two Payload
    let updatedCountrydata = {
      city: [
        ...this.props.Userdata.citiesOfOperation.city,
        ...CountryOpeation.city
      ],
      country: [
        ...this.props.Userdata.citiesOfOperation.country,
        ...CountryOpeation.country
      ]
    };

    let Apiresponse = this.props.Userdata;
    let {
      firstName,
      mobile,
      email,
      storeName,
      logoImages,
      officeNumber,
      websiteUrl,
      headOffice,
      citiesOfOperation,
      profilePic,
      contactPersonCountryCode,
      contactPersonMobile,
      contactPersonName,
      contactPersonEmail
    } = Apiresponse;

    let finalpayload = {
      firstName: firstName,
      mobile: mobile,
      email: email,
      storeName: storeName,
      logoImages: logoImages || "",
      profilePic: profilePic || "",
      officeNumber: officeNumber,
      websiteUrl: websiteUrl,
      headOffice: headOffice,
      citiesOfOperation: updatedCountrydata || citiesOfOperation,
      contactPersonCountryCode: contactPersonCountryCode,
      contactPersonMobile: contactPersonMobile,
      contactPersonName: contactPersonName,
      contactPersonEmail: contactPersonEmail
    };
  };

  throwError = errData => {
    switch (errData ? errData.status : "DEFAULT") {
      case 401:
        this.setState({ errMsg: errMsg && errData.data.message });
        break;
      case 410:
        this.setState({ errMsg: errMsg && errData.data.message });
        break;
      case 404:
        this.setState({ errMsg: errMsg && errData.data.message });
        break;
      case 411:
        this.setState({ errMsg: errMsg && errData.data.message });
        break;
      default:
        // this.setState({ errMsg: errData.data.message });
        break;
    }

    setTimeout(() => {
      this.clearError();
    }, 3000);
  };

  clearError = () => {
    this.setState({ errMsg: null });
  };

  componentDidMount = () => {
    this.getCountriesFunc();
  };

  render() {
    const { classes } = this.props;
    const {
      countryData,
      cityData,
      selectedCityData,
      loading,
      isFormValid,
      errMsg
    } = this.state;

    return (
      <Wrapper>
        <div className="CityeditModal">
          <div className="col-12 p-0 text-right">
            <i
              className="fas fa-times closeBtn"
              onClick={this.props.handleCloseCountry}
            />
          </div>

          <div className="p-0 col-12 text-center">
            <h6 className="py-2">Countries of Operation</h6>
          </div>

          {/* Body Module */}
          <div className="p-0 col-12 country_content">
            <form noValidate autoComplete="off">
              <div className="inputControlGroup">
                <label
                  for="Country"
                  className="inputLabel d-block country_name"
                >
                  Select Country <span className="redcir">*</span>
                </label>
                <select id="Country" onChange={this.onCountryChange}>
                  {countryData &&
                    countryData.map((country, countryIndex) => (
                      <option
                        key={"country-desk" + countryIndex}
                        value={country._id}
                      >
                        {country.country}
                      </option>
                    ))}
                </select>
              </div>
            </form>

            {/* City Module */}
            <div className="pt-2">
              {cityData && cityData.length > 0 ? (
                <Paper className={classes.root}>
                  {cityData &&
                    cityData.map(data => {
                      let icon = null;
                      return (
                        <Chip
                          key={data.cityId}
                          avatar={
                            <span
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "ce nter",
                                width: "14px",
                                marginLeft: "7px"
                              }}
                            >
                              <AddIcon
                                style={{ width: "16px", height: "16px" }}
                              />
                            </span>
                          }
                          label={data.cityName}
                          className={`                                
                                ${classes.chip}                                 
                                ${
                                  selectedCityData &&
                                  selectedCityData.findIndex(
                                    city => city.cityId === data.cityId
                                  ) >= 0
                                    ? "activeChip"
                                    : ""
                                }
                                  `}
                          onClick={this.handleChipSelection.bind(this, data)}
                        />
                      );
                    })}
                </Paper>
              ) : (
                ""
              )}
            </div>
          </div>

          {/* Save btn Module */}
          <div className="submit_modelbtn">
            {!selectedCityData ||
            (selectedCityData && selectedCityData.length < 1) ? (
              <p className="mb-2 infoMessage text-center">
                At least 1 city should be selected
              </p>
            ) : (
              ""
            )}

            {errMsg ? (
              <p className="m-0 errMessage">{this.state.errMsg}</p>
            ) : (
              ""
            )}

            <CircularProgressButton
              buttonText={"Add"}
              onClick={this.updateDistributorDataFunc}
              loading={loading}
              disabled={!isFormValid}
            />
          </div>
        </div>
        <style>
          {`
            .submit_modelbtn > div  > div {          
              margin: 0;
            }

            .activeChipmodel {
              color: ${WHITE_COLOR} !important;
              background: ${THEME_COLOR_LIGHT} !important;
            }

            .redcir {
              color: red;
            }

            .submit_modelbtn > div  > div > button {          
              width: 100%;
              height: auto;
              margin: 0;
            }       

            :global(.MuiChip-clickable:focus){
              background-color: rgb(134, 134, 241) !important;
            }

           .MuiChip-clickable:focus{
              background-color: rgb(134, 134, 241) !important;
            }

            .country_content {
              display: table-cell;
              width: 385px;
              height: 290px;
            }

            .country_name {
              font-size: 13px;
              color: #000;
            }

            .CityeditModal{
              padding: 15px 25px;
              min-width: 430px;
              max-width: 400px;
              min-height: 445px;
              height: 445px;
            }   
            
            .cmn_tablecell{
              display: table-cell;
              width: 385px;
              height: 310px;
            }

            .closeBtn{
             font-size:19px;
                cursor: pointer;
            }

            .selectbox {
                width:100%;
            }

            .signup_form :global(.inputFields) {
              width: 100%;
              border-radius: 4px;
              border: 1px solid ${GREY_VARIANT_4};
              padding: 5px 3px;
              font-size: 14px;
            }

            .inputControlGroup {
              display: block;
              width: 100%;
              margin: 2px 0px;
            }

            .signup_form :global(.inputFields:focus) {
              outline: none;
            }

            .signup_form :global(.inputLabel) {
              font-size: 14px;
              color: ${GREY_VARIANT_3};
            }

            #Country {
              width: 100%;
              border-radius: 4px;
              border: 1px solid ${GREY_VARIANT_4};
              padding: 5px 3px;
              font-size: 14px;
            }

            :global(.activeChip) {
              color: ${WHITE_COLOR};
              background: ${THEME_COLOR_LIGHT} !important;
            }

            .infoMessage {
              text-transform: capitalize;
              font-weight: 400;
              font-size: 12px;
              color: ${GREEN_COLOR};
              line-height: 15px;
            }

            .errMessage {
              text-transform: capitalize;
              font-weight: 400;
              font-size: 12px;
              color: ${RED_COLOR};
              line-height: 15px;
            }

            .distributor_content {
              display: table-cell;
              width: 385px;
              height: 317px;
            }

            .finish_btn {
              background: ${THEME_COLOR};
              color: #fff;
              border: none;
              border-radius: 2px;
              text-transform: uppercase;
              width: 100%;
              padding: 10px;
              letter-spacing: 5px;
              //font-weight: 700;
              font-size: 14px;
            }
            
            `}
        </style>
      </Wrapper>
    );
  }
}

export default withStyles(styles)(CityOpeation);
