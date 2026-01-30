import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import Chip from "@material-ui/core/Chip";
import Paper from "@material-ui/core/Paper";
import AddIcon from "@material-ui/icons/Add";
import { getCountries, getCities } from "../../../services/generic";
import TagFacesIcon from "@material-ui/icons/TagFaces";
import MainDrawer from "../../../components/Drawer/Drawer";
import SelectCity from "./select-city";
import SelectCountry from "./select-country";

// Assets && Color
import {
  WHITE_COLOR,
  FONT_FAMILY,
  Delete,
  THEME_COLOR_LIGHT,
  THEME_COLOR,
} from "../../../lib/config";

// Redux Components
import { connect } from "react-redux";

const styles = (theme) => ({
  root: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    boxShadow: "none",
    fontFamily: FONT_FAMILY,
    padding: theme.spacing.unit / 2,
  },
  chip: {
    marginTop: "5px",
    marginRight: "3px",
    fontFamily: FONT_FAMILY,
  },
});

let UserCountryList = "";
let SelectOperation = {};

class CountryOperation extends React.Component {
  state = {
    City: false,
    Country: false,
  };

  componentDidMount() {
    this.props.onRef ? this.props.onRef(this) : "";
    this.getCountriesFunc();

    const { citiesOfOperation } = this.props.UserProfiledata || {};

    UserCountryList =
      this.props.UserProfiledata &&
      this.props.UserProfiledata.citiesOfOperation &&
      this.props.UserProfiledata.citiesOfOperation.city;

    citiesOfOperation &&
      Object.keys(citiesOfOperation).map((item) => {
        if (item == "country") {
          citiesOfOperation[item] &&
            citiesOfOperation[item].map((data) => {
              this.getCitiesFunc(data._id);
            });
        }
      });

    this.setState({
      totalOperationAreaCountry: citiesOfOperation.country || [],
    });
  }

  getPayload = () => this.state.selectedCityData || {};

  // Get City's Module
  getCitiesFunc = (countryId) => {
    let cityPayload = {
      countryId: countryId,
    };

    getCities(cityPayload)
      .then((data) => {
        let cityData = data.data.data;
        this.setState({ cityData: cityData, [countryId]: cityData }, () => {
        });
      })
      .catch((err) => {});
  };

  // Get Country List
  getCountriesFunc = () => {
    getCountries()
      .then((data) => {
        let countryData = data.data.data;
        this.setState(
          {
            countryData: countryData,
            selectedCountryData: countryData ? countryData[0] : null,
          },
          () => {
            this.getCitiesFunc(
              this.state.countryData ? this.state.countryData[0]["_id"] : ""
            );
          }
        );
      })
      .catch((err) => {});
  };

  // Chip Selection Module
  handleChipSelection = (data) => {
    let tempCityData = this.state.selectedCityData || [];
    let exist = tempCityData.findIndex((city) => city.cityId === data.cityId);
    if (exist < 0) {
      tempCityData.push({ ...data });
    } else {
      tempCityData.splice(exist, 1);
    }

    this.setState(
      {
        selectedCityData: tempCityData,
        isFormValid: tempCityData && tempCityData.length > 0 ? true : false,
      },
      () => {
        // this.props.handleCitydata(this.state.selectedCityData);
      }
    );
  };

  // Country Change Module
  onCountryChange = (event) => {
    let selectedCountry = this.state.countryData
      ? this.state.countryData.findIndex(
          (item) => item._id === event.target.value
        )
      : -1;
    this.setState(
      {
        selectedCityData: [],
        selectedCountryData:
          selectedCountry > -1 ? this.state.countryData[selectedCountry] : null,
      },
      () => {
        // this.props.handleCountrydata(this.state.selectedCountryData);
      }
    );
    this.getCitiesFunc(event.target.value);
  };

