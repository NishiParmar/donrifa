import React from "react";
import _JSXStyle from "styled-jsx/style";
import Accordion from "@material-ui/core/Accordion";
import AccordionDetails from "@material-ui/core/AccordionDetails";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import MainModel from "../model/model";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import {
  orderSummary_step1_green,
  orderSummary_step1_gray,
  FILE_UPLOAD_SIZE,
  orderSummary_cancelOrder,
  THEME_COLOR,
  PhoneCall,
} from "../../lib/config";
import uploadPresciptionAWS from "../../lib/file-manager/single-file-image-prescription";
import {
  cancelOrder,
  uploadPrescriptionToExistingOrder,
} from "../../services/order";
import CommonInfoHeader from "../../containers/get-order-mobile/info-header/common-info-header";
import moment from "moment";
// import { getCookie } from "../../lib/session";

class OrderRecieved extends React.Component {
  state = {
    Model: false,
    from: "",
    uploadPrescription: "",
    imageToRender: "",
  };

  handleCancelOrder = (data) => {
    let obj = {
      type: "productOrder",
      orderId: data.productOrderId,
      reason: data.reason,
      comment: data.comment,
      prescriptionRequired: data.prescriptionRequired,
    };
    cancelOrder(obj)
      .then((res) => {
        this.props.onClose(); // close drawer if response is 200
      })
      .catch((err) => {});
  };

  // function to upload files to aws
  handleUploadPrescription = (event) => {
    let fileData = event.target.files;

    if (
      fileData &&
      fileData[0] &&
      (fileData[0].type == "image/jpeg" ||
        fileData[0].type == "image/png" ||
        fileData[0].type == "image/jpg")
    ) {
      let reader = new FileReader();
      // reader.onload = function (e) {
      //   var output = document.getElementById("prescriptonUploadPic");
      //   output.style.backgroundImage = `url(${e.target.result})`;
      // };
      reader.readAsDataURL(event.target.files[0]);
      if (this.isFileSizeValid(fileData[0].size)) {
        this.setState({
          uploadPrescription: event.target.files,
          imageToRender: URL.createObjectURL(event.target.files[0]),
          fileErr: null,
          isDocValid: true,
        });
      } else {
        this.setState({
          fileErr: "File size should be less than 1MB!",
          isDocValid: false,
        });
      }
    } else {
      this.setState({
        fileErr:
          "File format is invalid! Company document should be either image or pdf",
        isDocValid: false,
      });
    }
  };

  // Checking File Upload Validation
  isFileSizeValid = (size) => {
    return size <= FILE_UPLOAD_SIZE;
  };

  // Function for the API Call for Profile Pic Module to AWS
  uploadFilesProfile = (file) => {
    return new Promise((resolve, reject) => {
      uploadPresciptionAWS(file)
        .then((data) => {
          this.uploadPrescriptionToExistingOrderFunc(data);
          return resolve(data);
        })
        .catch((err) => {
          return reject(err);
        });
    });
  };

  //function to open a modal
  handleModel = (Model, from = "") => {
    this.setState({
      Model,
      from,
    });
  };

  // function to add url from aws to the existing order /POST request
  uploadPrescriptionToExistingOrderFunc = (image) => {
    let { currentOrderStatus } = this.props;
    let obj = {
      type: "storeOrder",
      extraNote: currentOrderStatus.extraNote,
      orderImages: [image],
      orderId: currentOrderStatus.storeOrderId,
    };
    uploadPrescriptionToExistingOrder(obj)
      .then((res) => {
        this.props.onClose();
      })
      .catch((err) =>
       {}
      );
  };

  removePrescription = (e) => {
    this.setState({ imageToRender: "", uploadPrescription: "" });
  };

