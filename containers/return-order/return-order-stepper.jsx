import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Router from "next/router";

// Scss
// import "../../public/scss/signupmodel.scss";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";

// Config
import {
  GREY_VARIANT_1,
  FONT_FAMILY,
  THEME_COLOR,
  WHITE_COLOR,
  GREY_VARIANT_3,
  FONT_FAMILY2,
} from "../../lib/config";

import { ORDER_URL } from "../../fixtures/path/path";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import Stepper from "@material-ui/core/Stepper";
import Step from "@material-ui/core/Step";
import StepLabel from "@material-ui/core/StepLabel";
import StepContent from "@material-ui/core/StepContent";

import ActionResponseCheckout from "../../containers/action-loaders/action-loader-checkout";

// Action Components
import CustomSnackbar from "../../components/snackbar/snackbar";

import { cancelOrder } from "../../services/order";

import { ReasonSelection } from "./reason-section";
import PickUpAddress from "./pick-address";
import ReturnAction from "./return-action"
import Model from "../../components/model/model";
import PyfileUploader from "../../lib/file-manager/py-file-upload";
import { OrderRetun } from "../../services/join-as-driver";
import CircularUnderLoad from "../../components/loader/circular-loader";
import videofileUploader from "../../lib/file-manager/node-file-upload";
import ReturnTerms from "./returnTerms";
const styles = (theme) => ({
  root: {
    width: "100%",
  },
  button: {
    marginTop: theme.spacing.unit,
    marginRight: theme.spacing.unit,
  },
  actionsContainer: {
    marginBottom: theme.spacing(2),
  },
  resetContainer: {
    padding: theme.spacing(3),
  },
  rootselect: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    minWidth: 67,
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid",
    textAlign: "center",
    height: "25px",
    borderRadius: "4px",
  },
});

// const stepLabels = 

// Add New  - 0
// Edit - 1

class CancelOrderStepper extends React.Component {
  state = {
    activeStep: 0,
    dropdown: false,
    address: false,
    useraddcart: false,
    stepper: true,
    inputBox: '',
    type: 2,
    signUpPayload: {},
    selectedAddress: "",
    loadingMsg: false,
    CurrentStepper: 1,
    uploadImage: [],
    uploadVideo:[],
    apiUrlImage: [],
    apiUrlVideo: [],
    isreturnTerm: false,
    reasonData: []
  };

  componentDidMount() {
    this.setState({
      dropdown: true,
      stepper: true,
    });
  }

  componentDidUpdate(prevProps){
    if(prevProps.returnPara !== this.props.returnPara){
      this.setState({
        reasonData: this.props.returnPara && this.props.returnPara.length > 0 && this.props.returnPara
      });
    }
  }

  onChangeQuantity = (e) => {
    this.setState({ selectedQuntity: e.target.value });
  }
  // Common Next Step Module
  handleNext = () => {
    this.setState((state) => ({
      activeStep: state.activeStep + 1,
    }));
  };

  handleReturnTerm = () => {
    this.setState({
      isreturnTerm: !this.state.isreturnTerm
    })
  }

  // Common Back Step Module
  handleBack = () => {
    this.setState((state) => ({
      activeStep: state.activeStep - 1,
    }));
  };

  startLoading = () => {
    this.setState({ loading: true });
  };

  stopLoading = () => {
    this.setState({ loading: false });
  };

  onReasonSelect = (items) => (event) => {
    if(items.attributeType == 6){
      let valueArry = [...this.state.reasonData]
      const itemsField = valueArry.find((data) => data._id === items?._id);
      itemsField.data = !event ? [] : [...event.reduce((pV,cV)=>[...pV, cV.title],[])];
      this.setState({ selectedMultiReason: event, reasonData: valueArry });
    } else {
      let valueArry = [...this.state.reasonData]
      const itemsField = valueArry.find((data) => data._id === items?._id);
      itemsField.data = [event.title];
      this.setState({ selectedReason: [event], reasonData: valueArry });
    }
  };  

  handleinputBox = (items) => (event) => {
    let valueArry = [...this.state.reasonData]
    const itemsField = valueArry.find((data) => data._id === items?._id);
    itemsField.data = [event.target.value];
    this.setState({ reasonData: valueArry, inputReasonField: event.target.value });
  }

