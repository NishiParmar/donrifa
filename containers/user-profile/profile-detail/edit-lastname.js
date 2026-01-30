// Main react Components
import React, { Component } from "react";
import Context from "../../../context/context";

// Wrapper Components
import Wrapper from "../../../hoc/wrapper";

// reactstrap Components
import { Form, FormGroup, label } from "reactstrap";

// Imported Components
import InputBox from "../../../components/input-box/input-box";
import ButtonComp from "../../../components/button/button";
import Modal from "../../../components/model/model";
import CircularProgressButton from "../../../components/loader/progress-loader";
import EmailRecoverPopUp from "../../../containers/authmodals/ForgotPass/EmailRecoverPopUp";

// Img && Color
import {
    BLACK_COLOR,
    WHITE_COLOR,
    FONTGREY_COLOR,
    THEME_COLOR,
    RED_COLOR,
    CROSS,
} from "../../../lib/config";

// Services Components
import {
    TextValidatorNew,
    emailValidator,
    matchPasswordValidator,
    requiredValidator,
} from "../../../lib/validation/validation";
import {
    EMAIL,
    PASSWORD,
    OLD_PASSWORD,
    NEW_EMAIL,
    NAME,
} from "../../../lib/input-control-data/input-definitions";
import {
    validateEmailOrPhone,
    resetPassword,
    EditEmailID,
} from "../../../services/userAuth";
import { patchProfileData } from "../../../services/profile";

// Redux Components
import { connect } from "react-redux";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";

class EditLastNameModal extends Component {
    state = {
        inputpayload: {},
        passpayload: {},
        isFormValid: false,
        openmodal: false,
    };

    // Email OnChnage Module
    handleOnchangeInput = (name) => (event) => {
        let inputControl = event.target;
        let validate = requiredValidator(inputControl);
        this.setState({ [inputControl.name]: validate }, () => {
            let temppyload = this.state.inputpayload;
            temppyload[[name]] = inputControl.value;
            temppyload[["type"]] = 1;
            this.setState({ inputpayload: temppyload }, () => {
                this.checkIfFormValid();
            });
        });
    };

    // Start loader
    startLoader = () => {
        this.setState({ loading: true });
    };

    // Stop Loader
    stopLoader = () => {
        this.setState({ loading: false });
    };

    // Open Email Model
    handleModalOpen = () => {
        this.setState(
            {
                openmodal: true,
            },
            () => {
                setTimeout(() => {
                    this.handleModalClose();
                }, 5000);
            }
        );
    };

    // Close Email Model
    handleModalClose = () => {
        this.setState(
            {
                openmodal: false,
            },
            () => {
                this.props.onClose();
            }
        );
    };

    // Sumbit Button API
    handleSubmitEmail = (event) => {
        event.stopPropagation();
        event.preventDefault();

        EditEmailID(this.state.inputpayload)
            .then((data) => {
                this.handleModalOpen();
            })
            .catch((err) => {

                this.props.dispatch({
                    type:SHOW_SNACKBAR,
                    data:{
                      message: err.response.data.message,
                      variant: "error",
                      timeout: 3000,
                      horizontal: "left",
                      vertical: "bottom",
                      open:true,
                    }
                    
                  });
            });
    };

    // Checking Validation
    checkIfFormValid = () => {
        let isFormValid = false;
    
        isFormValid =
          this.state["lastName"] !== " " || this.state.isDocValid ? true : false;
    
        this.setState({ isFormValid: isFormValid });
      };

    // Showing Error Module
    throwError = (errData) => {
        switch (errData ? errData.status : "DEFAULT") {
            case 401:
                this.setState({ errMsg: errData.data.message });
                break;
            case 410:
                this.setState({ errMsg: errData.data.message });
                break;
            case 404:
                this.setState({ errMsg: errData.data.message });
                break;
            case 411:
                this.setState({
                    errMsg:
                        "This Verification Code Is Already Verified Or Verification Code Is Invalid",
                });
                break;
            default:
                this.setState({ errMsg: errData.data.message });
                break;
        }

        setTimeout(() => {
            this.clearError();
        }, 3000);
    };

    // Clear Message
    clearError = () => {
        this.setState({ errMsg: null });
    };