  renderStatusBasedOnOrder = () => {
    let { currentOrderStatus } = this.props;
    let curStatus =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;

    if (
      currentOrderStatus.storeCategory == "Supermarket" &&
      currentOrderStatus &&
      currentOrderStatus.shopPickerAndPackerBy == 2
    ) {
      if (curStatus == 2) {
        return "Order Received";
      } else {
        return "Order Accepted";
      }
    } else {
      if (curStatus === 1) {
        return "Order Received";
      } else if (curStatus !== 3) {
        return "Order Accepted";
      } else if (curStatus === 3) {
        if (
          currentOrderStatus &&
          currentOrderStatus.storeCategory === "Restaurants"
        ) {
          return "Order Denied";
        } else {
          return "Order Cancelled";
        }
      }
    }
  };

  renderPharmacyStoreStep1Context = () => {
    let { currentOrderStatus } = this.props;
    let curStatus =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;
    if (curStatus === 1) {
      return `We are waiting for ${currentOrderStatus.storeName} to confirm your order`;
    } else if (curStatus === 3) {
      return `${currentOrderStatus.storeName} has cancelled your order`;
    } else if (
      curStatus == 2 &&
      currentOrderStatus.storeCategory == "Supermarket" &&
      currentOrderStatus &&
      currentOrderStatus.shopPickerAndPackerBy == 2
    ) {
      return `We are waiting for a driver to accept your order`;
    }
  };

  renderTextBoxBasedOnStatus = () => {
    let { currentOrderStatus } = this.props;
    let curStatus =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;
    if (curStatus === 1) {
      return (
        <div className="completed_Step d-flex align-items-center justify-content-center">
          NOW
        </div>
      );
    } else {
      return (
        <div className="inComplete_Step-2 d-flex align-items-center justify-content-center">
          DONE
        </div>
      );
    }
  };

  renderPrescriptionLabel = () => {
    let { currentOrderStatus } = this.props;
    let curStatus =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;
    if (currentOrderStatus.storeCategory === "Pharmacy") {
      return "Upload Prescription";
    } else if (
      (currentOrderStatus.storeCategory === "Cannabis" && curStatus === 3) ||
      (currentOrderStatus.storeCategory === "Liquor" && curStatus === 3)
    ) {
      return "Upload ID Proof";
    }
  };

  renderTime = () => {
    let { currentOrderStatus } = this.props;
    let status =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;
    if (currentOrderStatus && currentOrderStatus.shopPickerAndPackerBy == 2) {
      if (status > 2) {
        let t =
          currentOrderStatus &&
          currentOrderStatus.orderStatus &&
          currentOrderStatus.orderStatus[0] &&
          currentOrderStatus.orderStatus[0].time;
        let calcTime = t * 1000;
        return `${moment(calcTime).format("dddd")}, ${moment(calcTime).format(
          "hh"
        )}: ${moment(calcTime).format("mm")} ${moment(calcTime).format("a")}`;
      }
    } else if (
      currentOrderStatus &&
      currentOrderStatus.shopPickerAndPackerBy == 1
    ) {
      if (status !== 1) {
        let t =
          currentOrderStatus &&
          currentOrderStatus.orderStatus &&
          currentOrderStatus.orderStatus[0] &&
          currentOrderStatus.orderStatus[0].time;
        let calcTime = t * 1000;
        return `${moment(calcTime).format("dddd")}, ${moment(calcTime).format(
          "hh"
        )}: ${moment(calcTime).format("mm")} ${moment(calcTime).format("a")}`;
      } else {
        return "";
      }
    }
  };

  renderActiveStatusBasedOnCategory = (currentOrderStatus, realStatus) => {
    if (
      currentOrderStatus &&
      currentOrderStatus.storeCategory === "Restaurants"
    ) {
      if (realStatus === 1) {
        return true;
      }
    } else {
      if (realStatus === 1 || realStatus === 2 || realStatus === 9) {
        return true;
      }
    }
  };

