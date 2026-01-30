import React from "react";
import _JSXStyle from "styled-jsx/style";
import { WHITE_CANCEL_ICON, PlaceholderIMG, CANCEL_ICON_WHITE, SEND_ICON, FONT_FAMILY_IM, FONT_FAMILY } from "../../../../lib/config";

class BottomChatDrawer extends React.Component {
  renderChat = (obj, i) => {
    if (obj.contentType === 2) {
      return (
        <div className={obj && obj.fromCustomer ? "w-100 fromDriverChats mb-2" : "w-100 fromCustomerChats mb-2"} key={i}>
          <li>
            <img src={obj.content} alt={obj.content} className="contentType-img" />
          </li>
        </div>
      );
    } else if (obj.contentType === 1) {
      return (
        <div className={obj && obj.fromCustomer ? "w-100 fromDriverChats mb-2" : "w-100 fromCustomerChats mb-2"} key={i}>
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
      <div className="d_storeGuyDrawer">
        <div className="d_pickerHeader col-12">
          <div className="row h-100 py-1 align-items-center">
            <div className="col-2">
              <img
                src={drawerData && drawerData.pickerDetails && drawerData.pickerDetails.profilePic}
                // height={50}
                // width={50}
                onError={(e) => (e.target.src = PlaceholderIMG)}
                className="d_pickerHeader_profilePic"
                alt={drawerData && drawerData.pickerDetails && drawerData.pickerDetails.name}
              />
            </div>
            <div className="col-8">
              <div className="d_pickerHeader_pickerName">{drawerData && drawerData.pickerDetails && drawerData.pickerDetails.name}(Store Picker)</div>
              <div className="d_pickerHeader_message">Is Shopping For You</div>
            </div>
            <div className="col-2  d-flex justify-content-center" style={{ cursor: "pointer" }} onClick={closeDrawer}>
              <img src={WHITE_CANCEL_ICON || CANCEL_ICON_WHITE} alt="close" height={18} width={18} />
            </div>
          </div>
        </div>
        <div className="d_pickerScrollArea p-2">
          {pickerChatMessages && pickerChatMessages.length > 0 ? pickerChatMessages.map((k, i) => this.renderChat(k, i)).reverse() : ""}
        </div>
        <div className="d_pickerChatArea p-2">
          <div className="row mx-0">
            <div className="chatArea">
              <input
               
                // ref={this.textInputRef}
                placeholder="Type a message..."
                className="d_chatTextArea"
                autoFocus={true}
                value={text}
                onChange={inputHandler}
              />
            </div>
            <div className="d_chatSendButton" onClick={() => (text.length > 0 ? sendTextMessage() : {})}>
              <img src={SEND_ICON} height={50} width={50} alt=""/>
            </div>
          </div>
        </div>
        <style jsx>
          {`
            .chatArea {
              height: 50px;
              border-radius: 24px;
              border: 1px solid #edf1f4;
              width: 82%;
            }
            :global(.contentType-img) {
              height: 13vw;
              width: 13vw;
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
            :global(.d_chatSendButton) {
              cursor: pointer;
              display: flex;
              justify-content: center;
              width: 18%;
            }
            :global(.chatSendButton) {
              border-radius: 50%;
              background: #3a3abf !important;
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
              background: #3a3abf;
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
              height: 2.67809vw;
              width: 2.67809vw;
              border-radius: 50% !important;
              object-fit: cover !important;
            }
            @media only screen and (min-width: 1001px) and (max-width: 1366px) {
              .d_pickerHeader_pickerName {
                color: #fff !important;
                font-size: 12px !important;
                font-family: ${FONT_FAMILY_IM} !important;
                font-weight: 900 !important;
              }
            }
            @media only screen and (min-width: 900px) and (max-width: 1000px) {
              .d_pickerHeader_pickerName {
                color: #fff !important;
                font-size: 11px !important;
                font-family: ${FONT_FAMILY_IM} !important;
                font-weight: 900 !important;
              }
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
            :global(.d_pickerHeader) {
              height: 60px;
              z-index: 2001 !important;
              background: #3a3abf;
            }
            :global(.d_pickerScrollArea) {
              height: calc(30vw - 120px) !important;
              overflow-y: auto !important;
              z-index: 2001 !important;
            }
            :global(.d_pickerChatArea) {
              z-index: 2001 !important;
              height: 60px;
              box-shadow: 0px -3px 6px #0000000b;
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

export default BottomChatDrawer;
