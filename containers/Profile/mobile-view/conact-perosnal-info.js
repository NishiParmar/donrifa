import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";

// Assets && Color
import { PROFILE_IMG, AF_Profile, FONT_FAMILY_IM } from "../../../lib/config";
import UserProfile from "./drawer/userprofile-drawer";

// Imported Components
import MainDrawer from "../../../components/Drawer/Drawer";
import LocationSearchInput from "../../../containers/location/location-search-box";

// Redux Components
import { connect } from "react-redux";

// International-Tel-Input
import IntlTelInput from "react-intl-tel-input";

let tempsignUpPayload = {};

const styles = (theme) => ({
  container: {
    display: "flex",
    flexWrap: "wrap",
  },
  textField: {
    width: "100%",
    margin: 0,
  },
  dense: {
    marginTop: 19,
  },
  menu: {
    width: 200,
  },
});

class ContactperosnalInfo extends React.Component {
  state = {
    address: "0165, Kenmtion Case, United State of America",
    number: false,
    url: "www.appscrip.com",
    inputpayload: {},
    AddAddress: false,
  };

  componentDidMount() {
    this.props.onRef ? this.props.onRef(this) : "";
  }

  getPayload = () => this.state.inputpayload || {};

  // Open Profile Drawer
  OpenAddressDrawer = (key) => {
    this.setState({ number: true, currentPhoneType: key }, () => {
    });
  };

  CloseDrawer = () => {
    this.setState({ number: false, mobilenumber: false });
  };

  // Get Address from Google Module
  updateUserAddress = (data) => {
    if (data) {
      let headOfficeAddress = {
        headOfficeLat: data.lat.toString(),
        headOfficeLongi: data.lng.toString(),
        headOfficeAddress: data.address || "Bangalore",
        headOfficeCountry: data.country,
        headOfficeCity: data.city,
        headOfficeArea: data.area || "Ganganagar",
      };

      tempsignUpPayload["addLine1"] = data.address;
      tempsignUpPayload["country"] = data.country;
      tempsignUpPayload["latitude"] = data.lat;
      tempsignUpPayload["longitude"] = data.lng;
      this.setState(
        {
          inputpayload: tempsignUpPayload,
          isAddressSelected: true,
        },
        () => {
          let temppayload = {
            ...this.props.UserProfiledata.headOffice,
          };

          temppayload["headOfficeAddress"] = data.address || "";
          temppayload["headOfficeArea"] = data.area || "";
          temppayload["headOfficeCity"] = data.country;
          temppayload["headOfficeCityId"] = "";
          temppayload["headOfficeCountry"] = data.country;
          temppayload["headOfficeCountryCode"] =
            this.props.UserProfiledata.headOffice && this.props.UserProfiledata.headOffice.headOfficeCountryCode;
          temppayload["headOfficeCountryId"] = "";
          temppayload["headOfficeLat"] = data.lat.toString();
          temppayload["headOfficeLongi"] = data.lng.toString();
          temppayload["headOfficeNumber"] =
            this.props.UserProfiledata.headOffice && this.props.UserProfiledata.headOffice.headOfficeNumber;
          temppayload["headOfficeZipCode"] = "";

          this.props.handleUsertempAddress(temppayload);
        }
      );
    } else {
      this.setState({ isAddressSelected: false });
    }
  };

  // Function for input type
  handleChange = (name) => (event) => {
    let inputControl = event.target;
    tempsignUpPayload[[name]] = event.target.value && event.target.value.length > 0 ? event.target.value : " ";
    this.setState({
      inputpayload: tempsignUpPayload,
      [inputControl.name]: true,
    });
  };

  // Getting Current Address From Selected Data
  handleCurrentAddress = (data) => {
    this.setState({ address: data });
  };

  handleOpenAddressDrawer = () => {
    this.setState({ AddAddress: true });
  };

  handleCloseAddressDrawer = () => {
    this.setState({ AddAddress: false });
  };

  // Sending User Headoffice Address to the Location Module
  getHeadOfficeAddress = (userData) => {
    return userData && userData.headOffice ? userData.headOffice.headOfficeAddress : "";
  };

