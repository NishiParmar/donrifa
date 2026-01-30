// Main React Components
import React, { Component } from "react";

// wrapping component
import Wrapper from "../../../hoc/wrapper";
import { BLACK_COLOR, CHECK_EMAIL } from "../../../lib/config";

class EmailRecoverPopUp extends Component {
    render() {
        return (
            <Wrapper>
                <div className="text-center Modal_Sec">
                    <span className="float-right CloseBtn" onClick={this.props.onClose}>
                        Close
                    </span>
                    <div className="text-center my-4">
                        <div className="checkIcon">
                            <img src={CHECK_EMAIL} alt=""></img>
                        </div>
                        <p id="msg">
                           {this.props.Msg || "Change Email Request  has been sent to your registered email id."} 
                        </p>
                    </div>
                </div>

                <style>{`
          .Modal_Sec {
            padding: 15px 25px;
            width: 500px;
            position: relative;
          }
          .Modal_Sec #msg {
            font-size: 16px;
            color: ${BLACK_COLOR};
            margin: 0 0 5px 0;
          }
          .appLogo {
            width: 100%;
            margin: 10px auto;
          }
          .checkIcon {
            width: 100%;
            margin: 10px auto;
          }
          .checkIcon img {
            width: 80px;
            margin: 20px 0;
          }
          .appLogo img {
            width: 190px;
            margin: 10px 0;
          }
          .CloseBtn {
            cursor: pointer;
            font-size: 12px;
          }
        `}</style>
            </Wrapper>
        );
    }
}

export default EmailRecoverPopUp;
