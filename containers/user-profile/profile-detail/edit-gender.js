// Main react Components
import React, { Component } from "react";
import Context from "../../../context/context";

// Wrapper Components
import Wrapper from "../../../hoc/wrapper";

// reactstrap Components
import { Form, FormGroup, label } from "reactstrap";

// Imported Components
import InputBox from "../../../components/input-box/input-box";
import CircularProgressButton from "../../../components/loader/progress-loader";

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
    EMAIL,
    PASSWORD,
    OLD_PASSWORD,
    NEW_EMAIL,
    NAME,
    MALE_LABEL,
    FEMALE_LABEL,
    OTHER_LABEL,
} from "../../../lib/input-control-data/input-definitions";

// Redux Components
import { connect } from "react-redux";

class EditGenderModal extends Component {
    state = {
        inputpayload: {},
        passpayload: {},
        isFormValid: false,
        openmodal: false,
    };

    // Start loader
    startLoader = () => {
        this.setState({ loading: true });
    };

    // Stop Loader
    stopLoader = () => {
        this.setState({ loading: false });
    };

    render() {
        const { Userdata, locale, handlepatchProfile, isFormValid, handleGenderInput, onClose } = this.props;
        const { errMsg, loading } = this.state;

        return (
            <Wrapper>
                <Context.Provider value={{ locale: locale }}>
                    <div className="editModal text-center">
                        <div className="col-12 p-0 text-right">
                            <div className="m-0 row pb-4 align-items-center">
                                <div className="p-0 col-6 text-left ">
                                    <h6 className="m-0 h6tag">{locale.SelectYourGender}</h6>
                                </div>
                                <div className="p-0 col-6 text-right">
                                    <img src={CROSS} onClick={onClose} style={{ cursor: "pointer",width : "0.987vw" }} alt=""/>
                                </div>
                            </div>
                        </div>
                        <div className="">
                            <div className="cmn_tablecell">
                                <div className="Form cmn_tablecell">
                                    <form >
                                        <FormGroup>
                                            <div className="col-12 mt-1 d-flex justify-content-between">
                                                <div className="d-flex justify-content-between w-100">
                                                    <div className="col-4 pl-0 gender_radio_btn d-flex justify-content-center">
                                                    <div className="position-relative">
                                                        <InputBox
                                                            type="radio"
                                                            id="male"
                                                            value={MALE_LABEL}
                                                            defaultChecked={1 == Userdata.gender}
                                                            onChange={handleGenderInput}
                                                            className="genderRadio"
                                                            name="radio-group"
                                                            style={{ visibility: "hidden", padding: '9px 9px 9px 0px' }}
                                                        />
                                                        <label className="radioText" htmlFor="male">{locale.MALE_LABEL}</label>
                                                    </div>
                                                    </div>
                                                    <div className="col-4 gender_radio_btn d-flex justify-content-center">
                                                    <div className="position-relative">
                                                        <InputBox
                                                            type="radio"
                                                            id="female"
                                                            value={FEMALE_LABEL}
                                                            onChange={handleGenderInput}
                                                            defaultChecked={2 == Userdata.gender}
                                                            name="radio-group"
                                                            className="genderRadio"
                                                            style={{ visibility: "hidden", padding: '9px' }}
                                                        />
                                                        <label className="radioText" htmlFor="female">{locale.FEMALE_LABEL}</label>
                                                    </div>
                                                    </div>
                                                    <div className="col-4 pr-0 gender_radio_btn d-flex justify-content-center">
                                                    <div className="position-relative">
                                                        <InputBox
                                                            type="radio"
                                                            id="other"
                                                            className="genderRadio"
                                                            value={OTHER_LABEL}
                                                            onChange={handleGenderInput}
                                                            defaultChecked={3 == Userdata.gender}
                                                            name="radio-group"
                                                            style={{ visibility: "hidden", padding: '9px' }}
                                                        />
                                                        <label className="radioText" htmlFor="other">{locale.OTHER_LABEL}</label>
                                                    </div>
                                                    </div>
                                                </div>
                                                </div>

                                        </FormGroup>
                                    </form>
                                </div>

                                {/* btn Module */}
                                <div className="submit_modelbtn">
                                    <CircularProgressButton
                                        buttonText={locale.ChangeGender}
                                        onClick={handlepatchProfile}
                                        loading={loading}
                                        disabled={!isFormValid}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <style>
                        {`
                         .genderRadio{
                            position: absolute;
                            cursor: pointer;
                          }
                        .radioText{
                            cursor: pointer;
                            color: #000;
                        }
                        
                        .gender_radio_btn  [type="radio"]:checked + label:before, [type="radio"]:not(:checked) + label:before {
                            content: "";
                            position: absolute;
                            left: -24px;
                            top: 0px;
                            width: 17px;
                            cursor: pointer;
                            height: 17px;
                            border: 2px solid #b68150;
                            border-radius: 100%;
                            background: #fff;
                        }
        
                        .gender_radio_btn  [type="radio"]:checked + label:after, [type="radio"]:not(:checked) + label:after{
                            content: "";
                            width: 9px;
                            height: 9px;
                            background: #b68150;
                            cursor: pointer;
                            position: absolute;
                            top: 4px;
                            left: -20px;
                            border-radius: 100%;
                            transition: all 0.2s ease;
                        }
                        .gender_radio_btn label {
                            margin: 0;
                        }
                        .submit_modelbtn > div  > div {          
                            margin: 0;
                        }
                        .submit_modelbtn > div  > div > button {          
                            width: 100%;
                            height: auto;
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
                        .h6tag{
                            font-size : 1.053vw;
                        }
                        .editModal{
                            padding: 0.987vw 1.646vw;
                            min-width: 28.308vw;
                            max-width: 26.333vw;
                        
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
                            border-radius: 24px;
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
                            box-shadow: 0 0 0 0.2rem rgba(0,123,255,.25);
                        }
                        .Form label{
                            float: left;
                            font-size: 0.856vw;
                            color: ${BLACK_COLOR};
                            width: 100%;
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

export default connect(mapStateToProps)(EditGenderModal);
