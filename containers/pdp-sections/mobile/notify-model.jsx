import React, { Component } from "react";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import CircularProgressButton from "../../../components/loader/progress-loader";
import Wrapper from "../../../hoc/wrapper";
import { CROSS, CROSS_ICON, DESK_LOGO, EMAIL, MOBILE_SIZE, RED_COLOR, THEME_COLOR } from "../../../lib/config";
import { attachListener, removeListener } from "../../../lib/eventManagement";
import { newEmailValidator } from "../../../lib/validation/validation";
import { RESIZE } from "../../../listeners/listener";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";
class NotifyModel extends Component {
  state = {
    vakidation: true,
    buttonvalidation: false,
    windowSize: 1200,
    userEmail:
      this.props.userProfileData && this.props.userProfileData.email
        ? this.props.userProfileData.email
        : "",
  };

  handleResize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  componentDidMount = () => {
    this.setState({ isRendered: true });
    attachListener(window, RESIZE, this.handleResize);
     if(this.props.userProfileData && this.props.userProfileData.email){
       this.setState({buttonvalidation : true})
     }
    this.setCurrentWindowSize(); // setup current window size on load
  };

  setCurrentWindowSize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  // remove resources in this life cycle
  componentWillUnmount = () => {
    removeListener(window, RESIZE, this.handleResize);
  };


  // Function for input type
  handleChangeEmail = (name) => (event) => {
    let inputControl = event.target;
    let validate = inputControl.value.length > 0 ? newEmailValidator(inputControl) : true;
    this.setState({
      userEmail: event.target.value, vakidation: validate, buttonvalidation: validate
    });
  };

  // Notify Me API Call
  handleNotifyUser = async () => {
    const notificationService = await import("../../../lib/notifications/handle-notifications");
    const stockNotifyService = await import("../../../services/products");
    const { ProductData } = this.props;

    let payload = {
      childproductId: ProductData && ProductData.childProductId,
      parentproductId: ProductData && ProductData.parentProductId,
      email: this.state.userEmail ? this.state.userEmail : "",
    };

    stockNotifyService.stockNotify(payload)
      .then(() => {
        this.props.dispatch({
          type: SHOW_SNACKBAR, 
          data:{
            vertical: "bottom",
            horizontal: "left",
            message: 'Thank you for showing your interest in this product , we will send you an email as soon as this product is back in stock.',
            variant: "success",
            timeout: 5000,
            open: true,
          }
        });
        this.props.closeModel();
        let options = {
          body: `We'll notify you once the ${ProductData.productName} available! Stay Tuned.`,
          icon: DESK_LOGO,
          image:
            ProductData.images && ProductData.images[0]
              ? ProductData.images[0].small
              : "/images/app_images/main_logo.png",
          dir: "ltr",
          lang: "en-US", // BCP 47,
          vibrate: [100, 50, 200],
          badge: DESK_LOGO,
        };
        notificationService.showNotification(options);
      })
      .catch((err) => {
        let options = {
          body: `We'll notify you once the ${ProductData.productName} available! Stay Tuned.`,
          icon: DESK_LOGO,
          image:
            ProductData.images && ProductData.images[0]
              ? ProductData.images[0].small
              : "/images/app_images/main_logo.png",
          dir: "ltr",
          lang: "en-US", // BCP 47,
          vibrate: [100, 50, 200],
          badge: DESK_LOGO,
        };
        notificationService.showNotification(options);
        this.props.dispatch({
          type: SHOW_SNACKBAR, 
          data:{
            vertical: "bottom",
            horizontal: "left",
            message: 'Something wrong please try again.',
            variant: "error",
            timeout: 5000,
            open: true,
          }
        });
      });
  };

  handleCross = () => {
    this.setState({ userEmail: "", buttonvalidation: false, vakidation: true })
  }

  render() {

    return (
      <Wrapper>
        <div className={`${this.state.windowSize > MOBILE_SIZE  ? `notify_content` : ``} `}>
          <div className="col-12">
            <div className="row notify_header align-items-center border-bottom py-3">
              <div className="col-8">
                <h5 className="m-0">Product Is Out Of Stock</h5>
              </div>
              <div className="col-4 text-right">
                <img
                  src={CROSS_ICON}
                  width="14px"
                  onClick={() => this.props.closeModel()}
                  alt=""
                />
              </div>
            </div>
          </div>

          <div className="col-12 pt-2">
            <p className="m-0 notify_text">
              Submit your email in the field below to get a notification when
              this product is back in stock.
            </p>
          </div>

          <div className="text-left col-12 py-3">
            <label>Enter Your Email Address</label>
            <div className="d-flex w-100 position-relative">
              <input
                className="notifyInput"
                placeholder="john@gmail.com"
                onChange={this.handleChangeEmail("email")}
                name={EMAIL}
                value={this.state.userEmail}
              />
              {this.state.userEmail ?
              <div className="Cross_image clearEmail">
                <img src={CROSS}
                  width="11px"
                  style={{
                    filter:
                      "invert(58%) sepia(47%) saturate(1%) hue-rotate(357deg) brightness(93%) contrast(101%)",
                  }}
                  onClick={this.handleCross}
                  alt=""
                />
              </div>
              : ""}
            </div>
            {!this.state.vakidation ? (
              <p className="errMessage">Wrong email address</p>
            ) : (
              ""
            )}
          </div>

          {/* btn Module */}
          <div className="notify_btn">
            <div className="pt-2 pb-3 col-12">
              <CircularProgressButton
                buttonText={"SUBMIT"}
                className="m-0 notify_user"
                disabled={!this.state.buttonvalidation}
                onClick={this.handleNotifyUser}
              />
            </div>
          </div>
        </div>

        <style jsx>
          {`
            :global(.MuiDialog-paper) {
              margin: 0px;
            }

            .clearEmail{
              position: absolute;
              right: 12px;
              bottom: 12px;
              cursor: pointer;
            }

            :global(.err_email label) {
              margin: 0;
              margin: 0;
            }

            .notify_header h5 {
              font-size: 18px;
            }

            .errMessage {
              color: ${RED_COLOR};
              margin: 5px 0 0 5px;
              font-size: 12px;
            }

            .notify_header img {
              cursor: pointer;
            }

            .notify_btn > div p {
              padding-top: 15px;
              color: ${THEME_COLOR};
            }

            :global(.notify_btn > div > div > div) {
              margin: 0;
            }

            :global(.notify_btn > div > div > div > button) {
              width: 100%;
            }

            .notify_user {
              background: transparent !important;
              border: none !important;
            }

            .notify_text {
              font-size: 14px;
            }

            :global(.notifyInput) {
              width: 100%;
              border: 1.3px solid #d1d1d1;
              border-radius: 4px;
              padding: 5px 30px 5px 10px;
              font-size: 14px;
              height: 40px;
              border-radius: 33px;
            }

            :global(.MuiDialog-paper) {
              margin: 0 !important;
            }

            :global(.notifyInput:focus) {
              outline: none;
            }

            .notify_content {
              width: 450px;
              height: auto;
            }

            :global(.MuiDialog-paperWidthSm) {
              max-width: inherit !important;
            }

            :global(.MuiDialog-paperScrollPaper) {
              max-height: inherit !important;
              flex-direction: inherit !important;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(NotifyModel);
