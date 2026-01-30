import React from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import {
  Location_icon,
  Crossmark,
  recentSearches,
  Google_Icon,
  FONT_FAMILY,
} from "../../lib/config";
import { getService } from "../../services/servicecity";
import { setCookie } from "../../lib/session";
import { getCookie } from "../../lib/session";
import LocationSearchInput from "../../containers/location/location-search-box";
import Geocode from "react-geocode";
import CheckoutAddress from "../../containers/checkout/checkout-address";
import { API_KEY } from "../../lib/config";
import {
  getCityFromGoogle,
  getAddressFromGoogle,
} from "../../lib/location/location";
import { getZones } from "../../services/address";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";
import { connect } from "react-redux";

Geocode.setApiKey(`${API_KEY}`);

class LocationDrawer extends React.Component {
  state = {
    address: "",
    status: false,
    city: "",
    country: "",
    recentLocations: [],
    errStatus: false,
  };

  componentDidMount() {
    let recentLocations = getCookie("recentSearches");
    if (recentLocations == undefined || recentLocations == null) {
      this.setState({ recentLocations: [] });
    } else {
      this.setState({ recentLocations: JSON.parse(recentLocations) });
    }
  }

  // Saved Location Module
  handleAddress = (address) => {
    let params;

    this.handleZoneId(address.latitude, address.longitude); // Get Zone id API Call

    if (address.latitude && address.longitude) {
      params = {
        lat: address.latitude,
        long: address.longitude,
      };
    } else {
      params = {
        lat: address.lat,
        long: address.lng,
      };
    }

    getService(params)
      .then((response) => {
        if (address.latitude && address.longitude) {
          setCookie("address", address.addLine1);
          setCookie("lat", address.latitude);
          setCookie("long", address.longitude);
          setCookie("ucity", address.city);
        } else {
          setCookie("address", address.address);
          setCookie("lat", address.lat);
          setCookie("long", address.lng);
          setCookie("ucity", address.city);
        }
        this.props.onClose();
        window.location.reload(false);
      })
      .catch((err) => {
        this.throwError(err.response);
      });
  };

  // Locate Location Module
  handleLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.handleZoneId(
            position.coords.latitude,
            position.coords.longitude
          ); // Get Zone id API Call

          let params = {
            lat: position.coords.latitude,
            long: position.coords.longitude,
          };

