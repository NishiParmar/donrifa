import React from "react";
import _JSXStyle from "styled-jsx/style";
import { WHITE_CANCEL_ICON, PlaceholderIMG, CANCEL_ICON_WHITE, SEND_ICON, FONT_FAMILY_IM, FONT_FAMILY, Camera } from "../../../lib/config";

class MBikerDrawer extends React.Component {
  renderChat = (obj, i) => {
    if (obj.contentType === 2) {
      return (
        <div className={obj && obj.fromCustomer ? "w-100 fromCustomerChats mb-2" : "w-100 fromDriverChats mb-2"} key={i}>
          <li>
            <img src={obj.content} alt={obj.content} className="contentType-img" />
          </li>
        </div>
      );
    } else if (obj.contentType === 1) {
      return (
        <div className={obj && obj.fromCustomer ? "w-100 fromCustomerChats mb-2" : "w-100 fromDriverChats mb-2"} key={i}>
          <li>
            <span>{obj && obj.content}</span>
          </li>
        </div>
      );
    }
  };
  render() {
    let { drawerData, closeDrawer, pickerChatMessages, inputHandler, text, sendTextMessage } = this.props;
    return (
      <div className="w-100 h-100">
        <div className="m_pickerHeader col-12">
          <div className="row h-100 py-1 align-items-center">
            <div className="col-2">
              <img
                src={drawerData && drawerData.driverDetails && drawerData.driverDetails.profilePic}
                height={50}
                width={50}
                onError={(e) => (e.target.src = PlaceholderIMG)}
                className="d_pickerHeader_profilePic"
                alt={drawerData && drawerData.driverDetails && drawerData.driverDetails.firstName}
              />
            </div>
            <div className="col-8">
              <div className="d_pickerHeader_pickerName">
                {" "}
                {drawerData && drawerData.driverDetails && drawerData.driverDetails.firstName}
                {drawerData && drawerData.driverDetails && drawerData.driverDetails.lastName}(Driver)
              </div>
              <div className="d_pickerHeader_message">Is Shopping For You</div>
            </div>
            <div className="col-2  d-flex justify-content-center" style={{ cursor: "pointer" }} onClick={closeDrawer}>
              <img src={WHITE_CANCEL_ICON || CANCEL_ICON_WHITE} alt="close" height={18} width={18} />
            </div>
          </div>
        </div>
        <div className="m_pickerScrollArea p-2">
          {pickerChatMessages && pickerChatMessages.length > 0 ? pickerChatMessages.map((k, i) => this.renderChat(k, i)).reverse() : ""}
        </div>
        <div className="d_pickerChatArea p-2">
          <div className="row mx-0">
            <div className="chatArea">
              <input
                onClick={() => {
                 
                }}
                // ref={this.textInputRef}
                placeholder="Type a message..."
                className="d_chatTextArea"
                autoFocus={true}
                value={text}
                onChange={inputHandler}
              />
            </div>
            <div className="upload-image">
              <label className="mb-0">
                <input
                  type="file"
                  accept="image/x-png,image/gif,image/jpeg"
                  onClick={(e) => (e.target.value = null)}
                  onChange={this.props.storeImage}
                  style={{ display: "none" }}
                  // ref={(fileInputEl) => (this.fileInputEl = fileInputEl)}
                  // onChange={(e) => uploadFiles(e.target.files[0])}
                />
                <img src={Camera} width={20} height={20} alt="camera" />
              </label>
            </div>
            <div className="m_chatSendButton" onClick={() => (text.length > 0 ? sendTextMessage(1) : "")}>
              <img src={SEND_ICON} height={50} width={50} alt=""/>
            </div>
          </div>
        </div>
        <style jsx>
          {`
            .upload-image {
              position: absolute;
              right: 100px;
              bottom: 18px;
              z-index: 2020;
            }
            .chatArea {
              height: 50px;
              border-radius: 24px;
              border: 1px solid #edf1f4;
              width: 82%;
            }
            :global(.contentType-img) {
              height: 40vw;
              width: 55vw;
              object-fit: cover;
              border-radius: 4px;
            }
            :global(.d_chatTextArea) {
              border: none !important;
              width: 100%;
              display: flex;
              align-items: center;
              height: 100%;
              padding-left: 10px;
              border-radius: 24px;
              border: 1px solid #edf1f4;
            }
            :global(.m_chatSendButton) {
              cursor: pointer;
              display: flex;
              justify-content: center;
              width: 18%;
            }
            :global(.chatSendButton) {
              border-radius: 50%;
              background: #4a376c !important;
              height: 50px;
              width: 50px;
              border: none !important;
            }
            :global(.fromCustomerChats) {
              display: flex;
              justify-content: flex-end;
            }
            :global(.fromCustomerChats > li) {
              list-style-type: none;
              display: block;
              max-width: 65%;
              width: max-content;
            }
            :global(.fromCustomerChats > li > span) {
              background: #4a376c;
              color: white;
              font-size: 13px;
              font-family: ${FONT_FAMILY};
              border-radius: 20px 20px 0px 20px;
              display: block;
              word-wrap: break-word !important;
              width: max-content;
              padding: 5px 20px;
            }
            :global(.fromDriverChats) {
              text-align: left;
            }
            :global(.fromDriverChats > li) {
              list-style-type: none;
              display: block;
              max-width: 65%;
              width: max-content;
            }
            :global(.fromDriverChats > li > span) {
              background: #fff;
              border: 1px solid #dbdbdb;
              color: #484848;
              font-size: 13px;
              padding: 5px 20px;
              font-family: ${FONT_FAMILY};
              border-radius: 20px 20px 20px 0px;
              display: block;
              word-wrap: break-word !important;
              width: max-content;
            }
            :global(.d_pickerHeader_profilePic) {
              border-radius: 50% !important;
              object-fit: cover !important;
            }
            .d_pickerHeader_pickerName {
              color: #fff;
              font-size: 13px;
              font-family: ${FONT_FAMILY_IM};
              //font-weight: 900;
            }
            .d_pickerHeader_message {
              color: #fff;
              font-size: 11px;
              font-family: ${FONT_FAMILY_IM};
            }
            .m_pickerHeader {
              height: 60px;
              z-index: 2001 !important;
              background: #4a376c;
              position: fixed !important;
              top: 0px;
            }
            .m_pickerScrollArea {
              //   height: calc(30vw - 120px) !important;
              height: calc(100vh - 120px) !important;
              margin-top: 60px;
              overflow-y: auto !important;
              z-index: 2001 !important;
            }
            :global(.d_pickerChatArea) {
              height: 60px;
              box-shadow: rgba(0, 0, 0, 0.043) 0px -3px 6px;
              z-index: 2001 !important;
              position: fixed;
              width: 100%;
              bottom: 5px;
            }
            :global(.d_storeGuyDrawer) {
              bottom: 0px !important;
              position: fixed;
              // left: 45%;
              right: 400px;
              display: block;
              background: #fff;
              height: 30vw;
              width: 22vw;
              z-index: 2001 !important;
            }
          `}
        </style>
      </div>
    );
  }
}

export default MBikerDrawer;
