// Main react Components
import React, { Component } from "react";
import Context from "../../../context/context";

// Wrapper Components
import Wrapper from "../../../hoc/wrapper";

// reactstrap Components
import { Form, FormGroup, label } from "reactstrap";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import { withStyles } from "@material-ui/core/styles";
import FormControlLabel from "@material-ui/core/FormControlLabel";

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
    FONT_FAMILY,
} from "../../../lib/config";

// Services Components
import {
    NAME,
} from "../../../lib/input-control-data/input-definitions";

// Redux Components
import { connect } from "react-redux";
import { getCurrency, getCurrencySearch } from "../../../services/search";
import Image from "../../../components/image/image";
import CircularUnderLoad from "../../../components/loader/circular-loader";
import { CircularProgress } from "@material-ui/core";

  const styles = (theme) => ({
    radioRoot: {
      width: "2px !important",
      height: "2px !important",
      margin: "10px",
    },
    checked: {
      color: `${THEME_COLOR}!important`,
    },
    label: {
      // fontSize: "10px",
      width: "100%",
      fontFamily: FONT_FAMILY,
      color: "var(--font-color-2)"
    },
    formControl: {
      width: "100%",
    },
    labelRoot: {
      padding: "5px 0",
      margin: 0,
      width: '100%'
    },
    buttonProgress: {
        color: THEME_COLOR,
        position: "absolute",
        top: "50%",
        left: "50%",
        marginTop: -12,
        marginLeft: -12,
        "&:hover": {
          backgroundColor: THEME_COLOR,
          opacity: 0.9,
        },
      },
    smallRadioButton: {
        "& svg": {
          width: "0.8em",
          height: "0.8em"
        }
      }
  });

class EditNationalityModal extends Component {
    state = {
        inputpayload: {},
        passpayload: {},
        isFormValid: false,
        openmodal: false,
        nationalityData: [],
        showClose: false,
        loading: true,
    };

    componentDidMount = () => {
        this.handleGetNationality();
    }

    // Get Nationality API Call
    handleGetNationality = () => {
        getCurrency()
        .then((data) => {
            const res = data && data.data && data.data.data ? data.data.data : [];
            this.setState({
                nationalityData: res,
                loading: false,
            });
        })
        .catch((err) => {
            this.setState({
                nationalityData: [],
                loading: false,
            });
        });
    };

    // used to Filtered Nationality
    handleSearchCountry = (event) => {
        let UserSearch = event && event.target.value;

        this.setState({ showClose: true, UserSearch, loading: true });
        if (UserSearch && UserSearch.length > 0) {

        let payload = {
            search: UserSearch,
        };

        // Get Filtered Nationality API Call
        getCurrencySearch(payload)
            .then((data) => {
                const res = data && data.data && data.data.data ? data.data.data : [];
                this.setState({
                    nationalityData: res,
                    loading: false,
                });
            })
            .catch((err) => {
                this.setState({
                    nationalityData: [],
                    loading: false,
                });
            });
        } else {
            this.setState({ showClose: false });
            this.handleGetNationality();
        }
    };

    handleCloseSearch = () => {
        this.setState({
            showClose: false,
            UserSearch: "",
            loading: true
        });
        this.handleGetNationality();
    };
    
    // Start loader
    startLoader = () => {
        this.setState({ loading: true });
    };

    handleSelectCountry = (event) => {
        this.setState({ selectedCountry: event.target.value });
        this.props.handleChangeNationality(event);
    }

    // Stop Loader
    stopLoader = () => {
        this.setState({ loading: false });
    };

