// Main React Components
import React, { Component } from "react";
import { connect } from "react-redux";
import Wrapper from "../../../hoc/wrapper";

// Material-UI Components
import { makeStyles, withStyles } from "@material-ui/core/styles";
import clsx from "clsx";
import { Stepper, StepLabel, Step, StepContent } from "@material-ui/core";
import StepConnector from "@material-ui/core/StepConnector";

// Assets && Colors
import {
  FONTGREY_COLOR,
  LIGHTGREY_COLOR,
  GREY_VARIANT_8,
  THEME_COLOR,
  DarkGreen_Color,
  RIGHTARROW,
  FONT_FAMILY,
  GREEN_COLOR,
  FONT_FAMILY_IM,
} from "../../../lib/config";

// Imported Components
import {
  getOrderOPackageData,
  getPackageOrderDetails,
  getOrderDetailsNoPackageId,
  getOrderSplitDetails,
  getPackageReturnOrderDetails,
} from "../../../services/order";
import OrdersSplit from "../orders/order-data/order-split";
import OrdersShippdAlong from "../orders/order-data/order-shippdalong";

const styles = (theme) => ({});

const getProductStatus = (product) => {
  return product.status ? product.status.status : 99;
};

class TrackOrder extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeStep: 0,
      orderTrackingData: [],
      isLoaded: false,
      Mainback: "",
      OrderSplit: [],
      IsOpen: false,
    };
  }

  componentDidMount = () => {
    const { selectedOrderForTrack } = this.props;



    this.getSplitOrder(selectedOrderForTrack); // Split Order API Call
  };

  // API Call for to get Split Order Data
  getSplitOrder = (selectedOrderForTrack) => {
    const { productOrderId } = selectedOrderForTrack;

    getOrderSplitDetails(productOrderId)
      .then((data) => {
        this.setState({ OrderSplit: data && data.data && data.data.data });
      })
      .catch((err) => {
        this.setState({ OrderSplit: [] });
      });
  };

  // Getting Inner Product Click Calling Product Order ID API Call
  handleMainOrder = (data) => {
    if(data.status?.status == 12 || data.status?.status == 13 || data.status?.status == 23 || data.status?.status == 24 || data.status?.status == 6) {
      if(data.returnPackageId){
        getPackageReturnOrderDetails(data.returnPackageId)
        .then((data) => {
          const { deliveryStatus } = data.data.data;
          this.setState({
            IsOpen: true,
            OrderData: data && data.data && data.data.data ? data.data.data : [],
            orderTrackingData: deliveryStatus,
            isLoaded: true,
          });
        })
        .catch((err) => {
          this.setState({ OrderData: [] });
        });
      } else {
        getPackageReturnOrderDetails(data.packageId)
        .then((data) => {
          const { deliveryStatus } = data.data.data;
          this.setState({
            IsOpen: true,
            OrderData: data && data.data && data.data.data ? data.data.data : [],
            orderTrackingData: deliveryStatus,
            isLoaded: true,
          });
        })
        .catch((err) => {
          this.setState({ OrderData: [] });
        });
      }
    } else {
      getPackageOrderDetails(data.packageId, data.productOrderId)
        .then((data) => {
          const { deliveryStatus } = data.data.data;
          this.setState({
            IsOpen: true,
            OrderData: data && data.data && data.data.data ? data.data.data : [],
            orderTrackingData: deliveryStatus,
            isLoaded: true,
          });
        })
        .catch((err) => {
          this.setState({ OrderData: [] });
        });
    }
  };

  handleClose = () => {
    this.setState({ IsOpen: false });
  };

  render() {
    const { classes, selectedOrderForTrack, locale } = this.props;
    const {
      activeStep,
      orderTrackingData,
      isLoaded,
      OrderData,
      OrderSplit,
      IsOpen,
    } = this.state;
    return (  
      <Wrapper>
        <div className="pt-2 container-fluid TrackOrderLayout">
          <div className="m-0 row py-2 align-items-center">
            {IsOpen ? (
              <div className="pl-0 col-auto">
                <img
                  src={RIGHTARROW}
                  onClick={this.handleClose}
                  width="13px"
                  className="back_arrow"
                  alt=""
                ></img>
              </div>
            ) : (
              <div className="pl-0 col-auto">
                <img
                  src={RIGHTARROW}
                  onClick={this.props.onClose}
                  width="13px"
                  className="back_arrow"
                  alt=""
                ></img>
              </div>
            )}

            <div className="pl-0 col-5">
              <p className="m-0 HeaderSec">{locale?.TrackOrder}</p>
            </div>
            <div className="p-0 col-5 text-right"></div>
          </div>

          {/* Checking IsSplit from the API If it is true then I Use OrderID API , If IsSplit from the API is False then I User PackgeId API */}
          {selectedOrderForTrack && selectedOrderForTrack.isSplitProduct ? (
            <OrdersSplit
              OrderSplit={OrderSplit}
              selectedOrderForTrack={selectedOrderForTrack}
              handleMainOrder={this.handleMainOrder}
              IsOpen={IsOpen}
              OrderData={OrderData}
              orderTrackingData={orderTrackingData}
              isLoaded={isLoaded}
              locale={locale}
            />
          ) : (
            <OrdersShippdAlong
              isLoaded={isLoaded}
              selectedOrderForTrack={selectedOrderForTrack}
              OrderData={OrderData}
              locale={locale}
            />
          )}
        </div>

        <style jsx>
          {`      
            .back_arrow {
              cursor: pointer;
            }

            .variants {
              font-size: 11px !important;
              text-transform: capitalize;
            }

            .pidText {
              font-size: 11px !important;
            }

            .TrackOrderLayout{
                width: 500px;
                height: 100vh;
                overflow-x: hidden;
            }

            .final_price {
              font-size: 14px;
              // font-weight: 500;
            }

            .productCurrentStatus {
              font-size: 11px;
              text-transform: uppercase;
              // font-weight: 500;
              text-align: right;
              color: purple;
            }

            .productCurrentStatuscancle {
              font-size: 12px;
              text-transform: uppercase;
              // font-weight: 500;
              text-align: right;
              color: red;
            }

            .productCurrentStatussuccess {
              font-size: 11px;
              text-transform: uppercase;
              // font-weight: 500;
              text-align: right;
              color: green;
            }

            .store_cancel {
              font-size: 14px;
            }

            .product_part {
              border-bottom: 1px solid ${GREY_VARIANT_8};
            }

          .p_title {
                font-size: 14px;
                margin-bottom: 3px;
            }
            
            .HeaderSec {
              font-size: 15px;
              font-family:${FONT_FAMILY_IM};
            }

            .HeaderDec {
                font-size: 12px;
                color: rgb(112, 112, 112);
            }

            .attributes p{
                font-size: 12px;
                color: rgb(112, 112, 112);
                margin: 0;
            }

            :global(.MuiStepper-root) {
                padding: 20px 0 0 0 !important;
            }

            .MuiStepper-root {
                padding: 20px 0 0 0 !important;
            }

            .p_sold {
                font-size: 12px;
                color: rgb(112, 112, 112);
                margin: 0;
            }

            #oldPrice {        
                font-weight: 400;
                font-size: 12px;
                color: rgb(153, 153, 153);
                text-decoration: line-through;   
            }            

            // :global(.MuiStepContent-root) {
            //   margin-top: 0 !important;
            // }

            // .MuiStepContent-root {
            //   margin-top: 0;
            // }                   
        `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(TrackOrder));