  handleComments = (event) => {
    this.setState({ comment: event.target.value });
  };

  
  handleTextComments = (items) => (event) => {
    let valueArry = [...this.state.reasonData]
    const itemsField = valueArry.find((data) => data._id === items?._id);
    itemsField.data = [event.target.value];
    this.setState({ reasonData: valueArry, TextBoxComments:event.target.value  })
  };

  handleOnlinePyment = (e, type) => {
    this.setState({ SelectedMethod: e.target.value, type: type })
  }

  handleFile = (event, items) => {
    const imageArry = [...this.state.uploadImage]
    let fileData = event.target.files;
    this.setState({ saveImageAtt: items })
    if (
      fileData &&
      fileData[0] &&
      (fileData[0].type == "image/jpeg" ||
        fileData[0].type == "image/png" ||
        fileData[0].type == "image/jpg" ||
        fileData[0].type == ".doc" ||
        fileData[0].type == ".docx" ||
        fileData[0].type == "application/pdf" ||
        fileData[0].type == "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
        fileData[0].type == "application/msword")
    ) {
      let reader = new FileReader();

      reader.onload = (e) => {
        const obj = {
          file: event.target.files,
          url: e.target.result,
          _id: fileData[0].name,
        }
        imageArry.push(obj)
        let valueArry = [...this.state.reasonData]
        const itemsField = valueArry.find((data) => data._id === items?._id);
        itemsField.data = imageArry;
        this.setState({ reasonData: valueArry, uploadImage: imageArry, fileData: fileData });
      };
      reader.readAsDataURL(event.target.files[0]);
    }
  };

  handleVideoFile = (event, items) => {
    const videoArray = [...this.state.uploadVideo]
    let fileData = event.target.files;
   
    // this.setState({ saveImageAtt: items })
    if (
      fileData &&
      fileData[0]) {
      let reader = new FileReader();

      reader.onload = (e) => {
        const obj = {
          file: event.target.files,
          url: e.target.result,
          _id: fileData[0].name,
        }
        videoArray.push(obj)
        let valueArry = [...this.state.reasonData]
        const itemsField = valueArry.find((data) => data._id === items?._id);
        itemsField.data = videoArray;
        this.setState({ reasonData: valueArry, uploadVideo: videoArray, videoFileData: fileData });
      };
      reader.readAsDataURL(event.target.files[0]);
    }
  };

  handleCancelOrder = () => {
    const { masterOrderId, productOrderId } = this.props;
    const { comment, selectedReason, selectedMultiReason } = this.state;

    this.setState(
      {
        successMsg: null,
        actionErrMsg: null,
        loadingMsg: "Cancelling your order..",
      },
      () => {
        this.ActionLoader.openDialog();
      }
    );

    let payload = {
      reason: selectedReason,
    };

    if (productOrderId) {
      payload = {
        ...payload,
        type: "productOrder",
        orderId: productOrderId,
        comment: comment,
      };
    } else {
      payload = {
        ...payload,
        type: "masterOrder",
        orderId: masterOrderId,
        comment: comment,
      };
    }

    cancelOrder(payload).then(() => {
      this.setState({
        successMsg: "Your order has been cancelled successfully.",
        actionErrMsg: null,
        loadingMsg: null,
      });
      Router.push(ORDER_URL);
    });
  };

 
  

  getStepContent = (stepIndex) => {
    const { userProfileData, returnPara, selectedItemToCancel } = this.props;
    const { selectedReason,selectedMultiReason, comment, inputReasonField } = this.state;
    switch (stepIndex) {
      case 0:
        return (
          <Wrapper>
            <ReasonSelection
              returnPara={returnPara}
              handleinputBox={this.handleinputBox}
              onReasonSelect={this.onReasonSelect}
              handleNext={this.handleNext}
              handleComments={this.handleComments}
              selectedReason={selectedReason}
              handleTextComments={this.handleTextComments}
              TextBoxComments={this.state.TextBoxComments}
              inputReasonField={inputReasonField}
              selectedMultiReason={selectedMultiReason}
              comment={comment}
              handleCancelOrder={this.handleCancelOrder}
              selectedItemToCancel={selectedItemToCancel}
              handleFile={this.handleFile}
              handleVideoFile={this.handleVideoFile}
              uploadImage={this.state.uploadImage}
              uploadVideo={this.state.uploadVideo}
              QuentityValues={this.state.QuentityValues}
              onChangeQuantity={this.onChangeQuantity}
              selectedQuntity={this.state.selectedQuntity}
            />

          </Wrapper>
        );
      case 1:
        return <PickUpAddress
          handleCancelOrder={this.handleCancelOrder}
          deliveryAddress={this.props.deliveryAddress}
          handleNext={this.handleNext} />;
      case 2:
        return <ReturnAction
          handleOnlinePyment={this.handleOnlinePyment}
          SelectedMethod={this.state.SelectedMethod}
          type={this.state.type}
          handleSelect={this.handleSelect}
          handleReturnTerm={this.handleReturnTerm}
          OrderData={this.props.OrderData}
        />;
    }
  };