  // To Delete Country & City
  handleCountryDelete = (data) => {
    const { totalOperationAreaCountry } = this.state;
    let dummyarr = [];
    dummyarr = [...totalOperationAreaCountry];
    dummyarr.splice(0, 1);
    this.setState({ totalOperationAreaCountry: dummyarr }, () => {
      this.props.handleOpration(this.state.totalOperationAreaCountry, "");
    });
  };

  // Common Open Drawer
  OpenDrawer = (name) => {
    this.setState({ [name]: true });
  };

  // Common Close Drawer
  closeDrawers = (name) => {
    this.setState({ [name]: false });
  };

  // Adding the data after Selceting Country and City
  handleScrrendata = (data, key) => {
    let incomingdata = data;
    this.setState({ incomingdata: incomingdata }, () => {
      SelectOperation[key] = this.state.incomingdata;
    });

    this.setState({
      totalOperationAreaCountry:
        SelectOperation && SelectOperation ? SelectOperation.country : "",
    });
  };

  render() {
    const { classes, UserProfiledata } = this.props;
    const {
      countryData,
      cityData,
      selectedCityData,
      totalOperationAreaCountry,
    } = this.state;

    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <div className="p-0 pb-4 col-12">
                <h5 className="pt-4 pb-3 m-0 profile_info">
                  Countries of operation
                </h5>

                {totalOperationAreaCountry &&
                  totalOperationAreaCountry.map((item) => (
                    <Wrapper>
                      <div className="pb-1 row align-items-center">
                        <div className="col-10">
                          <p className="country_title">{item.country}</p>
                        </div>
                        <div className="col-2 text-center">
                          <img
                            src={Delete}
                            width="18px"
                            onClick={this.handleCountryDelete.bind(this, item)}
                            alt=""
                          />
                        </div>
                      </div>

                      {this.state[item._id] &&
                        this.state[item._id].map((data) => (
                          <div className="m-0 row chip_model">
                            <Chip
                              key={data.cityId}
                              // icon={icon}
                              label={data.cityName}
                              className={classes.chip + " activeChip"}
                            />
                          </div>
                        ))}
                    </Wrapper>
                  ))}
              </div>

              <div className="pt-2">
                {/* <p onClick={this.OpenDrawer.bind(this, "City")}>Add City</p> */}
                <p
                  className="add_country"
                  onClick={this.OpenDrawer.bind(this, "Country")}
                >
                  + Add Country
                </p>
              </div>

              {/* Select City Drawer */}
              <MainDrawer open={this.state.City}>
                <SelectCity
                  onClose={this.closeDrawers}
                  cityData={cityData}
                  handleOpration={this.props.handleOpration}
                  isOpen={this.OpenDrawer}
                  handleScrrendata={this.handleScrrendata}
                />
              </MainDrawer>

              {/* Select Country Drawer */}
              <MainDrawer open={this.state.Country}>
                <SelectCountry
                  onClose={this.closeDrawers}
                  countryData={countryData}
                  handleOpration={this.props.handleOpration}
                  isOpen={this.OpenDrawer}
                  handleScrrendata={this.handleScrrendata}
                />
              </MainDrawer>

              <style jsx>{`
                .profile_info {
                  //font-weight: 600;
                }

                .inputBox {
                  width: 100%;
                  border: 1px solid #adadad;
                  font-size: 14px;
                }

                .country_title {
                  margin: 0;
                  // font-weight: 500;
                }

                :global(.chip_model > div > div) {
                  background: ${WHITE_COLOR};
                  border: 1px solid;
                  border-radius: inherit;
                }

                :global(.add_country) {
                  font-size: 13px;
                  color: ${THEME_COLOR} !important;
                }

                :global(.activeChip) {
                  color: ${WHITE_COLOR} !important;
                  background: ${THEME_COLOR_LIGHT} !important;
                  border-radius: 2px !important;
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

export default connect(mapStateToProps)(withStyles(styles)(CountryOperation));
