import React, { useState } from "react";
import _JSXStyle from "styled-jsx/style";

import {
  GREY_VARIANT_4,
  THEME_COLOR,
  WHITE_COLOR,
  GREY_VARIANT_3,
  New_camera
} from "../../lib/config";
import Wrapper from "../../hoc/wrapper";

import TextAreaBox from "../../components/input-box/text-area-input";
import Button from "../../components/button/button";
import SelectInput from "../../components/selectInput/selectInput";
import { RefundSection } from "./pick-address";
import InputBox from "../../components/input-box/input-box";
import CircularUnderLoad from "../../components/loader/circular-loader";

export const ReasonSelection = props => {
  const {
    returnPara,
    onReasonSelect,
    handleNext,
    handleComments,
    TextBoxComments,
    handleTextComments,
    selectedReason,
    selectedMultiReason,
    handleCancelOrder,
    selectedItemToCancel,
    inputReasonField,
    comment,
    handleinputBox
  } = props;

  // Change Langu Module

  let Quentity = selectedItemToCancel && selectedItemToCancel.quantity ? selectedItemToCancel && selectedItemToCancel.quantity.value : ""
  var array = Quentity ? Array.from(Array(Quentity).keys(), n => n + 1) : [];

  const handleReturnUi = (items) => {
    if (items.attributeType == 5) {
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
          <div className="row align-items-start mb-3">
            <div className="col-5">
              <p className="reasonTitle">{items?.attributeName} <span className="RedClr">{items?.mandatory ? "*" : ""}</span></p>
            </div>

            <div className="col-7">
              <SelectInput
                personalInfo="true"
                placeholder="Select Reason for Return"
                options={reasonOptionPaylods}
                value={selectedReason}
                onChange={onReasonSelect(items)}
              />

              {/* <select className="browser-default custom-select reason-dd" aria-label="Default select example" onChange={onReasonSelect}>
                <option value={null} selected disabled>
                  {selectedReason || "Reason for Return"}
                </option>
                {items &&
                  items.dropDownValue &&
                  items.dropDownValue.map(reason => (
                    <option value={reason.title}>{reason.title}</option>
                  ))}
              </select> */}
            </div>
          </div>

        </>

      )
    } else if (items.attributeType == 1) {
      return (
        <div className="row align-items-start mb-3">
          <div className="col-5">
            <p className="reasonTitle">{items?.attributeName} <span className="RedClr">{items?.mandatory ? "*" : ""}</span></p>
          </div>

          <div className="col-7">
            <div className="row m-0">
              <div className="new_logo">
                <label for="logofiles" className="upload_file">
                  <img src={New_camera} alt=""></img>
                  {/* <span>Upload Image</span> */}
                  <input
                    id="logofiles"
                    type="file"
                    name="logoImgs"
                    onChange={(e) => props.handleFile(e, items)}
                    style={{ display: "none" }}
                  // accept="image/.jpeg, .png, .jpg"
                  />
                </label>
              </div>
              <div className="">
                {props.uploadImage && props.uploadImage.length > 0 ?
                  props.uploadImage.map((items) => {
                    return (
                      <img src={items.url} width="80px" height={"80px"} style={{ margin: "10px", objectFit: "cover", borderRadius: "8px" }} alt=""/>
                    )
                  })
                  : ""}
              </div>
            </div>
          </div>
        </div>
      )
    } else if (items.attributeType == 2) {
      return (
        <>
          <div className="row align-items-start mb-3">
            <div className="col-5">
              <p className="reasonTitle">{items?.attributeName} <span className="RedClr">{items?.mandatory ? "*" : ""}</span></p>
            </div>

            <div className="col-7">
               <InputBox
                  type="text"
                  className="TextInputBox"
                  value={inputReasonField}
                  name="Text-field"
                  placeholder="Enter Text"
                  onChange={handleinputBox(items)}
                />
            </div>
          </div>

        </>

      )
    } else if (items.attributeType == 3) {
      return (
        <>
          <div className="row align-items-start mb-3">
            <div className="col-5">
              <p className="reasonTitle">{items?.attributeName} <span className="RedClr">{items?.mandatory ? "*" : ""}</span></p>
            </div>

            <div className="col-7">
              <TextAreaBox
                rows="5"
                placeholder={"Enter your opinion. "}
                value={TextBoxComments}
                className="cancel-comment-box"
                onChange={handleTextComments(items)}
              />
            </div>
          </div>

        </>

      )
    } else if (items.attributeType == 4) {
      return (
        <>
          <div className="row align-items-start mb-3">
            {/* <div className="col-5">
              <p className="reasonTitle">{items?.attributeName} <span className="RedClr">{items?.mandatory ? "*" : ""}</span></p>
            </div>

            <div className="col-7">
            <div className="row m-0">
            { props.uploadVideo &&  props.uploadVideo.length === 0 && 
              <div className="new_logo">
              <label for="file" className="upload_file">
                <img src={New_camera}></img>
                <input
                  id="file"
                  type="file"
                  name="file"
                  onChange={(e) => props.handleVideoFile(e, items)}
                  style={{ display: "none" }}
                  accept="video/*"
                  multiple={false}
                />
              </label>
            </div>
            }
             
              <div className="">
                {props.uploadVideo && props.uploadVideo.length > 0 ?
                  props.uploadVideo.map((items) => {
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
          <div className="row align-items-start mb-3">
            <div className="col-5">
              <p className="reasonTitle">{items?.attributeName} <span className="RedClr">{items?.mandatory ? "*" : ""}</span></p>
            </div>

            <div className="col-7">
              <SelectInput
                isMultiSelectStyle={true}
                placeholder="Select Reason for Return"
                options={reasonOptionPaylods}
                value={selectedMultiReason}
                isMulti
                onChange={onReasonSelect(items)}
              />
            </div>
          </div>

        </>

      )
    }

  }
  return (
    <Wrapper>
      <div>
        <div className="row py-4 pl-1">
          <div className="col-12 px-4">

            <div className="row align-items-start mb-3">
              <div className="col-5">
                <p className="reasonTitle">Select Quantity To Return  <span className="RedClr">*</span></p>
              </div>

              <div className="col-7">

                <select className="browser-default custom-select reason-dd" aria-label="Default select example" onChange={props.onChangeQuantity}>
                  <option value={null} selected disabled>
                  Select Quantity
                  </option>
                  {array &&
                      array.map(reason => (
                      <option value={reason}>{reason} {" "} {selectedItemToCancel.quantity.unit}</option>
                    ))}
                </select>

              </div>
            </div>

            {/* <div className="row align-items-start mb-3">
              <div className="col-5">
                <p className="reasonTitle">Comments</p>
              </div>

              <div className="col">
                <TextAreaBox
                  rows="5"
                  placeholder={"e.g.  Product was not good. "}
                  className="cancel-comment-box"
                  onChange={handleComments}
                  value={comment}
                />
              </div>
            </div> */}

            {returnPara && returnPara.length > 0 ? (
              <Wrapper>
                {returnPara && returnPara.map((data, index) => {
                  return (
                    handleReturnUi(data)
                  )
                })}
              </Wrapper>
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

            <div className="row align-items-start mb-3">

              <div className="col-5"></div>

              <div className="col text-right">
                {props.selectedQuntity && selectedReason && props.uploadImage && props.uploadImage.length > 0 ? (
                  <Button onClick={handleNext} className="continue">
                    Continue
                  </Button>
                ) : (
                  <Button
                    onClick={handleNext}
                    className="disabled-btn"
                    disabled
                  >
                    Continue
                  </Button>
                )}
                {/* <RefundSection  handleCancelOrder={props.handleCancelOrder}  /> */}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        :global(.reasonTitle) {
          font-size: 14px;
          margin: 0;
        }

        :global(.reason-dd) {
          padding: 4px 15px;
          font-size: 11px;
          min-width: 100px;
          border: 1px solid ${GREY_VARIANT_4};
          border-radius: 24px;
          width: 100%;
          max-width: 100%;
          height: 40px;
          color: #919191;
        }
        :global(.RedClr){
          color: red;
          font-size: 0.805vw;
          margin: 0px;
          //font-family: sans-serif;
        }
        :global(.reason-dd:focus) {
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

        :global(.TextInputBox){
          width: 100%;
          border-radius: 22px;
          outline: none;
          border: 1px solid gray;
          padding: 8px;
        }

        :global(.upload_file img) {
          width: 30px;
        }

        :global(.upload_file span) {
          color: #999999;
          font-size: 10px;
          margin-top: 10px;
        }
        :global(.cancel-comment-box:focus) {
          outline: none !important;
        }

        :global(.continue) {
          background: ${THEME_COLOR};
          color: ${WHITE_COLOR};
          border: none;
          padding: 6px 16px;
          border-radius: 17px;
          font-size: 12px;
        }

        :global(.disabled-btn) {
          background: ${GREY_VARIANT_3};
          color: ${WHITE_COLOR};
          border: none;
          padding: 6px 16px;
          border-radius: 17px;
          font-size: 12px;
        }
      `}</style>
    </Wrapper>
  );
};