    render() {
        const { Userdata, locale } = this.props;
        const { handleOnchangeInput, handleOnchangeInputpass } = this;
        const { errMsg, loading } = this.state;

        return (
            <Wrapper>
                <Context.Provider value={{ locale: locale }}>
                    <div className="editModal text-center">
                        <div className="col-12 p-0 text-right">
                            <div className="m-0 row pb-4 align-items-center">
                                <div className="p-0 col-6 text-left ">
                                    <h6 className="m-0 h6tag">{locale.ChangeLastName}</h6>
                                </div>
                                <div className="p-0 col-6 text-right">
                                    <img src={CROSS} onClick={this.props.onClose} style={{ cursor: "pointer",width : "0.987vw" }} alt=""/>
                                </div>
                            </div>
                        </div>
                        <div className="">
                            <div className="cmn_tablecell">
                                <div className="Form cmn_tablecell">
                                    <form >
                                        <FormGroup>
                                            <label for="Email" className="inputLabel">
                                                {locale.NewLastName}
                                            </label>
                                            <InputBox
                                                className="inputBox"
                                                type="text"
                                                name={NAME}
                                                placeholder={locale.Enteryournewlastname}
                                                onChange={this.props.handleOnchangeInput("lastName")}
                                                autocomplete="off"
                                                onKeyPress={TextValidatorNew}
                                            />

                                        </FormGroup>
                                  
                                    </form>
                                </div>

                                {/* btn Module */}
                                <div className="submit_modelbtn">
                                    <CircularProgressButton
                                        buttonText={locale.updatebtn}
                                        onClick={this.props.handlepatchProfile}
                                        loading={loading}
                                        disabled={!this.props.isFormValid}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Edit Phone Number Model */}
                    <Modal open={this.state.openmodal} onClose={this.handleModalClose}>
                        <EmailRecoverPopUp
                            onClose={this.handleModalClose}
                            inputpayload={this.state.inputpayload}
                            Msg = {"Last Name Succesfully updated."}
                        />
                    </Modal>

                    <style>
                        {`
              .submit_modelbtn > div  > div {          
                margin: 0;
              }
              .submit_modelbtn > div  > div > button {          
                width: 100%;
               
                margin-top: 20px;
                background-color: ${THEME_COLOR} !important;
                border-radius :24px;
                height: 2.502vw;
                font-size : 0.856vw;
              }          
              .redcir {
                color:red;
              }
              .cmn_tablecell{
                display: table-cell;
                width: 385px;
             
              }
              .inputLabel{
                text-align: left;
                width: 100%;
                color:#B6B8CE;
                font-weight:500;
              }
              .editModal{
                padding: 0.987vw 1.646vw;
                min-width: 28.308vw;
                max-width: 26.333vw;
               
              }
              .h6tag{
                font-size : 1.053vw;
            }
              .closeBtn{
                font-size:19px;
                  cursor: pointer;
              }
              .Form .inputBox{
                display: block;
                width: 100%;
                padding: .375rem 1rem !important;
                font-size: 1rem;
                line-height: 1.5;
                color: #495057;
                background-color: #fff;
                background-clip: padding-box;
                border: 1px solid gray;
                border-radius: 4px;
                transition: border-color .15s ease-in-out,box-shadow .15s ease-in-out;
                margin: 20px auto;
                font-size: 0.79vw;
                height : 2.502vw;
              }
              .Form .inputBox:focus{
                color: #495057;
                border-color: ${THEME_COLOR};
                background-color: #fff;
                outline: 0;
                box-shadow:none;
              }
              .Form label{
                  float: left;
                  font-size: 0.856vw;
                  color: ${BLACK_COLOR};
                  width: 100%;
                color:#B6B8CE;
                font-weight:500;
              }
              .Form button{
                  background: ${FONTGREY_COLOR};
                  color: ${WHITE_COLOR};
                  font-size: 14px;
                  text-transform: capitalize;
                  width: 200px;
                  height: 35px;
                  margin: 25px 0;
              }
              .errMessage{
                font-size: 12px;
                color: ${RED_COLOR};
                margin:0;
                text-align:left;
              }
            `}
                    </style>
                </Context.Provider>
            </Wrapper>
        );
    }
}

const mapStateToProps = (state) => {
    return {
        selectedLang: state.selectedLang,
        locale: state.locale,
        myCart: state.myCart,
    };
};

export default connect(mapStateToProps)(EditLastNameModal);