  render() {
    const { classes, UserProfiledata, UserAddress } = this.props;
    const { handleChange } = this;
    const { contactPersonName, contactPersonEmail } = this.state.inputpayload;


    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <div className="p-0 col-12">
                <h5 className="py-3 m-0 profile_info">Contact Perosnal Information</h5>

                <from>
                  {/* Contact Name Info */}
                  <div className="pb-4 user_address">
                    <TextField
                      id="standard-name"
                      label={
                        <span>
                          Contact Name of Person <span className="redcir">*</span>
                        </span>
                      }
                      className={"c_textField"}
                      value={
                        (contactPersonName && contactPersonName) ||
                        (UserProfiledata && UserProfiledata.contactPersonName)
                      }
                      onChange={handleChange("contactPersonName")}
                      margin="normal"
                    />
                  </div>

                  {/* Contact Email Info */}
                  <div className="pb-4 user_address">
                    <TextField
                      id="standard-name"
                      label={
                        <span>
                          Contact Email of Person <span className="redcir">*</span>
                        </span>
                      }
                      className={"c_textField"}
                      onChange={handleChange("contactPersonEmail")}
                      value={
                        (contactPersonEmail && contactPersonEmail) ||
                        (UserProfiledata && UserProfiledata.contactPersonEmail)
                      }
                      margin="normal"
                    />
                  </div>

                  {/* Conntact perosnal Number Module */}
                  <a onClick={() => this.props.Isopen("ContactNumber", 3)}>
                    <div className="pb-4 input_mobile position-relative">
                      <label className="mob_number" for="headNum">
                        Contact Mobile Number of Person <span className="redcir">*</span>
                      </label>
                      <div className="rightside_arrow">
                        <i className="fas fa-chevron-right" />
                      </div>
                      <IntlTelInput
                        name="headNum"
                        placeholder={UserProfiledata && UserProfiledata.contactPersonMobile}
                        containerClassName="intl-tel-input"
                        defaultCountry="ae"
                        inputClassName="form-control phoneinputBox"
                        formatOnInit={true}
                        separateDialCode={true}
                        fieldId="intelinputField"
                        disabled={"true"}
                      />
                    </div>
                  </a>
                </from>
              </div>

              <style jsx>{`
                .profile_info {
                  //font-weight: 600;
                }

                .rightside_arrow {
                  position: absolute;
                  right: 0;
                  z-index: 99;
                }

                .address_find {
                  text-transform: none;
                  color: rgba(0, 0, 0, 0.54);
                  padding: 0px;
                  // font-weight: 500;
                  line-height: 1;
                  letter-spacing: 0.00938em;
                  font-size: 13px;
                }

                :global(.input_mobile > div input) {
                  background: #fff !important;
                  border: none !important;
                  border-bottom: 1px solid rgba(0, 0, 0, 0.42) !important;
                  border-radius: initial !important;
                  color: #000 !important;
                }

                :global(.input_mobile > div input:focus) {
                  outline: 0 !important;
                  box-shadow: none !important;
                }

                :global(.selected-flag) {
                  background: #fff !important;
                }

                :global(.user_address > div > div input) {
                  color: #000 !important;
                }

                .redcir {
                  color: red;
                }

                :global(.user_address > div input) {
                  border: none !important;
                  border-bottom: 1px solid rgba(0, 0, 0, 0.42) !important;
                }

                :global(.user_address > div input:focus) {
                  border-bottom: 2px solid #303f9f !important;
                  outline: none;
                }

                :global(.user_address:focus) {
                  color: #303f9f;
                }

                .mob_number {
                  text-transform: none;
                  color: rgba(0, 0, 0, 0.54);
                  padding: 0px;
                  font-size: 13px;
                  font-family: ${FONT_FAMILY_IM};
                  font-weight: normal;
                  line-height: 1;
                  letter-spacing: 0.00938em;
                }

                .form-control:focus {
                  border-color: #9a9a9a !important;
                  box-shadow: none !important;
                }

                .Change_pass {
                  // font-weight: 500;
                  color: rgb(57, 61, 127);
                  font-size: 16px;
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
    currentLocation: state.currentLocation,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(ContactperosnalInfo));
