import React from "react";
import _JSXStyle from "styled-jsx/style";
import {
  PlaceholderIMG,
  orderDrawerMessage,
  orderDrawerCall,
} from "../../../lib/config";

class CallStore extends React.Component {
  state = {
    from: "details",
  };

  onError = (e) => {
    e.target.src = PlaceholderIMG;
  };

  getDriverorStoreStatus = () => {
    let { currentOrderStatus } = this.props;
    if (
      currentOrderStatus.status.status == 5 &&
      currentOrderStatus.orderType == 2 &&
      currentOrderStatus.driverDetails &&
      currentOrderStatus.driverDetails.driverId == ""
    ) {
      // Searching for driver
      return 1;
    } else if (
      currentOrderStatus.status.status >= 5 &&
      currentOrderStatus.orderType == 2 &&
      currentOrderStatus.driverDetails &&
      currentOrderStatus.driverDetails.driverId != ""
    ) {
      // Driver found
      return 2;
    } else if (currentOrderStatus.orderType == 2) {
      // store found
      return 2;
    }
    //   else if (currentOrderStatus.orderType==2) {
    //     // store found
    //     return 3
    // }
  };

  getImgSrc = () => {
    let { currentOrderStatus } = this.props;
    const statusReturn = this.getDriverorStoreStatus();
    switch (statusReturn) {
      case 1:
        return PlaceholderIMG;
      case 2:
        return currentOrderStatus.driverDetails.profilePic || PlaceholderIMG;
      case 3:
        return PlaceholderIMG;
    }
  };

  renderTextBasedonStatus = () => {
    let { currentOrderStatus } = this.props;
    const statusReturn = this.getDriverorStoreStatus();
    switch (statusReturn) {
      case 1:
        return (
          <p
            style={{ fontSize: "16px", marginTop: "15px", marginBottom: "0px" }}
          >
            Patner will be assigned soon
          </p>
        );
      case 2:
        const driverName =
          currentOrderStatus.driverDetails.firstName +
          " " +
          currentOrderStatus.driverDetails.lastName;
        return (
          <p
            style={{ fontSize: "16px", marginTop: "5px", marginBottom: "0px" }}
          >
            {" "}
            {`${driverName}`}{" "}
          </p>
        );
      case 3:
        return PlaceholderIMG;
    }
  };

  render() {
    let { currentOrderStatus } = this.props;

    return (
      <>
        <section>
          <div className="w-100">
            <div className="user-profile d-flex w-100">
              <div
                className="profile-img"
                style={{ width: "15%", margin: "5px", textAlign: "center" }}
              >
                <img
                  src={this.getImgSrc()}
                  alt={
                    currentOrderStatus &&
                    currentOrderStatus.driverDetails &&
                    currentOrderStatus.driverDetails.firstName
                  }
                  onError={this.onError}
                  height={45}
                  width={45}
                  className="rounded-circle"
                />
              </div>
              <div style={{ width: "60%" }}>
                <div style={{ fontWeight: 700 }}>
                  {this.renderTextBasedonStatus()}
                  {this.getDriverorStoreStatus() == 2
                    ? " is your deliver patner"
                    : ""}
                </div>
              </div>
              {this.getDriverorStoreStatus() !== 1 &&
              currentOrderStatus.driverDetails &&
              currentOrderStatus.driverDetails.driverId != "" ? (
                <div
                  className="d-flex justify-content-between align-items-center"
                  style={{ width: "20%" }}
                >
                  <a
                    href={`tel:${
                      currentOrderStatus.driverDetails.countryCode +
                      currentOrderStatus.driverDetails.mobile
                    }`}
                  >
                    <img
                      src={orderDrawerCall}
                      alt="call"
                      height={30}
                      width={30}
                    />
                  </a>

                  <img
                    src={orderDrawerMessage}
                    alt="message"
                    style={{ cursor: "pointer" }}
                    height={30}
                    width={30}
                    onClick={this.props.toggleDriverDrawer}
                  />
                </div>
              ) : (
                ""
              )}
            </div>
          </div>
        </section>
        {/* <style jsx>
          {`

                    `}
        </style> */}
      </>
    );
  }
}

export default CallStore;
