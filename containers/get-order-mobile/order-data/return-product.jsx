import React from "react";
import _JSXStyle from "styled-jsx/style";
import Image from "../../../components/image/image";
import InputBox from "../../../components/input-box/input-box";
import TextAreaBox from "../../../components/input-box/text-area-input";
import Button from "../../../components/button/button";
import SelectInput from "../../../components/selectInput/selectInput";
import CustomLink from "../../../components/link/link";
import Model from "../../../components/model/model";
import MainDrawer from "../../../components/Drawer/Drawer";
import ActionResponseCheckout from "../../../containers/action-loaders/action-loader-checkout";
import { ACCEPTED } from "../../../fixtures/orders/order-status-codes";
import { ADD_IMG_ICON, BLACK_COLOR, Chevron_PLP_RIght, DISTRIBUTOR_TYPE, FILE_UPLOAD_SIZE, GREY_VARIANT_3, GREY_VARIANT_4, GREY_VARIANT_5, LIGHTGREY_COLOR, New_camera, RIGHTARROW, THEME_COLOR, WHITE_COLOR } from "../../../lib/config";
import { getDistributorData } from "../../../lib/order/store-orders";
import { getUserType } from "../../../lib/user-actions/getUserType";
import { PureTextValidator } from "../../../lib/validation/validation";
import ImageCropper from "../../CroppingTool/ImageCropper";
import { withStyles } from "@material-ui/core/styles";
// moment
import moment from "moment";
import { UploadSingleImg } from "../../../services/products";
import CustomSnackbars from "../../../components/snackbar/snackbar";
import ManageAddress from "../../../pages/return-address";
import { connect } from "react-redux";
import {
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@material-ui/core";
import CircularProgressButton from "../../../components/loader/progress-loader";
import { OrderRetun, returnParaMeter } from "../../../services/join-as-driver";
import ReturnReason from "./return-reason";
import fileUploaderSingle from "../../../lib/file-manager/signle-file-manager";
import fileUploader from "../../../lib/file-manager/file-manager";
import PyfileUploader from "../../../lib/file-manager/py-file-upload";
import CircularUnderLoad from "../../../components/loader/circular-loader";
import Wrapper from "../../../hoc/wrapper";
import videofileUploader from "../../../lib/file-manager/node-file-upload";

const styles = (theme) => ({
  radioRoot: {
    width: "2px !important",
    height: "2px !important",
    margin: "10px",
  },
  checked: {
    color: `${THEME_COLOR} !important`,
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    fontSize: "10px",
    width: "100%",
  },
  formControl: {
    width: "100%",
  },
  labelRoot: {
    padding: "5px 0",
  },
  root: {
    display: "flex",
  },
  formControl: {
    margin: 0,
  },
  group: {
    margin: 0,
  },
  labellabel: {
    margin: 0,
  },
});
class ReturnProduct extends React.Component {
  state = {
    openDrawer: false,
    uploadImage: [],
    uploadVideo:[],
    inputBox: '',
    apiUrlImage: [],
    apiUrlVideo: [],
    SelectedAddress: this.props.OrderData?.deliveryAddress || {},
    reasonData: [],
    selected: true,
  }
  componentDidMount = () => {
    this.handleGetParameter()
  }

  // handleOnchangeInput = (name) => (e) => {
  //   let inputControl = event.target;
  //   let tempsignUpPayload = this.state.inputpayload;
  //   tempsignUpPayload[[name]] = inputControl.value;
  //   this.setState({
  //     inputpayload: tempsignUpPayload,
  //   });
  // };

  handleGetParameter = () => {
    returnParaMeter().then((data) => {
      this.setState({ returnPara: data.data.data, reasonData: data.data.data })
    })
  }

  handleOnlinePyment = (e, type) => {
    this.setState({ SelectedMethod: e.target.value, type: type })
  }

  // Select Reason Module
  handleToggleDrawer = (items) => {
    this.setState({
      openDrawer: !this.state.openDrawer,
      dropDownData: items
    });
  };
  isFileSizeValid = (size) => {
    return size <= FILE_UPLOAD_SIZE;
  };
  handleSelectedAddress = (address) => {
    this.setState({ SelectedAddress: address })
  }
  handleSelect = async () => {
    const { OrderData, cartData } = this.props;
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
      returnType: OrderData.products[0].quantity.value == this.state.selectedQuntity.value ?  1 : 2,
      storeOrderId: OrderData.storeOrderId,
      productOrderId: OrderData?.products[0]?.productOrderId,
      quantity: this.state.selectedQuntity.value,
      reason: this.state.savingReason && this.state.savingReason,
      packageId: OrderData.packageId,
      returnPaymentType: this.state.type,
      pickupAddressId: this.state.SelectedAddress._id,
      reasonData: finalReasonData.length > 0 ? finalReasonData : [],
      // pickupAddress: {
      //   pickupAddressId: this.state.SelectedAddress._id,
      //   addressLine1: this.state.SelectedAddress.addLine1,
      //   addressLine2: this.state.SelectedAddress.addLine2,
      //   addressArea: this.state.SelectedAddress.locality,
      //   city: this.state.SelectedAddress.city,
      //   postCode: this.state.SelectedAddress.pincode,
      //   state: this.state.SelectedAddress.state,
      //   lat: this.state.SelectedAddress.latitude,
      //   long: this.state.SelectedAddress.longitude,
      //   address: this.state.SelectedAddress.addLine1,
      //   cityId: this.state.SelectedAddress.cityId,
      //   cityName: this.state.SelectedAddress.city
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
       window.location.reload();
      }
      
     } catch (error) {
      console.log(error);
     }
  }

  handleProfilePic = (event) => {
    let fileData = event.target.files;

    if (
      fileData &&
      fileData[0] &&
      (fileData[0].type == "image/jpeg" ||
        fileData[0].type == "image/png" ||
        fileData[0].type == "image/jpg")
    ) {
      let reader = new FileReader();
      var imageValue;
      reader.onload = (e) => {
        var output = document.getElementById("profilepic");
        output.style.backgroundImage = `url(${e.target.result})`;
        imageValue = e.target.result;
      };
      reader.readAsDataURL(event.target.files[0]);

      if (this.isFileSizeValid(fileData[0].size)) {
        this.setState({
          profilepic: event.target.files,
          actualProfile: imageValue,
          fileErr: null,
          isDocValid: true,
          showButton: true,
        });
      } else {
        this.setState(
          {
            fileErr: "File size should be less than 1MB!",
            isDocValid: false,
          },
          () => {
            this.clearError();
          }
        );
      }
    } else {
      this.setState(
        {
          fileErr: "File format is invalid!",
          isDocValid: false,
        },
        () => {
          this.clearError();
        }
      );
    }
  };

  // Upload files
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
          file: e.target.files,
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
    valueArry.push(obj)
    this.setState({ reasonData: valueArry })
  }
  handleUploadReasonData = () => {
    let valueArry = [...this.state.reasonData]
    const obj = {
      attributeId: this.state.dropDownData?._id,
      attributeType: this.state.dropDownData?.attributeType,
      data: [this.state.savingReason],
    }
    valueArry.push(obj);
    this.setState({ reasonData: valueArry }, () => {

    })
  }
  handleOpenAddress = () => {
    this.setState({ openAddress: true })
  }
  handleCloseAddress = () => {
    this.setState({ openAddress: false })
  }
  SavingReturnReason = (items, data) => {
    this.setState({ savingReason: data }, () => {
      let valueArry = [...this.state.reasonData]
      const itemsField = valueArry.find((data) => data._id === items?._id);
      itemsField.data = [data];
      this.setState({ selectedReason: data, reasonData: valueArry });
    })
    // this.onReasonSelect(items, data);
  }

  onReasonSelect = (items) => (event) => {
    if(items.attributeType == 6){
      let valueArry = [...this.state.reasonData]
      const itemsField = valueArry.find((data) => data._id === items?._id);
      itemsField.data = !event ? [] : [...event.reduce((pV,cV)=>[...pV, cV.title],[])];
      this.setState({ selectedMultiReason: event, reasonData: valueArry });
    } else {
      let valueArry = [...this.state.reasonData]
      const itemsField = valueArry.find((data) => data._id === items?._id);
      itemsField.data = [event];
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

  onChangeQuantity = (e) => {
    this.setState({ selectedQuntity: e });
  }

  handleResponseActions = () => {
    this.ActionLoader.dialogClose();
    window.location.reload()
  };

  handleSelectQuntity = (data) => {
    let arry = data.quantity && data.quantity.value && Array.from(Array(data.quantity.value).keys(), n => n + 1);
    const quntityOptionPaylods = arry && arry.map((quntity) => (
      {
        value: quntity,
        label: `Quntity ${quntity}`,
        title: quntity,
      }
    ));
    return (
        <SelectInput
          placeholder="Select Quantity"
          options={quntityOptionPaylods}
          value={this.state.selectedQuntity}
          onChange={this.onChangeQuantity}
        />
    )
  }

  handleErrResponseActions = () => {
    this.ActionLoader.dialogClose();
  };

  handleReturnUi = (items) => {
    const { inputReasonField, TextBoxComments, selectedMultiReason } = this.state;
    if (items.attributeType == 5) {
      return (
        <>
          <div className="col-12">
            <div
              className="CancelReason_input position-relative"
              onClick={() => this.handleToggleDrawer(items)}
            >
              <img
                src={Chevron_PLP_RIght}
                width="15px"
                className="cancle_product"
                alt=""
              />
              <p>
                {this.state.savingReason ?
                  (
                    this.state.savingReason
                  ) : (
                    <span>Select Reason</span>
                  )}
              </p>
            </div>
          </div>
        </>
      )
    } else if (items.attributeType == 1) {
      return (
        <div className="row m-0 mt-3" style={{ width: "100%" }}>
          <div className="col-12">
            <p className="label">
              Upload Logo
            </p>
            <div className="col-12 p-0">
              <div className="row m-0">
                <div className="new_logo">
                  <label for="logofiles" className="upload_file">
                    <img src={New_camera} alt=""></img>
                    {/* <span>Upload Image</span> */}
                    <input
                      id="logofiles"
                      type="file"
                      name="logoImgs"
                      onChange={(e) => this.handleFile(e, items)}
                      style={{ display: "none" }}
                    // accept="image/.jpeg, .png, .jpg"
                    />
                  </label>
                </div>
                <div className="">
                  {this.state.uploadImage && this.state.uploadImage.length > 0 ?
                    this.state.uploadImage.map((items) => {
                      return (
                        <img src={items.url} width="80px" height={"80px"} style={{ margin: "10px", objectFit: "cover", borderRadius: "8px" }} alt=""/>
                      )
                    })
                    : ""}
                </div>
              </div>
            </div>

          </div>
        </div>
      )
    } else if (items.attributeType == 2) {
      return (
        <>
          <div className="row align-items-start mb-3 w-100 mx-0">
            <div className="col-12">
              <p className="reasonTitle">{items?.attributeName} <span className="RedClr">{items?.mandatory ? "*" : ""}</span></p>
            </div>

            <div className="col-12">
               <InputBox
                  type="text"
                  className="TextInputBox"
                  value={inputReasonField}
                  name="Text-field"
                  placeholder="Enter Text"
                  onChange={this.handleinputBox(items)}
                />
            </div>
          </div>

        </>

      )
    } else if (items.attributeType == 3) {
      return (
        <>
          <div className="row align-items-start mb-3 w-100 mx-0">
            <div className="col-12">
              <p className="reasonTitle">{items?.attributeName} <span className="RedClr">{items?.mandatory ? "*" : ""}</span></p>
            </div>

            <div className="col-12">
              <TextAreaBox
                rows="5"
                placeholder={"Enter your opinion. "}
                value={TextBoxComments}
                className="cancel-comment-box"
                onChange={this.handleTextComments(items)}
              />
            </div>
          </div>

        </>

      )
    } else if (items.attributeType == 4) {
      return (
        <>
          <div className="row w-100 align-items-start mb-3 mx-0">
            {/* <div className="col-5">
              <p className="reasonTitle">{items?.attributeName} <span className="RedClr">{items?.mandatory ? "*" : ""}</span></p>
            </div>

            <div className="col-7">
            <div className="row m-0">
            { this.state.uploadVideo &&  this.state.uploadVideo.length === 0 && 
              <div className="new_logo">
              <label for="file" className="upload_file">
                <img src={New_camera}></img>
                <input
                  id="file"
                  type="file"
                  name="file"
                  onChange={(e) => this.handleVideoFile(e, items)}
                  style={{ display: "none" }}
                  accept="video/*"
                  multiple={false}
                />
              </label>
            </div>
            }
             
              <div className="">
                {this.state.uploadVideo && this.state.uploadVideo.length > 0 ?
                  this.state.uploadVideo.map((items) => {
                    return (
                      <video src={items.url}  width="100%" height="200px" controls/>
                      )
                  })
                  : ""}
              </div>
            </div>
          </div> */}

          </div>

        </>

      )
    } else if (items.attributeType == 6) {
      const reasonOptionPaylods = items && items.dropDownValue && items.dropDownValue.map((reasonData) => (
        {
          value: reasonData.title,
          label: reasonData.title,
          iconMobile: reasonData.iconMobile,
          iconWeb: reasonData.iconWeb,
          title: reasonData.title,
        }
      ));
      return (
        <>
          <div className="row align-items-start w-100 mb-3 mx-0">
            <div className="col-12">
              <p className="reasonTitle">{items?.attributeName} <span className="RedClr">{items?.mandatory ? "*" : ""}</span></p>
            </div>

            <div className="col-12">
              <SelectInput
                isMultiSelectStyle={true}
                placeholder="Select Reason for Return"
                options={reasonOptionPaylods}
                value={selectedMultiReason}
                isMulti
                onChange={this.onReasonSelect(items)}
              />
            </div>
          </div>
        </>
      )
    }
  }

  render() {
    const { OrderData, splitProduct, cartData, classes } = this.props;
    const { logoImgs } = this.state;
    return (
      <>
        <div className="detail_container">
          {/* Header Sections */}
          <div className="col-12 py-3 border-bottom sticky-filter-header">
            <div className="row filterContainer align-items-center pr-0 mx-0">
              <div className="col-3 pl-0 text-left">
                <a>
                  <Image
                    src={RIGHTARROW}
                    onClick={this.props.onClose}
                    className="filterIcons"
                    style={{ height: "13px" }}
                    priority
                  />
                </a>
              </div>
              <div className="col-6 text-center pl-0 pr-0">
                <h6 className="title m-0">
                  Return Product
                </h6>
              </div>
              <div className="col-3 text-right pr-0"></div>
            </div>
          </div>
          {OrderData && OrderData.products
            ? OrderData.products.map((data, index) => (
              <div>
                <CustomLink
                  href={`/product/${data.name.replace(
                    /\//g,
                    "-"
                  )}?pid=${data.productId}&cpid=${data.centralProductId
                    }`}
                  as={
                    `/product/${data.name.replace(/\//g, "-")}?pid=${data.productId
                      }`
                      .replace(/%20/g, "")
                      .replace(/,/g, "")
                      .replace(/ /g, "-") +
                    `&cpid=${data.centralProductId}`
                  }
                >
                  <div className="box_card" key={index}>


                    {/* Product Data Module */}
                    <div className="py-3 col-12 border-bottom">
                      <div className="m-0 row">
                        <div className="p-0 text-center col-2">
                          <Image
                            src={
                              data && data.images
                                ? data.images.medium ||
                                data.images.large ||
                                data.images.extraLarge ||
                                data.images.small
                                : ""
                            }
                            style={{
                              width: "auto",
                              height: "92px",
                              maxWidth: "100%",
                              maxHeight: "100%",
                              objectFit: "contain",
                            }}
                            alt={
                              data &&
                              data.images &&
                              data.images.altText
                            }
                            priority
                          />
                        </div>
                        <div className="pr-0 col-10">
                          <p className="m-0 brand_name">
                            {data && data.brandName}
                          </p>
                          <p className="m-0 innerpro_name">
                            {data && data.name}
                          </p>

                          {/* Size && Color Module */}
                          <div className="d-flex">
                            {data.attributes &&
                              data.attributes.map(
                                (attrData, attrIndex) =>
                                  attrData.value &&
                                    (attrData.value.length > 0 ||
                                      attrData.value > 0) ? (
                                    <p className="cartProductAttrs pr-2">
                                      <span className="font-weight-bold">
                                        {attrData.attrname}
                                      </span>
                                      : <span>{attrData.value}</span>{" "}
                                    </p>
                                  ) : (
                                    ""
                                  )
                              )}
                          </div>
                          <p className="m-0 store_name">
                            Sold by : <span style={{ color: THEME_COLOR }}> {this.props.selectedStoreName}</span>
                          </p>
                          <p className="m-0 variants">
                            <span>
                              {data.quantity &&
                                data.quantity.value}{" "}
                              {data.quantity &&
                                data.quantity.unit}{" "}
                              * {data.accounting &&
                                data.accounting.currencySymbol}
                              {data.accounting &&
                                data.accounting.finalTotal}
                            </span>
                          </p>

                          {/* Cartonn // Quantitlty Module */}
                          {getUserType() == DISTRIBUTOR_TYPE
                            ? getDistributorData(
                              data.quantity,
                              data.accounting,
                              data.packaging
                            )
                            : ""}
                        </div>
                      </div>
                    </div>
                  </div>
                </CustomLink>

                <div className="col-12 py-3 border-bottom">
                  <div className="quentity_module pb-1">
                    <div className="header_module">
                      Select Quantity To Return
                    </div>
                    {this.handleSelectQuntity(data)}

                  </div>
                </div>
              </div>
            ))
            : ""}
          <div className="col-12 CancelReason_Sec border-bottom">
            <div className="row align-items-center">
              <div className="col-12 p-0 py-3">
                <h6 className="secHeading">Reason For Return</h6>
                <form>
                  <div className="m-0 row">
                    {this.state.returnPara && this.state.returnPara.length > 0 ? (
                      <Wrapper>
                        {this.state.returnPara && this.state.returnPara.map((data, index) => {
                          return (
                            this.handleReturnUi(data)
                          )
                        })}
                      </Wrapper>
                    ) : (
                      <Wrapper>
                        <div className="w-100 text-center">
                          <CircularUnderLoad
                            loaderStyle={{ color: THEME_COLOR }}
                            thickness={3}
                          />
                        </div>
                      </Wrapper>
                    )}


                    {/* <div className="pt-2 col-12">
                      <InputBox
                        type="text"
                        className="refund_dec"
                        placeholder="Comments (Optional)"
                        name="comments"
                        onChange={this.handleOnchangeInput("comments")}
                        onKeyPress={PureTextValidator}
                        autocomplete="off"
                      ></InputBox>
                    </div> */}
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="col-12 py-4 border-bottom">
            <div className="quentity_module">
              <div className="d-flex justify-content-between align-items-center">
                <div className="header_module">
                  Pickup Address
                </div>
                <div className="" style={{ color: THEME_COLOR, fontWeight: "600" }} onClick={this.handleOpenAddress}>
                  Change
                </div>
              </div>

              <div className="address_module mt-3">
                <div className="main_wrapper">
                  <div className="d-flex">
                    <p className="m-0 name_wrapper">
                      {this.state.SelectedAddress.name}
                    </p>
                    <p className="m-0 tag_wrapper"> {this.state.SelectedAddress.taggedAs}</p>
                  </div>
                  <div className="address pt-2">
                    {this.state.SelectedAddress.addLine1}, {this.state.SelectedAddress.city}, {this.state.SelectedAddress.state}, {this.state.SelectedAddress.country} - {this.state.SelectedAddress.pincode}
                  </div>
                  <div className="phone_number pt-2">
                    {this.state.SelectedAddress.countryCode || this.state.SelectedAddress.mobileNumberCode} {this.state.SelectedAddress.phone || this.state.SelectedAddress.mobileNumber}
                  </div>
                </div>
              </div>

            </div>
          </div>
          <div className="col-12 pt-4 border-bottom" style={{ paddingBottom: "90px" }}>
            <div className="header_module">
              Return Action
            </div>
            <p className="m-0" style={{ color: "#646464" }}>
              For cash orders your refund will be transferred to your meolaa wallet.
            </p>
            <div className="pt-2">
            {OrderData?.paymentType !== 2 ? (
              <>
                <FormControl className="col signup_country">
                  <RadioGroup
                    name="cod"
                    className={classes.group}
                    onClick={() => this.setState({selected: false})}
                    onChange={(e) => this.handleOnlinePyment(e, 1)}
                    value={this.state.SelectedMethod}
                  >
                    <FormControlLabel
                      value={"Original Payment Mode"}
                      control={
                        <Radio
                          checked={this.state.type == 1}
                        />
                      }
                      label={"Original Payment Mode"}
                      labelPlacement="end"
                      className={classes.labellabel}

                    />
                  </RadioGroup>
                </FormControl>
                <div className="col-12 pl-4 pr-0  payment_borderbottom">
                  <p className="m-0 px-3 py-1 wallet_amount">
                    Refund will be transferred to your original payment mode within 9 days after pick up is completed
                  </p>
                </div>
              </>
            ) : ""}
            </div>
            <div className="">
              <FormControl className="col signup_country">
                <RadioGroup
                  name="wallte"
                  className={classes.group}
                  onClick={() => this.setState({selected: true})}
                  onChange={(e) => this.handleOnlinePyment(e, 2)}
                  value={this.state.SelectedMethod}
                >
                  <FormControlLabel
                    value={"Wallet"}
                    control={
                      <Radio
                      checked={this.state.type == 2}
                      />
                    }
                    label={"Wallet"}
                    labelPlacement="end"
                    className={classes.labellabel}

                  />
                </RadioGroup>
              </FormControl>
              <div className="col-12 pl-4 pr-0  payment_borderbottom">
                <p className="m-0 px-3 py-1 wallet_amount">
                  Refund will be transferred to your original payment mode within 9 days after pick up is completed
                </p>

              </div>
            </div>
          </div>
        </div>
        <div className="col-12 py-2 save_newaddress">
          <CircularProgressButton
            buttonText={"REQUEST RETURN"}
            onClick={this.handleSelect}
            loading={this.state.addressLoading}
            disabled={this.state.selectedQuntity && this.state.savingReason && this.state.type && this.state.uploadImage && this.state.uploadImage.length > 0 ? false : true}
            type={"submit"}
          />
        </div>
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
        <MainDrawer open={this.state.openAddress} onClose={this.handleCloseAddress}>
          <ManageAddress
            onClose={this.handleCloseAddress}
            handleSelectedAddress={this.handleSelectedAddress}
          />
        </MainDrawer>
        <MainDrawer open={this.state.openDrawer} onClose={this.handleToggleDrawer}>
          <ReturnReason
            dropDownData={this.state.dropDownData}
            onClose={this.handleToggleDrawer}
            SavingReturnReason={this.SavingReturnReason}
            savingReason={this.state.savingReason}
          />
        </MainDrawer>
        <style jsx>
          {`         
                     .address{
                      font-size: 14px;
                      color: #808080;
                     }
                     .detail_container {
                        width: 100vw;
                        height: 100vh;
                      }
                      .secHeading {
                        font-size: 16px;
                        //font-weight: 600;
                        padding: 10px 15px;
                        text-align: left;
                      }
                      :global(.save_newaddress) {
                        position: fixed;
                        bottom: 0;
                        left: 0;
                        padding: 5px 15px;
                        background: #fff;
                      }
          
                      :global(.save_newaddress > div > div button) {
                        width: 100%;
                        height: 45px;
                        box-shadow: none;
                        //font-weight: 700;
                      }
                      .name_wrapper{
                        font-size: 13px;
                        //font-weight: 700;
                      }
                      :global(.refund_dec) {
                        font-size: 13px;
                        border-bottom: 1px solid #ddd !important;
                        border: none;
                        width: 100%;  
                        padding-bottom: 10px;      
                      }
                      .tag_wrapper{
                        background: #F4F4F4;
                        font-size: 12px;
                        padding: 0px 10px;
                        margin-left: 10px !important;
                        border-radius: 4px;
                      }
                      :global(.label){
                        color:#D5D5D5;
                      }
                      .main_wrapper{
                        border: 1px solid #B6B8CE;
                        border-radius: 8px;
                        padding: 10px;
                      }
                      .bottomEditIcon {
                        position: absolute;
                        bottom: -5px;
                        right: -22px;
                        width: 28px;
                        height: 28px;
                        margin: 0;
                      }
          
                      .banner_file img {
                        width: 100px;
                        height: 90px;
                        object-fit: cover;
                        box-shadow: 0px 3px 6px #00000012;
                        border-radius: 6px;
                        margin: 10px 0;
                        position: relative;
                      }
                      :global(.MuiRadio-colorSecondary.Mui-checked){
                        color:${THEME_COLOR} !important;
                      }
                      .bottomEditIcon img {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        box-shadow: none;
                        margin: 0;
                        border-radius: 0;
                        cursor: pointer;
                      }
                      :global(.upload_file) {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        height: 82px;
                        margin: 10px 0;
                        flex-direction: column;
                        cursor: pointer;
                        background: #f8f8f8;
                        border-radius: 6px;
                        width:80px;
                        height:80px;
                       
                      }
          
                      :global(.upload_file img) {
                        width: 30px;
                      }
          
                      :global(.upload_file span) {
                        color: #999999;
                        font-size: 10px;
                        margin-top: 10px;
                      }
                      :gobal(.refund_dec:focus) {
                          outline: none;            
                      }
                      .cancel_btn {
                        color: #fc0b1e;
                        font-size: 16px;
                        // font-weight: 500;
                      }
                      .header_module{
                        font-size: 15px;
                        //font-weight: 700;
                      }
                      .reorder_btn {
                        color: ${THEME_COLOR};
                        font-size: 16px;
                        // font-weight: 500;
                      }
      
                      .box_card {
                        padding-top: 60px;
                      }
      
                      .border_dotted {
                        border-bottom: 1px dotted #000;
                      }
                      
                      .CancelReason_Sec,
                      .Refund_Sec {
                        background: ${WHITE_COLOR};
                        margin: 5px 0;
                      }
      
                      .pImg_Sec img {
                        width: 100%;
                        object-fit: contain;
                        margin: 0 auto;
                      }
      
                      :global(.cancle_product) {
                        position: absolute;
                        right: 0;
                        font-size: 11px;
                      }
      
                      .p_name {
                        font-size: 15px;
                        margin: 0;
                        //font-weight: 600;
                      }
      
                      .roundSeperator {
                        height: 8px;
                        width: 8px;
                        background: ${GREY_VARIANT_5};
                        display: inline-block;
                        border-radius: 50%;
                        margin: 0px 5px;
                      }
      
                      :global(.CancelReason_input p) {
                        font-size: 13px;
                        color: ${BLACK_COLOR};
                        border-bottom: 1px solid ${LIGHTGREY_COLOR} !important;
                        padding-bottom: 10px;
                        padding-right: 11px;
                      }
      
                      :global(.CancelReason_input p span) {
                        color: ${LIGHTGREY_COLOR};
                      }
      
                      .product_cancel {
                        color: red !important;
                      }
      
                      .box_icon {
                        font-size: 17px;
                        color: red;
                      }
      
                      .box_title {
                        font-size: 17px;
                      }
      
                      .innerpro_name {
                        font-size: 14px;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                        width: 95%;
                        font-weight :600;

                      }
                      .brand_name{
                        color: #4D4D4D;
                        text-transform: uppercase;
                        //font-weight: 600;
                      }
                      .address_title {
                        //font-weight: 600 !important;
                        font-size: 15px;
                        color: #000000;
                      }
      
                      .ratingSecproduct :global(span) {
                        font-size: 30px;
                        color: #dfdfdf;
                        margin-right: 5px;
                        color: green;
                      }
      
                      .user_review {
                        font-size: 14px;
                        color: #393d7f;
                      }
      
                      .order_tracking h6 {
                        font-size: 14px;
                      }
                      .return_product{
                        font-size: 15px;
                        //font-weight: 700;
                      }
                      .order_tracking p {
                        font-size: 13px;
                      }
      
                      .roundSeperator {
                        height: 8px;
                        width: 8px;
                        background: ${GREY_VARIANT_5};
                        display: inline-block;
                        border-radius: 50%;
                        margin: 0px 5px;
                      }
      
                      .selected-order-phoneNumber {
                        font-size: 13px;
                        font-weight: 400;
                        font-family: "Poppins";
                        color: #0000ff;
                      }
      
                      .productCurrentStatus {
                        font-size: 13px;
                        text-transform: uppercase;
                        // font-weight: 500;
                        text-align: left;
                        color: purple;
                      }
      
                      .productCurrentStatuscancle {
                        font-size: 13px;
                        
                        //font-weight: 600;
                        text-align: left;
                        color: ${THEME_COLOR};
                      }
      
                      .productCurrentStatussuccess {
                        font-size: 13px;
                        text-transform: uppercase;
                        // font-weight: 500;
                        text-align: left;
                        color: green;
                      }
      
                      .pro_id,
                      .variants,
                      .cartProductAttrs {
                        color: #000;
                        font-size: 12px;
                      }
      
                      .user_name {
                        font-size: 14px;
                        // font-weight: 500;
                      }
      
                      .user_address {
                        font-size: 13px;
                        color: #000;
                      }
      
                      .orderaction {
                        color: ${THEME_COLOR} !important;
                        font-size: 16px;
                      }
      
                      .innerpro_size {
                        font-size: 11px;
                        color: #707070;
                      }
      
                     
                      .address_title {
                        // font-weight: 500;
                      }
      
                      .roundSeperator {
                        height: 8px;
                        width: 8px;
                        background: ${GREY_VARIANT_5};
                        display: inline-block;
                        border-radius: 50%;
                        margin: 0px 5px;
                      }
      
                      .discount_price {
                        font-size: 13px;
                        color: green;
                      }
                      .return_module{
                        background: #F7F8FF;
                        border-radius: 8px;
                        padding: 10px 7px;
                        margin-top: 14px;
                      }
                      .cart_Total p {
                        font-size: 13px;
                        font-weight: 400;
                        color: rgb(0, 0, 0);
                      }
      
                      .cancel_order {
                        margin-bottom: 30px;
                        border-top: 0.5px solid #f0f0f1 !important;
                        padding-top: 10px;
                      }
      
                      .cancel_order:focus {
                        outline: none;
                      }
      
                      .cart_pricing p {
                        font-size: 13px;
                        font-weight: 400;
                        color: #000;
                      }
      
                      .border {
                        border: 0.5px solid #f0f0f1 !important;
                      }
      
                      .store_name {
                        font-size: 13px;
                        color: rgb(0, 0, 0);
                        font-weight: normal;
                        text-transform: capitalize;
                      }
      
                      .reorder {
                        font-size: 12px;
                        padding: 5px 0;
                        border: none;
                      }
      
                      .sticky-filter-header {
                        position: fixed;
                        z-index: 999;
                        background: #fff;
                        width: 100vw;
                        top: 0;
                      }
      
                      :global(.reorder button) {
                        border: none;
                        background: none;
                      }
      
                      :global(.reorder button:focus) {
                        outline: none;
                      }
      
                      .store_id {
                        font-size: 11px;
                        color: rgb(112, 112, 112);
                      }
      
                      .youSavedAmount {
                        color: green !important;
                      }
      
                      .user_name {
                        font-size: 14px;
                        // font-weight: 500;
                      }
      
                      .border_line {
                        border-bottom: 1px dotted rgb(222, 226, 230);
                        padding-bottom: 10px !important;
                      }
      
                      .border_dotted {
                        border-bottom: 1px dotted rgb(222, 226, 230);
                      }
      
                      .border_top {
                        border-top: 1px dotted rgb(222, 226, 230);
                      }
      
                      .border_both {
                        border-bottom: 1px dotted rgb(222, 226, 230);
                        border-top: 1px dotted rgb(222, 226, 230);
                      }
      
                      .product_price .discountedPrice {
                        color: ${GREY_VARIANT_3};
                        text-decoration: line-through;
                        font-size: 13px;
                        // font-weight: 500;
                        color: #999 !important;
                      }
      
                      .along_header {
                        font-size: 14px;
                        padding: 10px 0 10px 15px;
                      }
      
                      .product_price .finalPrice {
                        font-size: 14px;
                        // font-weight: 500;
                      }
      
                      .mainstore_total {
                        font-size: 15px;
                      }
      
                      .mainstore_total span {
                        //font-weight: 600;
                      }
      
                      .prow:hover {
                        cursor: pointer;
                      }
      
                      .productdetails p:nth-child(1) {
                        font-size: 0.922vw;
                        font-weight: normal;
                        margin-bottom: 5px !important;
                      }
      
                      .productdetails p:nth-child(2) {
                        font-size: 12px;
                        font-weight: inherit;
                      }
      
                      .productdetails p:nth-child(3) {
                        font-size: 11px;
                        color: #7a7a7a;
                        font-weight: inherit;
                      }
      
                      .productdetails p:nth-child(4) {
                        font-size: 12px;
                        color: #000000;
                        font-weight: inherit;
                      }
      
                      .prodName {
                        font-size: 13px !important;
                        font-weight: 500 !important;
                      }
      
                      .variants {
                        font-size: 11px !important;
                        text-transform: capitalize;
                      }
      
                      .pidText {
                        font-size: 11px !important;
                      }
      
                      .productdetailprice p:nth-child(1) {
                        // font-weight: 500;
                        font-size: 1.053vw;
                      }
      
                      .productdetailprice p:nth-child(2) {
                        // font-weight: 500;
                        font-size: 12px;
                        text-decoration: line-through;
                        color: #999;
                      }
      
                      .orderAction {
                        font-size: 12px;
                        padding: 5px 10px;
                        border: 1px solid #e8e8e8;
                        border-radius: 3px;
                      }
      
                      .orderAction.orderCancelBtn {
                        color: ${GREY_VARIANT_3};
                      }
      
                      .cartProductAttrs {
                        margin: 0;
                        font-size: 12px !important;
                        text-transform: capitalize;
                        color: #000;
                      }
      
                      .order_dec {
                        // color: rgb(151, 151, 151);
                        font-size: 13px;
                      }
      
                      .price_module {
                        background: ${WHITE_COLOR};
                        // background: #f8f8f8;
                      }

                      
                      :global(.TextInputBox){
                        width: 100%;
                        border-radius: 22px;
                        outline: none;
                        border: 1px solid #d0d0d0;
                        padding: 8px;
                      }
                      :global(.cancel-comment-box:focus) {
                        outline: none !important;
                      }
                      :global(.cancel-comment-box) {
                        border: 1px solid ${GREY_VARIANT_4};
                        width: 100%;
                        font-size: 12px;
                        padding: 10px 12px;
                        border-radius: 15px;
                        color: #919191;
                      }
                    `}
        </style>
      </>
    )
  }
}
// export default ReturnProduct;

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    myCart: state.myCart,
    cartData: state.cartData,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(ReturnProduct));