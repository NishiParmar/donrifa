// Main react Components
import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";

// Services Components
import { getCookie, setCookie } from "../../lib/session";
import {
  Light_Gray1,
  Dark_Gray,
  Purple_Theme,
  THEME_COLOR,
} from "../../lib/config";
import { getService } from "../../services/servicecity";

// Imported Components
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";
import { connect } from "react-redux";

class SwiggyCities extends React.Component {
  state = { cities: [] };

  // scroll to Bottom
  handleScroll = () => {
    window.scrollTo({
      top: 2000,
      behavior: "smooth",
    });
  };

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

  //   location selection
  setLocation = (cord) => {
    let params = {
      lat: cord.coordinates.latitude,
      long: cord.coordinates.longitude,
    };

    getService(params)
      .then((response) => {
        setCookie("lat", cord.coordinates.latitude);
        setCookie("long", cord.coordinates.longitude);
        setCookie("ucity", cord.cityName);
        Router.push(
          `/service/${cord.cityName}?lat=${cord.coordinates.latitude}&long=${cord.coordinates.longitude}`
        );
      })
      .catch((err) => {
        this.throwError(err.response);
      });
  };

  render() {
    const { cities } = this.props;

    return (
      <>
        <div className="position-relative">
          <ul className="nav commUL" id="bannerUL">
            {/* City listing module */}
            {cities &&
              cities.map((city, index) => {
                return (
                  index < 14 && (
                    <a onClick={() => this.setLocation(city)}>
                      <span
                        className={`cityNameClass ${
                          index % 2 == 0 ? "" : "evenName"
                        }`}
                      >
                        {city.cityName}
                      </span>
                    </a>
                  )
                );
              })}
            <a onClick={this.handleScroll}>
              <span className={`more`}> &amp; more</span>
            </a>
          </ul>
        </div>

        <style jsx>
          {`
            .cityNameClass {
              // font-weight: 500;
              font-size: 14px;
              margin-right: 8px;
              color: ${Dark_Gray};
              line-height: 1.7;
            }
            .evenName {
              color: ${Light_Gray1};
            }
            #bannerUL a:hover {
              cursor: pointer;
            }
            .more {
              cursor: pointer;
              font-size: larger;
              color: ${THEME_COLOR};
              //font-weight: 600;
            }
          `}
        </style>
      </>
    );
  }
}

export default connect() (SwiggyCities);