  getIconData = (index) => {
    const { activeStep } = this.state;
    switch (index) {
      default:
        return (
          <div
          // className="inactiveSquare"
          // style={{ background: activeStep + 1 == index ? "#444" : "#999" }}
          >
            { }
          </div>
        );
    }
  };
  handleEdit = (type) => {
    this.setState({ activeStep: type })
  }
  handleGetReason = (activeStep) => {
    const { selectedItemToCancel, returnPara } = this.props
    return (
      <div>
        {activeStep > 0 ?
          <>
            <div className="header_container__">
              <div
                className="inactiveSquare"
                style={{ background: "#999", color: "white" }}
              >
                1
              </div>
              <h5>Reason For Return</h5>
            </div>
            {returnPara && returnPara.length > 0 ? (
              <div className="d-flex">
                <div className="w-100 returnSection">
                  <div className="Save_module d-flex justify-content-between py-1">
                    <div>
                      <div className="">
                        <Wrapper>
                            <span className="Quntity_module">
                                <span className="ReasonDatas">Quantity</span> :
                            </span> 
                            <span style={{ color: "#707070", fontWeight: "500" }}>
                              <span className="ReasonDatas">{this.state.selectedQuntity}</span>
                            </span>
                          </Wrapper>
                      </div>
                    </div>
                  </div>
                  {/* <div className="Save_module d-flex justify-content-between py-1">
                    <div>
                      <div className="">
                        <Wrapper>
                            <span className="Quntity_module">
                                <span className="ReasonDatas">Comments</span> :
                            </span> 
                            <span style={{ color: "#707070", fontWeight: "500" }}>
                              <span className="ReasonDatas">{this.state.comment}</span>
                            </span>
                          </Wrapper>
                      </div>
                    </div>
                  </div> */}
                  {returnPara.map((datas, index) => (
                    <Wrapper>
                      <div className="Save_module d-flex justify-content-between py-1">
                        <div>
                          <div className="">
                            {datas.attributeType === 1 ? (
                              <Wrapper>
                                <span  className="Quntity_module">
                                    <span key={index} className="ReasonDatas">{datas.attributeName} </span>
                                </span>
                                <div className="">
                                  {this.state.uploadImage && this.state.uploadImage.length > 0 ?
                                    this.state.uploadImage.map((items) => {
                                      return (
                                        <img src={items.url} width="80px" height={"80px"} style={{ margin: "10px 0px", objectFit: "cover", borderRadius: "8px" }} alt=""/>
                                      )
                                    })
                                    : ""}
                                </div>
                              </Wrapper>
                            ) : datas.attributeType === 2 ? (
                              <Wrapper>
                                <span className="Quntity_module">
                                    <span key={index} className="ReasonDatas">{datas.attributeName} </span> :
                                </span> 
                                <span style={{ color: "#707070", fontWeight: "500" }}>
                                  {datas && datas.data && datas.data.map((Reason, index) => (
                                    <span key={index} className="ReasonDatas">{Reason} </span>
                                  ))}
                                </span>
                              </Wrapper>
                            ) : datas.attributeType === 3 ? (
                              <Wrapper>
                                <span className="Quntity_module">
                                  <span key={index} className="ReasonDatas">{datas.attributeName} </span>:
                                </span> 
                                <span style={{ color: "#707070", fontWeight: "500" }}>
                                  {datas && datas.data && datas.data.map((Reason, index) => (
                                    <span key={index} className="ReasonDatas">{Reason} </span>
                                  ))}
                                </span>
                              </Wrapper>
                            ) : datas.attributeType === 4 ? (
                              <Wrapper>
                                <span  className="Quntity_module">
                                    <span key={index} className="ReasonDatas">{datas.attributeName} </span>
                                </span>
                                <div className="pt-2">
                                  {this.state.uploadVideo && this.state.uploadVideo.length > 0 ?
                                    this.state.uploadVideo.map((items) => {
                                      return (
                                        <video src={items.url}  width="100%" height="200px" controls/>
                                      )
                                    })
                                    : ""}
                                </div>
                              </Wrapper>
                            ) : datas.attributeType === 5 ? (
                              <Wrapper>
                                <span className="Quntity_module">
                                  <span key={index} className="ReasonDatas">{datas.attributeName} </span>:
                                </span> 
                                <span style={{ color: "#707070", fontWeight: "500" }}>
                                  {datas && datas.data && datas.data.map((Reason, index) => (
                                    <span key={index} className="ReasonDatas">{Reason} </span>
                                  ))}
                                </span>
                              </Wrapper>
                            ): datas.attributeType === 6 ? (
                              <Wrapper>
                                <span className="Quntity_module">
                                  <span key={index} className="ReasonDatas">{datas.attributeName} </span>:
                                </span> 
                                <span style={{ color: "#707070", fontWeight: "500" }}>
                                  {datas && datas.data && datas.data.map((Reason, index) => (
                                    <span key={index} className="ReasonDatas">{Reason} </span>
                                  ))}
                                </span>
                              </Wrapper>
                            ) : ""}
                          </div>
                        </div>
                      </div>
                    </Wrapper>
                  ))}
                </div>
                 <div className="" style={{ paddingTop: "15px" }} onClick={() => this.handleEdit(0)}>
                    <p style={{ color: THEME_COLOR, margin: "0", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>Edit</p>
                  </div>
              </div>
            ) : (
              <Wrapper>
                <div className="text-center">
                  <CircularUnderLoad
                    loaderStyle={{ color: THEME_COLOR }}
                    thickness={3}
                  />
                </div>
              </Wrapper>
            )}
            {/* <div className="Save_module d-flex justify-content-between">
              <div>
                <div className="Quntity_module">
                  Quantity : <span style={{ color: "#707070", fontWeight: "500" }}>{selectedItemToCancel.quantity.value}</span>
                </div>
                <div className="Quntity_module">
                  Comment : <span style={{ color: "#707070", fontWeight: "500" }}>{this.state.inputReasonField}</span>
                </div>
                <div className="Quntity_module">
                  Reason : <span style={{ color: "#707070", fontWeight: "500" }}>
                  {this.state.selectedReason && this.state.selectedReason.length > 0 && this.state.selectedReason.map((Reason, index) => (
                    <span key={index} className="ReasonDatas">{Reason.title} </span>
                  ))}
                  {this.state.selectedMultiReason && this.state.selectedMultiReason.length > 0 && this.state.selectedMultiReason.map((Reason, index) => (
                    <span key={index} className="ReasonDatas">{Reason.title} </span>
                  ))}
                  </span>
                </div>
                <div className="Quntity_module">
                  {this.state.uploadImage && this.state.uploadImage.length > 0 ?
                    this.state.uploadImage.map((items) => {
                      return (
                        <img src={items.url} width="80px" height={"80px"} style={{ margin: "10px", objectFit: "cover", borderRadius: "8px" }} />
                      )
                    })
                    : ""}
                </div>
              </div>
              <div className="" style={{ paddingTop: "15px" }} onClick={() => this.handleEdit(0)}>
                <p style={{ color: THEME_COLOR, margin: "0", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>Edit</p>
              </div>
            </div> */}
          </>
          : <div className="header_container__">
            <div
              className="inactiveSquare"
              style={{ background: THEME_COLOR, color: "white" }}
            >
              1
            </div>
            <h5>Reason For Return</h5>
          </div>
        }
      </div>
    )
  }
  handleUploadImage = async () => {
    const { uploadImage, apiUrlImage } = this.state
    let urlArray = [...apiUrlImage];
    let valueArry = [...this.state.reasonData];

    return new Promise((resolve, reject) => {
      PyfileUploader(uploadImage)
        .then((data) => {
          let url = data.map((res) => urlArray.push(res.data.small))
          this.setState({ apiUrlImage: urlArray })
          
          const itemsField = valueArry.find((data) => data.attributeType === 1);
          itemsField.data = urlArray;
          this.setState({ reasonData: valueArry })
          
          return resolve(data);

        })
        .catch((err) => {
          return reject(err);
        });
    });
  }

  handleUploadVideo = async () => {
    const { uploadVideo, apiUrlVideo } = this.state
    let urlArray = [...apiUrlVideo];
    let valueArry = [...this.state.reasonData];

    return new Promise((resolve, reject) => {
      videofileUploader(uploadVideo)
        .then((data) => {
          let url = data.map((res) => urlArray.push(res.data))
          this.setState({ apiUrlVideo: urlArray }, () => {
            const itemsField = valueArry.find((data) => data.attributeType === 1);
            itemsField.data = urlArray;
            this.setState({ reasonData: valueArry })
          })
          return resolve(data);

        })
        .catch((err) => {
          return reject(err);
        });
    });
  }

  handleUploadData = () => {
    let valueArry = [...this.state.reasonData]
    const obj = {
      attributeId: this.state.saveImageAtt?._id,
      attributeType: this.state.saveImageAtt?.attributeType,
      data: this.state.apiUrlImage,
    }
    valueArry.push(obj);

    this.setState({ reasonData: valueArry }, () => {
    })
  }
  handleUploadReasonData = () => {
    let valueArry = [...this.state.reasonData]
    const obj = {
      attributeId: this.state.dropDownData?._id,
      attributeType: this.state.dropDownData?.attributeType,
      data: [this.state.selectedReason],
    }
    valueArry.push(obj)

    this.setState({ reasonData: valueArry }, () => {

    })
  }
  handleSelect = async () => {
    const { OrderData, cartData, selectedItemToCancel, slugData } = this.props;
    this.setState(
      {
        successMsg: null,
        actionErrMsg: null,
        loadingMsg: "Please wait...",
      },
      () => {
        this.ActionLoader.openDialog();
      }
    );
    this.state.uploadImage && this.state.uploadImage.length > 0 &&  await this.handleUploadImage();
    this.state.uploadVideo && this.state.uploadVideo.length > 0 && await this.handleUploadVideo();
    
    const finalReasonData = this.state.reasonData 
                            && this.state.reasonData.length > 0 
                            && this.state.reasonData.map((reasonDex, Index) => ({
                              attributeId: reasonDex?._id,
                              attributeIconMobile: reasonDex?.attributeIconMobile,
                              attributeIconWeb: reasonDex?.attributeIconWeb,
                              attributeName: reasonDex?.attributeName,
                              attributeType: reasonDex?.attributeType,
                              data: reasonDex?.data,
                              mandatory: reasonDex?.mandatory,
                              storeCategoryId: reasonDex?.storeCategoryId,
                              storeCategoryName: reasonDex?.storeCategoryName,
                            }));
    let payload = {
      // returnType: 2,
      returnType: OrderData?.multiProductReturn ? selectedItemToCancel?.quantity?.value == this.state.selectedQuntity ?  1 : 2 : 2,
      storeOrderId: OrderData?.storeOrderId,
      productOrderId:  OrderData?.product?.productOrderId || OrderData?.products[0]?.productOrderId,
      quantity: this.state.selectedQuntity,
      reason: this.state.selectedReason[0].value,
      packageId: OrderData?.product?.packageId || OrderData?.products[0]?.packageId,
      returnPaymentType: this.state.type,
      pickupAddressId: cartData?.deliveryAddress._id,
      reasonData: finalReasonData.length > 0 ? finalReasonData : [],
      // pickupAddress: {
      //   pickupAddressId: cartData?.deliveryAddress._id,
      //   addressLine1: cartData?.deliveryAddress.addLine1,
      //   addressLine2: cartData?.deliveryAddress.addLine2,
      //   addressArea: cartData?.deliveryAddress.locality,
      //   city: cartData?.deliveryAddress.city,
      //   postCode: cartData?.deliveryAddress.pincode,
      //   state: cartData?.deliveryAddress.state,
      //   lat: cartData?.deliveryAddress.latitude,
      //   long: cartData?.deliveryAddress.longitude,
      //   address: cartData?.deliveryAddress.addLine1,
      //   cityId: cartData?.deliveryAddress.cityId,
      //   cityName: cartData?.deliveryAddress.city
      // },
    }

    try {
     const res = await OrderRetun(payload)
     if(res)
     {
      this.setState({
        successMsg: "Order Return Initiated.",
        actionErrMsg: null,
        loadingMsg: null,
      });
      Router.push(ORDER_URL)
     }
     
    } catch (error) {
     console.log(error);
    }
  }
  handleGetAddress = (activeStep) => {
    const { cartData } = this.props;
    
    return (
      <div>
        {activeStep > 1 ?
          <>
            <div className="header_container__">
              <div
                className="inactiveSquare"
                style={{ background: "#999", color: "white" }}
              >
                2
              </div>
              <h5>Pickup Address</h5>
            </div>
            <div className="Quntity_module d-flex justify-content-between" style={{ fontWeight: "normal" }}>
              <div className="address_module mt-3">
                <div className="main_wrapper">
                  <div className="d-flex">
                    <p className="m-0 name_wrapper">
                      {cartData?.deliveryAddress.name}
                    </p>
                    <p className="m-0 tag_wrapper"> {cartData?.deliveryAddress.taggedAs}</p>
                  </div>
                  <div className="address pt-2">
                    {cartData?.deliveryAddress.addLine1},
                  </div>
                  <div className="address pt-2">
                    {cartData?.deliveryAddress.city}, {cartData?.deliveryAddress.state},
                  </div>
                  <div className="address pt-2">
                    {cartData?.deliveryAddress.country} - {cartData?.deliveryAddress.pincode}
                  </div>
                  <div className="phone_number pt-2">
                    Phone : {cartData?.deliveryAddress?.countryCode || cartData?.deliveryAddress?.mobileNumberCode} {cartData?.deliveryAddress.phone || cartData?.deliveryAddress.mobileNumber}
                  </div>
                </div>
              </div>
              <div className="" style={{ paddingTop: "15px" }} onClick={() => this.handleEdit(1)}>
                <p style={{ color: THEME_COLOR, margin: "0", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>Edit</p>
              </div>
            </div>
          </>
          : <div className="header_container__">
            <div
              className="inactiveSquare"
              style={{ background: this.state.activeStep == 1 ? THEME_COLOR : "#999", color: "white" }}
            >
              2
            </div>
            <h5>Pickup Address</h5>
          </div>
        }
      </div>
    )
  }
  handleGetAction = () => {
    return (
      <div className="header_container__">
        <div
          className="inactiveSquare"
          style={{ background: this.state.activeStep == 2 ? THEME_COLOR : "#999", color: "white" }}
        >
          3
        </div>
        <h5>Return Action</h5>
      </div>
    )
  }

  handleResponseActions = () => {
    this.ActionLoader.dialogClose();
    Router.push(ORDER_URL)
  };

  handleErrResponseActions = () => {
    this.ActionLoader.dialogClose();
  };
  getSteps = (activeStep) => {
    let StepContent = [
      {
        name: "Reason For Cancellation",
        showChange: true,
        label: this.handleGetReason(activeStep)
      },
      {
        name: "Pickup Address",
        showChange: true,
        label: this.handleGetAddress(activeStep)
      },
      {
        name: "Return Action",
        showChange: true,
        label: this.handleGetAction()
      }

    ];
    return StepContent
  }
  render() {
    const { classes, cartData, OrderData } = this.props;
    const { activeStep, type, loading, CurrentStepper, cancelReasons, selectedQuntity } =
      this.state;
    const stepLabels = this.getSteps(activeStep)
    return (
      <Wrapper>
        <Context.Consumer>
          {(context) => {
            const { locale } = this.props;
            return (
              <Wrapper>
                {/* Body Module */}
                {this.state.stepper ? (
                  <div className={`${classes.root} stepperContainer`}>
                    <Stepper activeStep={activeStep} orientation="vertical">
                      {stepLabels.map((label, labelIndex) => (
                        <Step key={labelIndex} style={{ padding: "25px 20px" }}>
                          <StepLabel
                            StepIconComponent={this.getIconData.bind(
                              this,
                              labelIndex + 1
                            )}
                          >
                            {label.label}

                            {/* {labelIndex === 0 ? userProfileDataLabel : ""} */}
                          </StepLabel>

                          <StepContent
                            style={
                              labelIndex == 1
                                ? { paddingLeft: "0", marginLeft: "0" }
                                : {}
                            }
                          >
                            {this.getStepContent(labelIndex)}

                          </StepContent>
                        </Step>
                      ))}
                    </Stepper>
                  </div>
                ) : (
                  " "
                )}

                <Model open={this.state.isreturnTerm} className="returnTermData" onClose={this.handleReturnTerm}>
                  <ReturnTerms
                    onClose={this.handleReturnTerm}
                    // Isopen={this.OpenDrawer}
                    // MobileView={"true"}
                  />
                </Model>

                <ActionResponseCheckout
                  onRef={(ref) => (this.ActionLoader = ref)}
                  handleResponseActions={this.handleResponseActions}
                  handleErrResponseActions={this.handleErrResponseActions}
                  loadingMsg={this.state.loadingMsg}
                  actionErrMsg={this.state.actionErrMsg}
                  successMsg={this.state.successMsg}
                  top={0}
                  circleColor="#1ed25f"
                  preventDialogClose={true}
                />
              </Wrapper>
            );
          }}
        </Context.Consumer>
        <style jsx>
          {`
            .stepLabelName {
              font-size: 15px;
            }

            .stepperContainer :global(.MuiPaper-root) {
              background: none !important;
              padding-top: 0 !important;
            }

            :global(.returnSection){
              padding-left: 20px;
            }            

            .stepperContainer :global(.MuiPaper-root > div:nth-child(3)) {
              min-height: 100px;
            }

            :global(.returnTermData .MuiPaper-root){
              overflow: auto!important;
              max-width: 802px!important;
            }

            .stepperContainer
              :global(.MuiStepConnector-line, .MuiStepContent-root) {
              border: none !important;
              padding-left : 0px !important;
              margin-left : 8px !important;
            }

            .stepperContainer
              :global(.MuiStep-root.MuiStep-vertical.MuiStep-completed) {
              padding: 15px 25px 40px 25px;
            }
            :global(.header_container__){
              margin-top: 20px;
              background: rgb(247, 248, 255);
              padding: 10px;
              border-radius: 6px;
              display: flex;
              align-items: center;
           }
           :global(.address){
            font-size: 14px;
            color: #808080;
           }
           :global(.header_container__ h5){
            margin-left: 11px;
            font-size: 18px;
            font-family: ${FONT_FAMILY2};
            margin-bottom: 0;
           }
           :global(.Quntity_module){
            // padding-left: 20px;
            padding-top: 15px;
            font-size: 13px;
            padding-right: 5px;
            //font-weight: 600;
           }
           :global(.name_wrapper){
            font-size: 13px;
            //font-weight: 700;
          }
          :global(.tag_wrapper){
            background: #F4F4F4;
            font-size: 12px;
            padding: 0px 10px;
            margin-left: 10px !important;
            border-radius: 4px;
          }
            .stepperContainer
              :global(.MuiStepConnector-root.MuiStepConnector-vertical.MuiStepConnector-active) {
              margin-left: 0 !important;
            }
           
            .stepperContainer :global(.MuiStep-root.MuiStep-vertical) {
              background: #fff;
              border-radius: 10px;
              padding: 25px;
            }

            .stepperContainer :global(.MuiStepConnector-lineVertical) {
              min-height: 20px !important;
            }

            .stepperContainer :global(.cmn_checkcolor) {
              color: #9c9c9c;
              text-transform: capitalize;
            }

            .stepperContainer :global(.cmn_addresscolor) {
              color: ${THEME_COLOR};
              font-size: 13px;
            }

            .stepperContainer :global(.delivery_check) {
              position: absolute;
              top: 40px;
            }

            .stepperContainer :global(.address_show) {
              position: absolute;
              top: 38px;
              color: rgb(156, 156, 156);
            }

            .stepperContainer :global(.Logout_btn) {
              font-size: 13px;
              // font-weight: 500;
              cursor: pointer;
              color: ${THEME_COLOR};
            }

            .stepperContainer :global(.cmn_addbtncheck) {
              height: 25px;
              border: none;
              padding: 1px 15px;
              borderradius: 3px;
              font-size: 12px;
              // font-weight: 500;
              background: #fff;
              width: 50%;
              color: ${THEME_COLOR};
              border: 1px solid ${THEME_COLOR};
              border-radius: 2px;
              // font-weight: 500;
            }

            .stepperContainer :global(.cmn_cursor) {
              cursor: pointer;
            }

            .stepperContainer :global(.login_head) {
              position: absolute;
              top: 20px;
            }

            .stepperContainer :global(p) {
              font-family: ${FONT_FAMILY};
              text-align: left;
            }

            .stepperContainer :global(.container) {
              display: block;
              position: relative;
              padding-left: 35px;
              margin-bottom: 15px;
              cursor: pointer;
              font-size: 22px;
              -webkit-user-select: none;
              -moz-user-select: none;
              -ms-user-select: none;
              user-select: none;
            }

            .stepperContainer :global(.container input) {
              position: absolute;
              opacity: 0;
              cursor: pointer;
            }

            .stepperContainer :global(.checkmark) {
              position: absolute;
              top: 3px;
              left: 5px;
              height: 16px;
              width: 16px;
              background-color: #eee;
              border-radius: 50%;
            }

            .stepperContainer :global(.container:hover input ~ .checkmark) {
              background-color: #ccc;
            }

            .stepperContainer :global(.container input:checked ~ .checkmark) {
              background-color: ${THEME_COLOR};
              transition: 0.3s;
            }

            .stepperContainer :global(.checkmark:after) {
              content: "";
              position: absolute;
              display: none;
            }

            .stepperContainer
              :global(.container input:checked ~ .checkmark:after) {
              display: block;
            }

            .stepperContainer :global(.container .checkmark:after) {
              top: 4px;
              left: 4px;
              width: 8px;
              height: 8px;
              border-radius: 50%;
              background: white;
            }

            .stepperContainer :global(.addressTitle) {
              font-size: 14px;
              // font-weight: 500;
              margin: 0;
              text-transform: capitalize;
              // margin-top: 30px;
            }

            .stepperContainer :global(.caridtitle) {
              font-size: 14px;
              // font-weight: 500;
              margin: 0;
              margin-top: 20px;
            }

            .stepperContainer :global(.markaddress) {
              // position: absolute;
              // left: 11em;
              // top: 1px;
              // bottom: 60px;
              background: #707070;
              opacity: 0.5;
              color: rgb(255, 255, 255);
              padding: 0px 5px;
              font-size: 10px;
              border-radius: 2px;
            }

            .stepperContainer :global(.userAddress) {
              font-size: 12px;
              color: ${GREY_VARIANT_1};
            }

            .stepperContainer :global(.deliverHereBtn) {
              // height: 35px;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              color: ${THEME_COLOR};
              width: 100%;
              border: 1px solid ${THEME_COLOR};
              background: #fff;
              // font-weight: 500;
              min-width: 135px;
              height: 32px;
            }

            .stepperContainer :global(.conformBtn) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 30%;
            }

            .stepperContainer :global(.deliverHereeditBtn) {
              height: 30px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              background: #e8e8ed;
              color: #232323;
              border: none;
              width: 98%;
              opacity: 0.8;
            }

            .stepperContainer :global(.deliverHereBtn:hover) {
              opacity: 1;
              transition: 0.3s;
            }

            .stepperContainer :global(.wallet_balance) {
              font-size: 16px;
              // font-weight: 500;
            }

            .stepperContainer :global(.cart_add) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              font-size: 12px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 115%;
            }

            .stepperContainer :global(.cart_checkoutbtn) {
              height: 30px;
              border: 1px solid rgb(14, 14, 255);
              padding: 1px 15px;
              font-size: 12px;
              color: ${THEME_COLOR};
              background: rgb(255, 255, 255) none repeat scroll 0% 0%;
              width: 115%;
            }

            .stepperContainer :global(.Login_checkout) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              font-size: 15px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 100%;
              // font-weight: 500;
            }

            .stepperContainer :global(.nextLogin_checkout) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              font-size: 15px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 80%;
              // font-weight: 500;
            }

            .stepperContainer :global(.checkout_ad) {
              font-size: 13px;
            }

            .stepperContainer :global(.checkout_ad > i) {
              color: ${THEME_COLOR};
            }

            .stepperContainer :global(.Checkout_header) {
              font-size: 14px;
              color: #979797;
            }

            .stepperContainer :global(.creditcard input) {
              position: initial;
              opacity: initial;
              font-size: initial;
            }

            .stepperContainer :global(.creditcard > div > div) {
              width: 430px;
              font-size: initial;
              border: 1px solid #000 !important;
              padding: 0 10px !important;
              margin-bottom: 10px;
              cursor: auto;
            }

            :global(.inactiveSquare) {
              height: 22px;
              width: 22px;
              background: ${GREY_VARIANT_3};
              color: ${WHITE_COLOR};
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 12px;
              border-radius: 8px;

            }

            :global(.stepCustomLable) {
              font-family: ${FONT_FAMILY};
            }
           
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
    userProfileData: state.userProfileData,
    cartData: state.cartData
  };
};

export default connect(mapStateToProps)(withStyles(styles)(CancelOrderStepper));
