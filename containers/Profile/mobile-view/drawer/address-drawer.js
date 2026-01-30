import React from "react";
import _JSXStyle from "styled-jsx/style";

// Scss
// import "../../../../public/scss/common.scss";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";

// Imported Components
import MobileHeader from "../../../../components/mobile-header/header";
import CircularProgressButton from "../../../../components/loader/progress-loader";

// Google Map Components
// import GoogleMapReact from "google-map-react";

// Redux Components
import { connect } from "react-redux";

const OTHER_LABEL = "Other";
const HOME_LABEL = "Home";
const WORK_LABEL = "Office";

const AnyReactComponent = ({ text }) => <div>{text}</div>;

const styles = theme => ({
  container: {
    display: "flex",
    flexWrap: "wrap"
  },
  textField: {
    width: "100%",
    margin: 0
  },
  dense: {
    marginTop: 19
  },
  menu: {
    width: 200
  }
});

class UserAddress extends React.Component {
  render() {
    const { classes } = this.props;

    return (
      <Context.Consumer>
        {context => {
          return (
            <Wrapper>
              <div className="password_container">
                {/* Header Module */}
                <MobileHeader
                  Headername="Edit Address"
                  icon="fas fa-times"
                  onClose={this.props.onClose}
                />

                {/* Google Map Location Module */}
                <div style={{ height: "30vh", width: "100%" }}>
                  <GoogleMapReact
                    //   bootstrapURLKeys={{ key: /* YOUR KEY HERE */ }}
                    defaultCenter={this.props.center}
                    defaultZoom={this.props.zoom}
                  >
                    <AnyReactComponent
                      lat={59.955413}
                      lng={30.337844}
                      text="My Marker"
                    />
                  </GoogleMapReact>
                </div>

                {/* AddressLine-1 Profile Module */}
                <div className="py-4 col-12">
                  <from>
                    {/*  Address Line 1 Module */}
                    <div className="pb-4">
                      <TextField
                        id="standard-name"
                        label="Address Line 1*"
                        className={classes.textField}
                        // value={this.state.password}
                        // onChange={this.handleChange("name")}
                        margin="normal"
                      />
                    </div>

                    {/* Address Line 2 Module */}
                    <div className="pb-4">
                      <TextField
                        id="standard-name"
                        label="Address Line 2"
                        className={classes.textField}
                        // value={this.state.password}
                        // onChange={this.handleChange("name")}
                        margin="normal"
                      />
                    </div>

                    {/* Area Module */}
                    <div className="pb-4">
                      <TextField
                        id="standard-name"
                        label="Area *"
                        className={classes.textField}
                        // value={this.state.password}
                        // onChange={this.handleChange("name")}
                        margin="normal"
                      />
                    </div>

                    {/* City Module */}
                    <div className="pb-4">
                      <TextField
                        id="standard-name"
                        label="City *"
                        className={classes.textField}
                        // value={this.state.password}
                        // onChange={this.handleChange("name")}
                        margin="normal"
                      />
                    </div>

                    {/* Country Module */}
                    <div className="pb-4">
                      <TextField
                        id="standard-name"
                        label="Country *"
                        className={classes.textField}
                        // value={this.state.password}
                        // onChange={this.handleChange("name")}
                        margin="normal"
                      />
                    </div>

                    {/* Post Code Module */}
                    <div className="pb-4">
                      <TextField
                        id="standard-name"
                        label="Post Code *"
                        className={classes.textField}
                        // value={this.state.password}
                        // onChange={this.handleChange("name")}
                        margin="normal"
                      />
                    </div>

                    {/* Address Type Module */}
                    <div className="p-0 col-12">
                      <p className="m-0 address_type">Address Type</p>
                      <form id="address-type-section-form">
                        <div className="pt-2 pb-3 col-12 row">
                          <div className="col-auto Address_btn">
                            <input
                              type="radio"
                              id="Home"
                              value={HOME_LABEL}
                              name="radio-group"
                              //   onChange={this.radioChange}
                              style={{ visibility: "hidden" }}
                            />
                            <label htmlFor="Home">Home</label>
                          </div>
                          <div className="col-auto Address_btn">
                            <input
                              type="radio"
                              id="Work"
                              value={WORK_LABEL}
                              name="radio-group"
                              //   onChange={this.radioChange}
                              style={{ visibility: "hidden" }}
                            />
                            <label htmlFor="Work">Work</label>
                          </div>
                          <div className="col-auto Address_btn">
                            <input
                              type="radio"
                              id="Other"
                              value={OTHER_LABEL}
                              name="radio-group"
                              //   onChange={this.radioChange}
                              style={{ visibility: "hidden" }}
                            />
                            <label htmlFor="Other">Other</label>
                          </div>
                        </div>
                      </form>
                    </div>

                    <div className="change_btn">
                      <CircularProgressButton buttonText={"Save"} />
                    </div>
                  </from>
                </div>
              </div>

              <style jsx>{`
                .password_container {
                  width: 100vw;
                  height: 100vh;
                }

                :global(.change_btn > div > div > button) {
                  background: #393d7f;
                  color: #2F2F2F;
                  width: 100%;
                  text-transform: none;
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

export default connect(mapStateToProps)(withStyles(styles)(UserAddress));
