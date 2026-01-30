import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";
// import "../../../public/scss/signupmodel.scss";

// Reuser Components
import InputBox from "../../../components/input-box/input-box";
import {
  PASSWORD,
  NAME,
  EMAIL
} from "../../../lib/input-control-data/input-definitions";
import { THEME_COLOR, GREY_VARIANT_4 } from "../../../lib/config";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import Chip from "@material-ui/core/Chip";
import Paper from "@material-ui/core/Paper";
import TagFacesIcon from "@material-ui/icons/TagFaces";

// import React Node-Module for Mobile-Number Components
import IntlTelInput from "react-intl-tel-input";

// Redux Components
import { connect } from "react-redux";

const styles = theme => ({
  root: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    padding: theme.spacing.unit / 2
  },
  chip: {
    margin: theme.spacing.unit / 2
  }
});

class EditProfile extends React.Component {
  state = {
    editprofile: false,
    chipData: [
      { key: 0, label: "Angular" },
      { key: 1, label: "jQuery" },
      { key: 3, label: "React" },
      { key: 4, label: "Vue.js" }
    ]
  };

  componentDidMount() {
    this.setState({ editprofile: true });
  }

  handleDelete = data => () => {
    if (data.label === "React") {
      alert("Why would you want to delete React?! :)"); // eslint-disable-line no-alert
      return;
    }

    this.setState(state => {
      const chipData = [...state.chipData];
      const chipToDelete = chipData.indexOf(data);
      chipData.splice(chipToDelete, 1);
      return { chipData };
    });
  };