  // applyLatestStatus is to apply green color -> stating the status of order
  render() {
    let { status, latestUpdatedAccordion, currentOrderStatus } = this.props;
    let realStatus =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;
    return (
      <>
        <Accordion
          expanded={this.props.expanded === "panel1"}
          onChange={this.props.handleChange("panel1")}
          className={
            this.renderActiveStatusBasedOnCategory(
              currentOrderStatus,
              realStatus
            )
              ? "applyLatestStatus"
              : "disabledButVisible"
          }
        >
          <AccordionSummary
            onClick={this.props.handleChange("panel1")}
            expandIcon={
              (realStatus === 10 || realStatus === 3) &&
              currentOrderStatus.storeCategory != "Restaurants" ? (
                <ExpandMoreIcon />
              ) : (
                ""
              )
            }
            aria-controls="panel1bh-content"
            id="panel1bh-header"
            disabled={
              // realStatus === 1 ||
              // realStatus === 2 ||
              realStatus === 11 ||
              realStatus === 8 ||
              realStatus === 6 ||
              realStatus === 14 ||
              realStatus === 7 ||
              realStatus === 4 ||
              realStatus === 5
            }
          >
            <>
              <div className="w-100 pt-2">
                <div className={`d-flex`}>
                  <div className="pt-1" style={{ width: "30px" }}>
                    <div style={{ position: "relative" }}>
                      <img
                        className="state-img"
                        src={
                          latestUpdatedAccordion === status - 1
                            ? orderSummary_step1_gray
                            : orderSummary_step1_green
                        }
                        alt="order_page"
                      />
                      {/* <img className="lines-img" src={order_lines} alt="order_page" /> */}
                    </div>
                    {this.renderTextBoxBasedOnStatus()}
                  </div>
                  <div className="pl-2">
                    <div
                      className={`state-heading`}
                      style={
                        this.props.isExpanded &&
                        this.props.expanded === "panel1"
                          ? {}
                          : {}
                      }
                    >
                      {this.renderStatusBasedOnOrder()}
                    </div>
                    <div style={{ fontWeight: 500, fontSize: "11px" }}>
                      <p className="m-0" style={{ color: "#000" }}>
                        {this.renderPharmacyStoreStep1Context()}
                      </p>
                    </div>
                    <div style={{ fontWeight: 500, fontSize: "11px" }}>
                      {this.renderTime()}
                    </div>
                    {realStatus === 1 ? (
                      <div
                        className="d-flex align-items-center"
                        style={{ zIndex: "9999" }}
                      >
                        <span>
                          <a
                            href={`tel:${
                              this.props &&
                              this.props.currentOrderStatus &&
                              this.props.currentOrderStatus.storePhone
                            }`}
                          >
                            <img
                              src={PhoneCall}
                              alt="call-icon"
                              height={10}
                              width={10}
                            />{" "}
                            <span className="pl-1">
                              Call{" "}
                              {this.props &&
                              this.props.currentOrderStatus &&
                              this.props.currentOrderStatus.storeCategory ===
                                "Restaurants"
                                ? "Restaurant"
                                : "Store"}{" "}
                            </span>
                          </a>
                        </span>
                      </div>
                    ) : (
                      ""
                    )}
                  </div>
                </div>
              </div>
            </>
          </AccordionSummary>
          <AccordionDetails>
            {(this.props &&
              this.props.currentOrderStatus &&
              this.props.currentOrderStatus.storeCategory === "Cannabis") ||
            (this.props &&
              this.props.currentOrderStatus &&
              this.props.currentOrderStatus.storeCategory === "Liquor") ||
            (this.props &&
              this.props.currentOrderStatus &&
              this.props.currentOrderStatus.storeCategory === "Pharmacy") ? (
              <label className="profilePictureLabel mb-0">
                <div className="position-relative" id="prescriptonUploadPic">
                  {this.state.imageToRender === "" ? (
                    <div
                      style={{ marginLeft: "15px" }}
                      className={`d-flex my-2 align-items-center justify-content-center upload-button`}
                    >
                      {this.renderPrescriptionLabel()}
                    </div>
                  ) : (
                    ""
                  )}
                  <input
                    id="cmpRegImage"
                    type={"file"}
                    style={{ display: "none" }}
                    onClick={(e) => (e.target.value = null)}
                    onChange={this.handleUploadPrescription}
                    accept="image/*,application/pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  />
                </div>
              </label>
            ) : (
              <></>
            )}
            {this.state.imageToRender ? (
              <div className="col-12 py-2 orderPrescription_img">
                <img
                  src={this.state.imageToRender}
                  alt="prescription"
                  height={80}
                  width={80}
                />{" "}
                <span
                  className="orderPrescription_cancelOrder"
                  onClick={(e) => this.removePrescription(e)}
                >
                  <img
                    src={orderSummary_cancelOrder}
                    height={15}
                    width={15}
                    alt="cancel-order"
                  />
                </span>
              </div>
            ) : (
              ""
            )}
            {this.state.uploadPrescription ? (
              <div
                style={{ marginLeft: "15px" }}
                className={`d-flex align-items-center mb-2 justify-content-center upload-button`}
                onClick={() => {
                  this.uploadFilesProfile(this.state.uploadPrescription);
                }}
              >
                Continue
              </div>
            ) : (
              ""
            )}

            <div className="w-100">
              <CommonInfoHeader
                accordionNumber={1}
                handleCancelOrder={this.handleCancelOrder}
                currentOrderStatus={currentOrderStatus}
              />
            </div>
          </AccordionDetails>
        </Accordion>
        <MainModel
          open={this.state.Model}
          onClose={() => this.handleModel(false, this.state.from)}
        >
          <div
            className="pl-3 pr-3 pt-2 pb-2"
            style={{ fontSize: "18px", fontWeight: 700 }}
          >
            <span>Are you sure you want to {this.state.from} ?</span>
            <div
              className="mt-3 mb-3 d-flex"
              style={{ fontSize: "14px", fontWeight: 500 }}
            >
              <div className="w-50 d-flex justify-content-center">
                <div
                  className="confirm general-button"
                  onClick={() => this.handleModel(false, this.state.from)}
                >
                  Yes I'am sure
                </div>
              </div>
              <div className="w-50 d-flex justify-content-center">
                <div
                  className="cancel general-button"
                  onClick={() => this.handleModel(false, this.state.from)}
                >
                  No
                </div>
              </div>
            </div>
          </div>
        </MainModel>
        <style jsx>
          {`
            :global(.applyLatestStatus > div:nth-child(1)) {
              background: #dcfffa !important;
              opacity: 1 !important;
            }
            :global(.disabledButVisible > div:nth-child(1)) {
              opacity: 0.6 !important;
            }
            .orderPrescription_img {
              width: 110px;
              position: relative;
            }
            .orderPrescription_cancelOrder {
              cursor: pointer;
              position: absolute !important;
              right: 7px;
              top: 0px !important;
              z-index: 999;
            }
            .general-button {
              width: 100px;
              height: 25px;
              color: white;
              background-color: ${THEME_COLOR};
              display: flex;
              justify-content: center;
              align-items: center;
            }
            // :global(.accordion-css > div:nth-child(1) > div:nth-child(1) > div) {
            //     margin: 0;
            // }
            .upload-button {
              width: 150px;
              height: 25px;
              background-color: #16b59d;
              color: white;
              cursor: pointer;
            }
            .state-img {
              width: 14px;
              margin-bottom: 5px;
              margin-left: 5px;
            }
            .lines-img {
              position: absolute;
              width: 7px;
              top: 3px;
              left: 6.8px;
            }
            .state-tag {
              color: #aaafcb;
              border: 1px solid #aaafcb;
              font-size: 8px;
              width: 24px;
              height: 10px;
            }
            :global(.completed_Step) {
              padding: 0px;
              color: rgb(255, 255, 255);
              background: rgb(22, 181, 157);
              font-size: 8px;
            }
            :global(.inComplete_Step) {
              padding: 0px;
              border: 1px solid #aaafcb;
              color: #aaafcb;
              font-size: 8px;
            }
            :global(.completed_Step_box) {
              padding: 0px;
              border: 1px solid rgb(22, 181, 157);
              color: rgb(22, 181, 157);
              font-size: 8px;
            }
            .state-heading {
              //font-weight: 700;
              font-size: 14px;
              color: ${status - 1 === latestUpdatedAccordion
                ? "#13a28d"
                : "#000"};
            }
          `}
        </style>
      </>
    );
  }
}

export default OrderRecieved;