    render() {
        const { Userdata, classes, locale, handlepatchProfile, isFormValid, handleGenderInput, onClose } = this.props;
        const { errMsg, loading, nationalityData, showClose, UserSearch } = this.state;

        const nationalityOptions =
        nationalityData && nationalityData.length > 0
          ? nationalityData.map((currency, currencyIndex) => ({
              value: currency.name,
              label: currency.name,
              currencyCode: currency.currencyCode,
              currencySymbol: currency.currencySymbol,
              currencyCountryCode: currency.countryCode,
            }))
          : "";

        return (
            <Wrapper>
                <Context.Provider value={{ locale: locale }}>
                    <div className="py-4 text-center">
                        <div className="editModal col-12 w-100 text-right">
                            <div className="m-0 row pb-3 align-items-center">
                                <div className="p-0 col-6 text-left ">
                                    <h6 className="m-0 h6tag">{locale.SelectYourNationality}</h6>
                                </div>
                                <div className="p-0 col-6 text-right">
                                    <img src={CROSS} onClick={onClose} style={{ cursor: "pointer",width : "0.987vw" }} alt=""/>
                                </div>
                            </div>
                        </div>
                        <div className="px-3 position-relative">
                            <InputBox
                                className="searchinputBox"
                                type="text"
                                name={NAME}
                                placeholder={locale.SearchCountries}
                                onChange={(event) => this.handleSearchCountry(event)}
                                autocomplete="off"
                                // defaultValue={ Userdata?.nationality } 
                                value={UserSearch}
                            />
                            {showClose ? (
                                <Image
                                    src={CROSS}
                                    className="close_icon"
                                    alt="clear_search"
                                    onClick={this.handleCloseSearch}
                                    priority
                                />
                            ) : (
                                ""
                            )}
                        </div>
                        <div className="contaionSection sectionArea">
                            {loading ? (
                                <div className="loader_section">
                                    {/* <CircularUnderLoad
                                        loaderStyle={{ color: THEME_COLOR }}
                                        thickness={2}
                                    /> */}
                                    <CircularProgress size={34} className={classes.buttonProgress} />
                                </div>
                            ) : (
                                <div className="cmn_tablecell sectionArea">
                                    <div className="cmn_tablecell">
                                        <form >
                                            <FormGroup>
                                                <div className="col-12 mt-1 d-flex justify-content-between">
                                                    <div className="position-relative w-100 nationalityOptions">
                                                        {nationalityOptions && nationalityOptions.length > 0
                                                            ? nationalityOptions.map((rating, ratingIndex) => (
                                                                <RadioGroup
                                                                aria-label="rating-filter"
                                                                name="rating-filter"
                                                                // value={currentPrice}
                                                                onChange={(event) =>
                                                                    this.handleSelectCountry(event)
                                                                }
                                                                >
                                                                <FormControlLabel
                                                                    key={"rating-desk-price" + ratingIndex}
                                                                    value={rating.value}
                                                                    classes={{
                                                                        root: classes.labelRoot,
                                                                        label: classes.label,
                                                                    }}
                                                                    className={classes.smallRadioButton}
                                                                    labelPlacement="start"
                                                                    checked={
                                                                        this.state.selectedCountry ? rating.value === this.state.selectedCountry : Userdata.nationality === rating.value
                                                                      }
                                                                    control={
                                                                    <Radio
                                                                        classes={{
                                                                            root: classes.radioRoot,
                                                                            checked: classes.checked,
                                                                        }}
                                                                        style={{color:"var(--font-color)"}}
                                                                    />
                                                                    }
                                                                    // label={rating.name}
                                                                    label={<div className={`text-left NationalityLable ${this.state.selectedCountry == rating.value ? `activeColor` : ``}`}>{rating.name || rating.label}</div>}
                                                                />
                                                                </RadioGroup>
                                                            )
                                                        ) : (
                                                            <div>{locale.CountriesNotFound}</div>
                                                        )}
                                                    </div>    
                                                </div>

                                            </FormGroup>
                                        </form>
                                    </div>

                                </div>
                            )}
                        </div>
                        {/* btn Module */}
                        <div className="submit_modelbtn px-3">
                            <CircularProgressButton
                                buttonText={locale.ChangeNationality}
                                onClick={handlepatchProfile}
                                // loading={loading}
                                disabled={!isFormValid}
                            />
                        </div>
                    </div>

                    <style>
                        {`
                        .NationalityLable{
                            font-size: 13px;
                        }
                         .genderRadio{
                            position: absolute;
                            cursor: pointer;
                          }
                        .radioText{
                            cursor: pointer;
                            color: #000;
                        }

                        .loader_section{
                            display: flex;
                            align-items: center;
                            height: 100%;
                            justify-content: center;
                        }
                        .activeColor{
                            color: ${THEME_COLOR}
                        }
                        
                        .close_icon {
                            position: absolute;
                            // right: 28px;
                            cursor: pointer;
                            // top: 12px;
                            width: 10px;
                            top:50%;
                            left:90%;
                            transform: translate(-10%,-50%);
                          }

                        .sectionArea{
                            height: 438px;
                            width: 400px;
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
                        .nationalityOptions{
                            height: 431px;
                            overflow: auto;
                        }
                        .cmn_tablecell{
                            // display: table-cell;
                            width: 100%;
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
                            padding: 0vw 1.646vw;                        
                        }
                        . sectionArea{
                            padding: 0vw 0.646vw  0vw 1.646vw;   
                        }
                        .closeBtn{
                            font-size:19px;
                            cursor: pointer;
                        }
                         .searchinputBox{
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
                         .searchinputBox:focus{
                            color: #495057;
                            border-color: ${THEME_COLOR};
                            background-color: #fff;
                            outline: 0;
                            box-shadow:none;
                        }
                        // .Form label{
                        //     float: left;
                        //     font-size: 0.856vw;
                        //     color: ${BLACK_COLOR};
                        //     width: 100%;
                        //     font-weight:500;
                        // }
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

export default withStyles(styles)(connect(mapStateToProps)(EditNationalityModal));