  render() {
    const { classes } = this.props;

    return (
      <Context.Consumer>
        {context => {
          return (
            <Wrapper>
              {this.state.editprofile ? (
                <div className="editprofile_drawer">
                  <div className="px-4">
                    {/* Header Module */}
                    <div className="py-3 col-12 profile_topheader">
                      <div className="align-items-center">
                        <i
                          className="fas fa-long-arrow-alt-left"
                          onClick={this.props.onClose}
                          style={{ fontSize: "20px", cursor: "pointer" }}
                        />
                        <span className="pl-3">Edit Profile</span>
                      </div>
                    </div>
                    {/* Body Module */}
                    <div className="pt-3 pb-2 col-12">
                      <div className="editprofile_form">
                        <form>
                          {/* SignUp Module */}
                          <div className="Signup_data">
                            {/* Name Module */}
                            <div className="pb-2 inputControlGroup">
                              <label className="inputLabel">Name</label>
                              <InputBox
                                className="inputFields"
                                type="text"
                                // onChange={this.handleChange("confirm_password")}
                                name={NAME}
                              />
                            </div>
                            {/* Email Module */}
                            <div className="pb-2 inputControlGroup">
                              <label className="inputLabel">Email</label>
                              <InputBox
                                className="inputFields"
                                type="text"
                                // onChange={this.handleChange("confirm_password")}
                                name={EMAIL}
                              />
                            </div>
                            {/* Phone Number Module */}
                            <div className="pb-2 inputControlGroup">
                              <label className="inputLabel">Phone Number</label>
                              <IntlTelInput
                                preferredCountries={["ae"]}
                                css={["intl-tel-input", "form-control"]}
                                utilsScript={"libphonenumber.js"}
                                //   onSelectFlag={handleflag}
                                //   onPhoneNumberChange={handlephone(
                                //     "mobile",
                                //     "countryCode"
                                //   )}
                                formatOnInit={false}
                                separateDialCode
                                maxLength="10"
                                fieldId={"regPhoneInput"}
                              />
                            </div>
                            {/* Password Module */}
                            <div className="inputControlGroup">
                              <label className="inputLabel">Password</label>
                              <InputBox
                                className="inputFields"
                                type="password"
                                // onChange={this.handleChange("confirm_password")}
                                name={PASSWORD}
                              />
                            </div>
                          </div>

                          {/* Company Information Module */}
                          <div className="Company_info">
                            {/* Title Module */}
                            <div className="editprofile_title">
                              <h5 className="m-0">Comapny Information</h5>
                            </div>
                            {/* Company Name Module */}
                            <div className="pb-2 inputControlGroup">
                              <label className="inputLabel">Company Name</label>
                              <InputBox
                                className="inputFields"
                                type="text"
                                // onChange={this.handleChange("confirm_password")}
                                name="Company Name"
                              />
                            </div>
                            {/* Commercial Registration Number Module */}
                            <div className="pb-2 inputControlGroup">
                              <label className="inputLabel">
                                Commercial Registration Number
                              </label>
                              <InputBox
                                className="inputFields"
                                type="text"
                                // onChange={this.handleChange("confirm_password")}
                                name="Commercial Registration Number"
                              />
                            </div>
                          </div>

                          {/* Contact Information Module */}
                          <div className="Company_info">
                            {/* Title Module */}
                            <div className="editprofile_title">
                              <h5 className="m-0">Contact Information</h5>
                            </div>
                            {/* Office Number Module */}
                            <div className="pb-2 inputControlGroup">
                              <label className="inputLabel">
                                Office Number
                              </label>
                              <IntlTelInput
                                preferredCountries={["ae"]}
                                css={["intl-tel-input", "form-control"]}
                                utilsScript={"libphonenumber.js"}
                                //   onSelectFlag={handleflag}
                                //   onPhoneNumberChange={handlephone(
                                //     "mobile",
                                //     "countryCode"
                                //   )}
                                formatOnInit={false}
                                separateDialCode
                                maxLength="10"
                                fieldId={"regPhoneInput"}
                              />
                            </div>
                            {/* Company Website URL Module */}
                            <div className="pb-2 inputControlGroup">
                              <label className="inputLabel">
                                Company Website URL
                              </label>
                              <InputBox
                                className="inputFields"
                                type="text"
                                // onChange={this.handleChange("confirm_password")}
                                name="Company Website URL"
                              />
                            </div>
                            {/* Head Office Number Module */}
                            <div className="pb-2 inputControlGroup">
                              <label className="inputLabel">
                                Head Office Number
                              </label>
                              <IntlTelInput
                                preferredCountries={["ae"]}
                                css={["intl-tel-input", "form-control"]}
                                utilsScript={"libphonenumber.js"}
                                //   onSelectFlag={handleflag}
                                //   onPhoneNumberChange={handlephone(
                                //     "mobile",
                                //     "countryCode"
                                //   )}
                                formatOnInit={false}
                                separateDialCode
                                maxLength="10"
                                fieldId={"regPhoneInput"}
                              />
                            </div>
                            {/* HeadQuater Module */}
                            <div className="inputControlGroup">
                              <label className="inputLabel">
                                Head Quater Address
                              </label>
                              <InputBox
                                className="inputFields"
                                type="text"
                                // onChange={this.handleChange("confirm_password")}
                                name="HeadQuater Address"
                              />
                            </div>
                          </div>

                          {/* Country of operation Module */}
                          <div className="Country_info">
                            {/* Title Module */}
                            <div className="editprofile_title">
                              <h5 className="m-0">Country of Operation</h5>
                            </div>
                            {/* Select Country Module */}
                            <div className="pb-3 inputControlGroup">
                              <label
                                for="Country"
                                className="inputLabel d-block"
                              >
                                Select Country
                              </label>
                              <select
                                id="Country"
                                className="inputFields"
                                // onChange={this.onCountryChange}
                              >
                                <option value="India">India</option>
                                <option value="Malaysia">Malaysia</option>
                              </select>
                            </div>
                            {/* Chips Module for City */}
                            <Paper className={classes.root}>
                              {this.state.chipData.map(data => {
                                let icon = null;

                                if (data.label === "React") {
                                  icon = <TagFacesIcon />;
                                }

                                return (
                                  <Chip
                                    key={data.key}
                                    icon={icon}
                                    label={data.label}
                                    onDelete={this.handleDelete(data)}
                                    className={classes.chip}
                                  />
                                );
                              })}
                            </Paper>
                          </div>

                          {/* File Module */}
                          <div className="file_logo">
                            {/* Title Module */}
                            <div className="editprofile_title">
                              <h5 className="m-0">Files</h5>
                            </div>
                            {/* Upload Logo Module */}
                            <div className="col-12">
                              <div className="row DistributorFile">
                                <div className="p-0 col-4 text-left">
                                  <span className="m-0">Uplaod Logo File</span>
                                  <label for="cmpLogo">
                                    <div
                                      className="File_upload"
                                      id="logoImgHolder"
                                    >
                                      <input
                                        id="cmpLogo"
                                        type="file"
                                        style={{ display: "none" }}
                                        // onChange={this.handleLogoUpload}
                                      />
                                      {/* {this.state.isLogoValid ? (
                                        ""
                                      ) : (
                                        <a className="uploadLink">Upload</a>
                                      )} */}
                                    </div>
                                  </label>
                                </div>
                                <div className="p-0 col-4 text-left">
                                  <span className="m-0">Upload CR File</span>
                                  <label for="cmpRegImage">
                                    <div
                                      className="File_upload"
                                      id="docImgHolder"
                                    >
                                      <input
                                        id="cmpRegImage"
                                        type="file"
                                        style={{ display: "none" }}
                                        // onChange={this.handleRegDocUpload}
                                      />
                                      {/* {this.state.isDocValid ? (
                                        ""
                                      ) : (
                                        <a className="uploadLink">Upload</a>
                                      )} */}
                                    </div>
                                  </label>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Button Module */}
                          <div className="py-4 px-0 col-12">
                            <div className="row">
                              {/* Save Button Module */}
                              <div className="col-6 text-center">
                                <button className="save_adsress">Save</button>
                              </div>
                              {/* Close Button Module */}
                              <div className="col-6 text-center">
                                <button
                                  className="discard_address"
                                  onClick={this.props.onClose}
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                ""
              )}

              <style jsx>{`
                .editprofile_drawer {
                  width: 490px;
                  height: 100vh;
                }

                .profile_topheader {
                  position: sticky;
                  top: 0;
                  background: #fff;
                  z-index: 9999;
                  border-bottom: 1px solid #d5d5d5;
                }

                .inputControlGroup {
                  display: block;
                  width: 100%;
                  margin: 2px 0px;
                }

                .editprofile_form :global(.inputLabel) {
                  font-size: 14px;
                  color: #a1a1a1;
                  // font-weight: 500;
                }

                .editprofile_form :global(.edit_icon) {
                  position: absolute;
                  right: 25px;
                  bottom: 20px;
                  font-size: 16px;
                  color: #878787;
                  cursor: pointer;
                }

                .editprofile_form :global(.inputFields) {
                  width: 100%;
                  border-radius: 4px;
                  border: 2px solid ${GREY_VARIANT_4};
                  padding: 5px 3px;
                  font-size: 14px;
                }

                .editprofile_form :global(.inputFields:focus) {
                  outline: none;
                }

                .editprofile_form :global(.intl-tel-input) {
                  width: 100%;
                }

                .editprofile_form :global(.intl-tel-input input) {
                  padding-top: 4px;
                  padding-bottom: 4px;
                  border-radius: 1px;
                  border-radius: 4px;
                  border: 2px solid ${GREY_VARIANT_4};
                  width: 100%;
                }

                .editprofile_form :global(.editprofile_title h5) {
                  font-size: 17px;
                  padding: 25px 0;
                  // font-weight: 500;
                }

                .save_adsress {
                  background: ${THEME_COLOR};
                  color: #fff;
                  border: none;
                  width: 100%;
                  height: 38px;
                  font-size: 16px;
                }

                .discard_address {
                  background: #fff;
                  color: ${THEME_COLOR};
                  border: 1px solid ${THEME_COLOR};
                  width: 100%;
                  height: 38px;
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

const mapStateToProps = state => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale
  };
};

export default connect(mapStateToProps)(withStyles(styles)(EditProfile));
