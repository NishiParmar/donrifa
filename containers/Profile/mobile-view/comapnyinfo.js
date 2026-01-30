import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";

// Assets && Color
import { PROFILE_IMG, AF_Profile } from "../../../lib/config";
import UserProfile from "./drawer/userprofile-drawer";

// Imported Components
import { FILE_UPLOAD_SIZE } from "../../../lib/config";
import fileUploader from "../../../lib/file-manager/file-manager";

// Redux Components
import { connect } from "react-redux";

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

let companypayload = " ";
let UserCountryList = "";

class ComapnyInfo extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      comapny: "Appscrip",
      regnumber: "3432423",
      Date: "25/12/2015",
      tax: "BV579P395",
      inputpayload: {},
      imageFileData: {},
    };
  }

  componentDidMount() {
    this.props.onRef ? this.props.onRef(this) : "";
  }

  getPayload = () => this.state.imageFileData || {};

  // Function for Comapny Name Input for Module
  handleOnchangeCompanyName = (name) => (e) => {
    this.setState(
      {
        newcompany: e.target.value && e.target.value.length > 0 ? e.target.value : " ",
      },
      () => {
        companypayload = {
          storeName: {
            en: this.state.newcompany,
          },
        };
        let temppayload = this.state.inputpayload;
        let finalpayload = { ...temppayload, ...companypayload };
        this.setState(
          {
            inputpayload: finalpayload,
          },
          () => {
            this.props.handlestorename(this.state.inputpayload);
          }
        );
      }
    );
  };

  // Function for all Input Module
  handleOnchangeInput = (name) => (e) => {
    let temppayload = this.state.inputpayload;
    temppayload[[name]] = e.target.value && e.target.value.length > 0 ? e.target.value : " ";
    this.setState({ inputpayload: temppayload });
  };

  // Checking File Upload Validation
  isFileSizeValid = (size) => {
    return size <= FILE_UPLOAD_SIZE;
  };

  // File Upload Module
  handleLogoUpload = (key, file) => {
    let fileData = event.target.files && event.target.files;

    if (
      fileData &&
      fileData[0] &&
      (fileData[0].type == "image/jpeg" || fileData[0].type == "image/png" || fileData[0].type == "image/jpg")
    ) {
      let reader = new FileReader();
      reader.onload = function (e) {
        var output = document.getElementById(key);
        output.style.backgroundImage = `url(${e.target.result})`;
      };
      reader.readAsDataURL(event.target.files[0]);

      if (this.isFileSizeValid(fileData[0].size)) {
        let imageFileData = {
          ...this.state.imageFileData,
          [file]: event.target.files,
        };
        // this.props.handleImageData(event.target.files);

        this.setState(
          {
            [file]: event.target.files,
            fileErr: null,
            isDocValid: true,
            imageFileData: imageFileData,
          },
          () => {}
        );
      } else {
        this.setState({
          fileErr: "File size should be less than 1MB!",
          isDocValid: false,
        });
      }
    } else {
      this.setState({
        fileErr: "File format is invalid! Company document should be either image or pdf",
        isDocValid: false,
      });
    }
  };

  // Function for the API Call for Logo Pic Module to AWS
  uploadFilesLogoFile = (file) => {
    return new Promise((resolve, reject) => {
      fileUploader(file)
        .then((data) => {
          return resolve(data);
        })
        .catch((err) => {
          return reject(err);
        });
    });
  };

  render() {
    const { handleOnchangeCompanyName, handleOnchangeInput } = this;
    const { classes, UserProfiledata } = this.props;
    const { firstName, c_register_date, register_num, websiteUrl, c_address } = this.state.inputpayload;

    let newcompany = this.state.newcompany || "";

    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <div className="p-0 col-12">
                <h5 className="pt-4 pb-3 m-0 profile_info">Company Information</h5>

                <from>
                  {/* Company Name Module */}
                  <div className="pb-4">
                    <TextField
                      id="standard-name"
                      label={
                        <Wrapper>
                          Comapny Name <span className="redcir">*</span>
                        </Wrapper>
                      }
                      className={"c_textField"}
                      value={
                        newcompany ||
                        (UserProfiledata && UserProfiledata.storeName ? UserProfiledata.storeName.en : " ")
                      }
                      onChange={handleOnchangeCompanyName("storeName")}
                      margin="normal"
                    />
                  </div>

                  {/* Registration Number Module */}
                  <div className="pb-4">
                    <TextField
                      id="standard-name"
                      label={<Wrapper>Commercial registration number </Wrapper>}
                      className={"c_textField"}
                      value={
                        (register_num && register_num) ||
                        (UserProfiledata && UserProfiledata.documents
                          ? UserProfiledata.documents[0].commercialRegistrationNumber
                          : " ")
                      }
                      margin="normal"
                      disabled
                    />
                  </div>

                  {/* Registration Date Module */}
                  <div className="pb-4">
                    <TextField
                      id="standard-name"
                      label={<Wrapper>Commercial Registration Expiry Date </Wrapper>}
                      className={"c_textField"}
                      name="c_register_date"
                      value={
                        (c_register_date && c_register_date) ||
                        (UserProfiledata && UserProfiledata.documents
                          ? UserProfiledata.documents[0].commercialRegistrationExpiry
                          : " ")
                      }
                      margin="normal"
                      disabled
                    />
                  </div>

                  {/* tax Module */}
                  {/* <div className="pb-4">
                    <TextField
                      id="standard-name"
                      label="Tax Number *"
                      className={classes.textField}
                      value={this.state.tax}
                      onChange={this.handleChange("name")}
                      margin="normal"
                    />
                  </div> */}

                  {/* Image's Module */}
                  <div className="pb-4">
                    <div className="row">
                      <div className="col-auto">
                        <label className="upload_file">
                          Upload Logo File <span className="redcir">*</span>
                          <div id="logopic">
                            {this.state.logofile ? (
                              ""
                            ) : (
                              <img
                                src={
                                  UserProfiledata && UserProfiledata.logoImages
                                    ? UserProfiledata.logoImages.logoImageweb
                                    : ""
                                }
                                height="75px"
                                width="75px"
                                style={{ borderRadius: "5px" }}
                                alt=""
                              ></img>
                            )}

                            <input
                              id="logofiles"
                              type="file"
                              style={{ display: "none" }}
                              onChange={() => this.handleLogoUpload("logopic", "logofile")}
                              accept="image/*,application/pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                            />
                          </div>
                          <p className="change_logo" onChange={() => this.handleLogoUpload("logopic", "logofile")}>
                            Change
                          </p>
                        </label>
                      </div>
                      <div className="col-auto">
                        <label className="upload_file">
                          Upload CR File
                          <div id="crpic">
                            {this.state.crfile ? (
                              ""
                            ) : (
                              <img
                                src={
                                  UserProfiledata && UserProfiledata.documents
                                    ? UserProfiledata.documents[0].companyRegistrationDocument
                                    : " "
                                }
                                height="75px"
                                width="75px"
                                style={{ borderRadius: "5px" }}
                                alt=""
                              ></img>
                            )}

                            {/* <input
                              id="logofiles"
                              type="file"
                              style={{ display: "none" }}
                              onChange={() =>
                                this.handleLogoUpload("crpic", "crfile")
                              }
                              accept="image/*,application/pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                            /> */}
                          </div>
                        </label>
                        {/* <p
                          className="change_logo"
                          onChange={() =>
                            this.handleLogoUpload("crpic", "crfile")
                          }
                        >
                          Change
                        </p> */}
                      </div>
                    </div>
                  </div>
                </from>
              </div>

              <style jsx>{`
                .profile_info {
                  //font-weight: 600;
                }

                #logopic,
                #crpic {
                  background-size: cover;
                  width: 80px;
                  height: 80px;
                  margin: 0;
                  margin-top: 15px;
                }

                .inputLabel,
                .upload_file {
                  text-transform: none;
                  color: rgba(0, 0, 0, 0.54);
                  padding: 0;
                  font-size: 13px;
                  font-family: "Roboto", "Helvetica", "Arial", sans-serif;
                  font-weight: normal;
                  line-height: 1;
                  letter-spacing: 0.00938em;
                }

                .change_logo {
                  margin: 0;
                  color: #393d7f;
                  font-weight: normal;
                  font-size: 13px;
                  padding-top: 5px;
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

export default connect(mapStateToProps)(withStyles(styles)(ComapnyInfo));
