// Main react Components
import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";

// Services Components
import { getCookie, setCookie } from "../../lib/session";
import { FONT_FAMILY, newBannerLocationIcon, Purple_Theme } from "../../lib/config";
import { getService } from "../../services/servicecity";

// Imported Components
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";

class Cities extends React.Component {
  state = { cities: [] };

  handleScroll = () => {
    window.scrollTo({
      top: 1500,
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
            {cities &&
              cities.map((city, index) => {
                return (
                  index < 35 && (
                    <li
                      className={`nav-item  ${
                        this.props.alignment
                          ? ""
                          : "d-flex justify-content-center"
                      }`}
                    >
                      <a
                        className="nav-link"
                        onClick={() => this.setLocation(city)}
                      >
                        {this.props.nav && (
                          <img
                            src={newBannerLocationIcon}
                            className="mr-1"
                            width="14"
                            height="15"
                            alt=""
                          />
                        )}
                        {city.cityName}
                      </a>
                    </li>
                  )
                );
              })}
            <li className="nav-item pl-3">
              <p
                className="mb-2 font-weight-bold"
                style={{
                  color: `${Purple_Theme}`,
                  cursor: "pointer",
                  fontSize: "larger",
                }}
                onClick={this.handleScroll}
              >
                View More
              </p>
            </li>
          </ul>
        </div>

        <style jsx>
          {`
            #bannerUL li {
              flex-basis: 25%;
            }
            .commUL li a {
              padding: 0;
              color: #000000;
              margin-bottom: 10px;
              text-transform: capitalize;
              opacity: 0.8;
            }

            #bannerUL li a {
              opacity: 0.8;
              //font-weight: 600;
            }
            .nav a {
              font-size: 13px;
            }
            .nav a:hover {
              font-family: ${FONT_FAMILY};
            }
            #bannerUL li a:hover {
              color: #ffcd00 !important;
              cursor: pointer;
            }

            .noData {
              top: -56px;
              width: 100%;
              background: #fa4a5b;
              border-top-width: 0;
              box-shadow: 0 1px 7px 0 #d4d5d9;
              padding: 10px;
              color: #fff;
              // font-weight: 500;
              position: absolute;
            }
            .cross-icon {
              position: absolute;
              right: 14px;
              top: 15px;
              cursor: pointer;
            }
            .nav-link {
              color: black;
            }
          `}
        </style>
      </>
    );
  }
}

export default Cities;
