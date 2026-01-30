// Main React Components
import React, { Component } from "react";

// Wrapper component
import Wrapper from "../../hoc/wrapper";

// Cropping Module
import Cropper from "cropperjs";

// jsx style component
import _JSXStyle from "styled-jsx/style";

// Imported Components
import ButtonComp from "../../components/button/button";
import {
  BG_LightGREY_COLOR_2,
  GREY_VARIANT_9,
  THEME_COLOR,
  WHITE_COLOR,
} from "../../lib/config";

class ImageCropper extends Component {
  state = {};
  handleCroppingTool = () => {
    const image = document.getElementById("crop_image");

    const cropper = new Cropper(image, 
      this.props.aspectRatioFree ? {
        // aspectRatio: 1,
        zoomOnWheel: false
      } : {
        aspectRatio: 1,
        zoomOnWheel: false
      }
    );   
   
    image.addEventListener("ready", (e) => {
      const result = cropper.getCroppedCanvas({
        maxHeight: 500,
        maxWidth: 500,
      });
      this.setState({
        croppedImg: result.toDataURL(),
      });
    });
    image.addEventListener("cropend", (event) => {
      const result = cropper.getCroppedCanvas({
        maxHeight: 500,
        maxWidth: 500,
      });
      this.setState({
        croppedImg: result.toDataURL(),
      });
    });
  };

  render() {
    return (
      <Wrapper>
        <div className="CroppingDiv">
          <div className="col-12">
            <div className="row m-0 justify-content-center p-3">
              <div className="col-12 p-0">
                <div className="row m-0 align-items-center justify-content-between">
                  <div className="col-6 p-0">
                    <h6 className="heading">Crop the Image</h6>
                  </div>
                  <div className="col-6 p-0">
                    <div className="row m-0 mb-2 align-items-center justify-content-end d-flex">
                      <div className="cancel_btn mr-2">
                        <ButtonComp onClick={this.props.onClose}>
                          Cancel
                        </ButtonComp>
                      </div>
                      <div className="upload_btn ml-2">
                        <ButtonComp
                          onClick={this.props.handleUploadMedia.bind(
                            this,
                            this.state.croppedImg
                          )}
                        >
                          Upload
                        </ButtonComp>
                      </div>
                    </div>
                  </div>
                </div>
                <img
                  id="crop_image"
                  src={this.props.currentImg}
                  alt="Cropping Image"
                  onLoad={this.handleCroppingTool}
                ></img>
              </div>
            </div>
          </div>
        </div>

        <style jsx>
          {`
            :global(.MuiDialog-paperWidthSm) {
              max-width: initial !important;
              position: relative !important;
            }
            .CroppingDiv {
              width: 500px;
              max-height: 100vh;
              position: relative;
              overflow:scroll;
            }
            .CroppingDiv img {
              display: block;
              width: 100%;
              object-fit: contain;
            }
            #crop_image {
              max-width: 41.245vw;
            }
            .heading {
              font-size: 15px;
              margin-bottom: 0.732vw;
              letter-spacing: 0.021vw !important;
            }
            :global(.MuiDialog-paperWidthSm) {
              max-width: initial !important;
              max-height: initial !important;
              position: relative !important;
            }

            :global(.upload_btn button) {
              width: 100%;
              margin: 0;
              text-transform: initial;
              background: ${THEME_COLOR} !important;
              color: ${WHITE_COLOR} !important;
              font-size: 14px;
              border-radius: 0.366vw;
            }

            :global(.upload_btn button:hover) {
              background: ${THEME_COLOR} !important;
              opacity: 1;
            }

            :global(.upload_btn button:focus),
            :global(.upload_btn button:active) {
              background: ${THEME_COLOR} !important;
              outline: none;
            }

            :global(.upload_btn button span) {
              //font-weight: 600;
              letter-spacing: 0.0322vw;
            }

            :global(.cancel_btn button) {
              width: 100%;
              margin: 0;
              text-transform: initial;
              background: ${BG_LightGREY_COLOR_2} !important;
              color: ${GREY_VARIANT_9} !important;
              font-size: 14px;
              border-radius: 0.366vw;
            }

            :global(.cancel_btn button:hover) {
              background: ${BG_LightGREY_COLOR_2} !important;
              opacity: 1;
            }

            :global(.cancel_btn button:focus),
            :global(.cancel_btn button:active) {
              background: ${BG_LightGREY_COLOR_2} !important;
              outline: none;
            }

            :global(.cancel_btn button span) {
              //font-weight: 600;
              letter-spacing: 0.0322vw;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default ImageCropper;
