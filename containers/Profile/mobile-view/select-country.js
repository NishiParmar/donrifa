import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormHelperText from "@material-ui/core/FormHelperText";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormControl from "@material-ui/core/FormControl";
import FormLabel from "@material-ui/core/FormLabel";

// Assets and Color
import { THEME_COLOR, WHITE_COLOR, FILTER_WISHLIST } from "../../../lib/config";

// Redux Components
import { connect } from "react-redux";

const styles = theme => ({
  root: {
    display: "flex"
  },
  formControl: {
    margin: 0
  },
  group: {
    margin: 0
  },
  labellabel: {
    margin: 0
  }
});

let SelectedCountry = [];

let inactive = {
  background: "#aeaec5",
  position: "absolute",
  right: "20px",
  bottom: "15px",
  fontSize: "26px",
  padding: "8px 15px",
  borderRadius: "50%",
  color: "#fff"
};

let active = {
  background: "#393D7F",
  position: "absolute",
  right: "20px",
  bottom: "15px",
  fontSize: "26px",
  padding: "8px 15px",
  borderRadius: "50%",
  color: "#fff"
};

class SelectCountry extends React.Component {
  state = {
    value: "female",
    searchedData: []
  };

  handleback = () => {
    this.props.onClose("Country");
  };

  handlenext = () => {
    this.props.isOpen("City");
  };

  handleCity = () => {
    this.state.valid == true ? this.props.updateScreen("City", "") : "";
  };

  handlebackDistributor = () => {
    this.props.updateScreen("showDistContactInfo", "");
  };

  

  // Function for the Change Country
  handleChange = name => event => {
    this.setState({ value: event.target.value, valid: true }, () => {
      this.props.handleGetCityData(name);
      this.props.mobile
        ? this.props.handleCountryMobileOperation(this.state.value, "country")
        : "";
      //   this.props.mobile
      //   ? this.props.handleCountryMobileOperation(this.state.value, "country")
      //   : this.props.handleOpration(this.state.value, "country");
      // this.props.handleScrrendata(this.state.value, "country");
    });
  };

  render() {
    const { classes, countryData } = this.props;


    return (
      <Context.Consumer>
        {context => {
          return (
            <Wrapper>
              <div className="select_content">
                {/* Title Module */}
                <div className="pt-4 pb-3 col-12">
                  {this.props.mobile ? (
                    <i
                      className="back_arrow fa fa-arrow-left"
                      onClick={this.handlebackDistributor}
                    />
                  ) : (
                    <i
                      className="back_arrow fa fa-arrow-left"
                      onClick={this.handleback}
                    />
                  )}

                  <h5 className="m-0 pt-3 citi_title">Select Country</h5>
                </div>

                <div className="col-12">
                  {/* Filter Module */}
                  <div className="pb-2 col-12 text-right">
                    <div className="row">
                      <div className="col-12 p-0 input_wishlist position-relative">
                        <i className="fas fa-search search_icon" />
                        <input
                          type="text"
                          placeholder="Search Country"
                          className="coun_search"
                          // onChange={event => this.handleTextChange(event)}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="select_data col-12">
                  {countryData && countryData.length > 0
                    ? countryData.map((data, index) => (
                        <div key={index} className={classes.root}>
                          <FormControl className="col-12 signup_country">
                            <RadioGroup
                              name="Country"
                              className={classes.group}
                              onChange={this.handleChange(data)}
                              value={this.state.value}
                            >
                              <FormControlLabel
                                value={data._id}
                                control={<Radio color="primary" />}
                                label={data.countryName}
                                labelPlacement="start"
                                className={classes.labellabel}
                              />
                            </RadioGroup>
                          </FormControl>
                        </div>
                      ))
                    : ""}
                </div>
              </div>

              {/* save btn */}
              {this.props.mobile ? (
                <div
                  style={
                    this.state.valid
                      ? {
                          ...active
                        }
                      : { ...inactive }
                  }
                >
                  <i className="fas fa-arrow-right" onClick={this.handleCity} />
                </div>
              ) : (
                <div className="save_drawerbtn">
                  <i className="fas fa-arrow-right" onClick={this.handlenext} />
                </div>
              )}

              <style jsx>{`
                .select_content {
                  width: 100vw;
                  height: 100vh;
                }

                .coun_search {
                  padding-left: 35px !important;
                }

                .back_arrow {
                  font-size: 26px;
                }

                .search_icon {
                  position: absolute;
                  left: 10px;
                  top: 13px;
                }

                :global(.MuiTypography-body1) {
                  position: absolute;
                  left: 0;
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

                .filter_wishlist {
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

                .filter {
                  font-size: 24px;
                  border: 1px solid #919191;
                  padding: 7px 12px;
                  border-radius: 4px;
                }

                :global(.filter_title) {
                  font-size: 15px;
                }

                .pro_name {
                  font-size: 14px;
                  // font-weight: 500;
                  overflow: hidden;
                  display: -webkit-box;
                  -webkit-line-clamp: 2;
                  -webkit-box-orient: vertical;
                  margin-bottom: 5px !important;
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

const mapStateToProps = state => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale
  };
};

export default connect(mapStateToProps)(withStyles(styles)(SelectCountry));