          getService(params)
            .then((response) => {
              Geocode.fromLatLng(
                position.coords.latitude,
                position.coords.longitude
              )

                .then((response) => {
                  const presentLocation = getCityFromGoogle(
                    response.results[0].address_components
                  );
                  const address = getAddressFromGoogle(response.results);

                  setCookie("ucity", presentLocation);
                  setCookie("lat", position.coords.latitude);
                  setCookie("long", position.coords.longitude);
                  setCookie("address", address);

                  this.props.onClose();
                  window.location.reload(false);
                })
                .catch((err) => {
                  this.throwError(err.response);
                });
            })
            .catch((err) => {
              this.throwError(err.response);
            });
        },
        (err) => {
          this.setState({ errStatus: true });
        }
      );
    }
  };

  // Searchbar OnChange Module
  updateUserAddress = (data) => {
    this.handleZoneId(data.lat, data.lng); // Get Zone id API Call

    this.setState(
      {
        address: data.address,
      },
      () => {
        let params = {
          lat: data.lat,
          long: data.lng,
        };

        getService(params)
          .then((response) => {
            setCookie("address", data.address);
            setCookie("lat", data.lat);
            setCookie("long", data.lng);
            setCookie("ucity", data.city);

            this.props.onClose();
            window.location.reload(false);
          })
          .catch((err) => {
            this.throwError(err.response);
          });
      }
    );
  };

  // Get Zone id API Call
  handleZoneId = (Lat, Long) => {
    getZones(Lat, Long)
      .then((data) => {
        this.setState(
          {
            ZoneID:
              data && data.data && data.data.data ? data.data.data.zoneId : "",
          },
          () => {
            setCookie("Zoneid", this.state.ZoneID);
          }
        );
      })
      .catch((err) => {
        this.setState(
          {
            ZoneID: "",
          },
          () => {
            setCookie("Zoneid", "5df8b7808798dc4ce17e486f");
          }
        );
      });
  };

  // the screen sent as argument to this function will be rendered, or make it false to render default screen
  updateScreen = (screen) => {
    this.setState({ currentScreen: screen }, () => {
      this.props.handleUserAddress();
    });
  };

  // error to show we are currently not serving to your location
  throwError = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 404:
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: "Sorry! We don't serve at your location currently.",
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        break;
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
      case 500:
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
    }
  };

  // saveAddress = () => {
  //   this.updateScreen(
  //     <CheckoutAddress
  //       onClose={this.props.onClose}
  //       updateUsernewAddress={this.props.updateUsernewAddress}
  //       updateScreen={this.updateScreen}
  //       handleUserAddress={this.props.handleUserAddress}
  //       userAddress={this.props.userAddress}
  //     />
  //   );
  // };

  render() {
    const { userProfileData } = this.props;

    return (
      <>
        <div className="drawer">
          {!this.state.currentScreen ? (
            <div className="row m-0">
              <div className="col-12 px-5 drawerHeader">
                <div className="p-0 col-12 text-right">
                  <img
                    src={Crossmark}
                    alt="close"
                    className="close_icon"
                    onClick={this.props.onClose}
                  />
                </div>
                <div className="position-releative drawerWidth mt-2 crossIcon">
                  <LocationSearchInput
                    status={this.handleStatus}
                    updateLocation={this.updateUserAddress}
                    handleChange={this.updateUserAddress}
                  ></LocationSearchInput>

                  {this.state.errStatus ? (
                    <div className="error_location">
                      <p className="mb-0 px-2">
                        You have blocked DonRifa from tracking your location. To
                        use this, change your location settings in browser.
                      </p>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
              </div>

              {/* Locate Location Module */}
              <div className="col-12 px-5 addressList">
                <div>
                  <div className=" border my-4" onClick={this.handleLocation}>
                    <div className="row m-0  align-items-center ">
                      <div className="col-auto">
                        <img
                          src={Location_icon}
                          alt="location"
                          className="location"
                        />
                      </div>
                      <div className="col">
                        <p className="m-0 font-weight-bold">
                          Get Current Location
                        </p>
                        <p className="m-0 address">Using Gps</p>
                      </div>
                    </div>
                  </div>

                  {/* Saved Old Result Address Module */}
                  {userProfileData ? (
                    <Wrapper>
                      {this.props.userAddress &&
                      this.props.userAddress.length > 0 ? (
                        <div className="col-12 border mt-2">
                          <div className="row m-0 align-items-center">
                            <div className="col-auto"></div>
                            <div className="col">
                              <p className="m-3 recentSearches">
                                Saved Address
                              </p>
                            </div>
                          </div>
                          <div className="cus">
                            {this.props.userAddress &&
                              this.props.userAddress.map((address) => {
                                return (
                                  <div
                                    className="row m-0 align-items-center rowPointer"
                                    key={address._id}
                                    onClick={this.handleAddress.bind(
                                      this,
                                      address
                                    )}
                                  >
                                    <div className="col-auto">
                                      <i className="fas fa-home"></i>
                                    </div>
                                    <div className=" col my-2">
                                      <p className="m-0 loc_card_MainText">
                                        {address.taggedAs}
                                      </p>
                                      <p className="m-0 loc_card_SubText pt-1">
                                        {address.addLine1}
                                      </p>
                                    </div>
                                  </div>
                                );
                              })}
                          </div>
                        </div>
                      ) : (
                        ""
                      )}
                    </Wrapper>
                  ) : (
                    ""
                  )}

                  {/* Recent Search Address */}
                  {this.state.recentLocations &&
                  this.state.recentLocations.length > 0 ? (
                    <div
                      className="col-12 border mt-5"
                      style={{ paddingTop: "0" }}
                    >
                      <div className="row m-0 align-items-center">
                        <div className="col-2"></div>
                        <div>
                          {/* <p className="m-3">Saved Address</p> */}
                          <p className="mt-3 mb-2 recentSearches">
                            Recent Searches
                          </p>
                        </div>
                      </div>

                      <div className="cus">
                        {this.state.recentLocations &&
                          this.state.recentLocations
                            .map((address) => {
                              return (
                                <div
                                  className="row m-0 align-items-center rowPointer"
                                  key={address._id}
                                  onClick={this.handleAddress.bind(
                                    this,
                                    address
                                  )}
                                >
                                  <div className="col-auto">
                                    <img
                                      src={recentSearches}
                                      alt="recentSearches"
                                      height={20}
                                      widht={20}
                                    />
                                  </div>
                                  <div className="col my-2">
                                    <p className="m-0 loc_card_MainText">
                                      {address.address ? address.address : ""}
                                    </p>
                                    <p className="m-0 loc_card_SubText pt-1">
                                      {address.area ? address.area : ""}{" "}
                                      {address.city ? address.city : ""}
                                    </p>
                                  </div>
                                </div>
                              );
                            })
                            .reverse()}
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>
          ) : (
            this.state.currentScreen
          )}
        </div>
        <style jsx>
          {`
            .fa-home {
              font-size: 20px;
            }
            :global(.loc_card_SubText) {
              color: #686b78 !important;
              font-size: 14px;
            }
            :global(.recentSearches) {
              color: #686b78 !important;
              font-size: 13px;
              text-transform: uppercase;
            }
            :global(.loc_card_MainText) {
              color: #282c3f !important;
              font-size: 14px;
              // font-weight: 500;
            }
            .error_location {
              background: rgb(224, 25, 48);
              color: rgb(255, 255, 255);
              font-size: 14px;
              border-radius: 0px 0px 4px 4px;
              padding: 10px 0px;
              display: flex;
              -webkit-box-pack: center;
              justify-content: center;
              -webkit-box-align: center;
              align-items: center;
            }
            .locForm {
              position: relative;
              padding-bottom: 20px;
            }
            .border {
              border: 1px solid black;
              padding: 10px;
            }
            .close_icon {
              padding: 20px 0 20px;
              cursor: pointer;
            }

            :global(.crossIcon > div) {
              right: 0px !important;
            }

            .cross-img {
              position: absolute;
              top: 13px;
              right: 22px;
              height: 10px;
              width: 10px;
              cursor: pointer;
            }
            .textOvr {
              padding-right: 20px;
            }
            .drawerWidth {
              width: 100%;
            }
            .location {
              cursor: pointer;
            }

            .rowPointer {
              cursor: pointer;
            }
            .cus {
              height: 95px;
              overflow-y: scroll;
              min-height: auto;
            }
            .drawerHeader {
              position: sticky;
              background: #fff;
              z-index: 999;
              top: 0;
            }
            .addressList {
              z-index: 9;
            }
            .border:hover {
              cursor: pointer;
              box-shadow: 0 2px 4px 3px #e9e9eb;
            }
            .saveAddress {
              color: #541871;
              font-family: ${FONT_FAMILY};
              text-transform: capitalize;
            }
            .drawer {
              width: 500px;
            }
          `}
        </style>
      </>
    );
  }
}

export default connect() (LocationDrawer);
