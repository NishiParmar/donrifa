import React from "react";
import _JSXStyle from "styled-jsx/style";

// Moment Js Components
import moment from "moment";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import Input from "@material-ui/core/Input";
import OutlinedInput from "@material-ui/core/OutlinedInput";
import FilledInput from "@material-ui/core/FilledInput";
import InputLabel from "@material-ui/core/InputLabel";
import MenuItem from "@material-ui/core/MenuItem";
import FormHelperText from "@material-ui/core/FormHelperText";
import FormControl from "@material-ui/core/FormControl";
import Select from "@material-ui/core/Select";

// Imported Components
import MobileHeader from "../../../../components/mobile-header/header";
import CircularProgressButton from "../../../../components/loader/progress-loader";
import TextField from "@material-ui/core/TextField";
import { formatTImeSlots } from '../../../../lib/date-operation/date-operation'
import StaticMobileHeader from "../../../header/static-mobile-header";
import BottomDrawer from "../../../../components/Drawer/bottom-drawer";

// Assect && Color
import { THEME_COLOR, WHITE_COLOR, DUMMY_LOGO, Chevron_Down, RIGHTARROW, SUCCESS_ICON, CROSS, BLACK_CROSS } from "../../../../lib/config";
// Redux Components
import { connect } from "react-redux";
import { createNewTicket } from "../../../../services/help-center-api";
import PriorityOptions from "./PriorityOptions";
import Model from "../../../../components/model/model";

const styles = theme => ({
  container: {
    display: "flex",
    flexWrap: "wrap"
  },
  textField: {
    width: "100%",
    margin: 0
  },
  dense: {
    marginTop: 19
  },
  menu: {
    width: 200
  },
  root: {
    display: "flex",
    flexWrap: "wrap"
  },
  formControl: {
    margin: 0,
    minWidth: 345,
    width: "100%"
  },
  selectEmpty: {
    marginTop: theme.spacing(2)
  }
});


const validationArray = [
  "subjectValue",
  "issueDetail",
  "priorityType"
]

const options = [
  {
    name: "Urgent",
    id: 0,
    color: "#FC2626",
  },
  {
    name: "High",
    id: 1,
    color: "#1B64ED",
  },
  {
    name: "Normal",
    id: 2,
    color: "#23C40D",
  },
  {
    name: "Low",
    id: 3,
    color: "#ECBD1B",
  }
]

class NewTicket extends React.Component {
  state = {
    age: "",
    name: "hai",
    labelWidth: 0,
    subjectValue: "",
    issueDetail: "",
    priorityType: "",
  };

  componentDidMount() {
    this.setState({
      currentTime: formatTImeSlots(new Date()),
      currentDate: moment(new Date()).format("ddd Do MMM Y"),
    })
  }

  handlecorss=()=>{
    this.setState({
      subjectValue:""
    })
   }
  // Create New Ticket
  handleNewTicket = () => {
    this.setState({
      isBtnLoading: true
    })
    const {
      subjectValue,
      issueDetail,
      priorityType
    } = this.state

    let body = {
      subject: subjectValue,
      body: issueDetail,
      status: "new",
      priority: priorityType?.toLowerCase(),
      type: "question",
      requester_id: this.props.zendeskId,
    }

    createNewTicket(body)
      .then((res) => {
        this.setState({
          subjectValue: "",
          issueDetail: "",
          priorityTyp: "",
          isBtnLoading: false,
          isSuccessfull: true,
        }, () => {
          setTimeout(() => {
            this.setState({
              isBtnLoading: false,
              isSuccessfull: false,
            }, () => this.props.handleDrawerAndApi && this.props.handleDrawerAndApi())
          }, 3000);
        })
      })
      .catch((error) => { })
  }

  // Close Drawer
  handleClose = () => {
    this.props.handleNewTicketDrawer && this.props.handleNewTicketDrawer()
  };

  // Select Module
  handleChange = event => {
    this.setState({ [event.target.name]: event.target.value });
  };

  handlePriorityDrawer = () => {
    this.setState({
      isPriorityDrawer: !this.state.isPriorityDrawer
    })
  }

  selectionPriority = (selectedType) => {
    this.setState({
      priorityType: selectedType
    })
  }

  isFormValid = () => {
    let isValid = true

    for (let i = 0; i < validationArray.length; i++) {
      if (this.state[validationArray[i]] == "") {
        isValid = false
        break
      }
    }
    return isValid;
  }

  render() {
    const { classes, userProfileData, isMobile,locale } = this.props;
    const { priorityType, issueDetail } = this.state
    return (
      <Context.Consumer>
        {context => {
          return (
            <Wrapper>
              {/* Header Module */}
              {isMobile ? (
                <StaticMobileHeader
                  img={RIGHTARROW}
                  HeaderName={locale?.AddIssueBNT}
                  onClose={this.handleClose}
                />
              ) : (
                <img src={CROSS} className="closeIcon" onClick={this.handleClose} alt=""/>
              )}

              <div className="card_content">
                {/* Body Module */}
                {isMobile ? "" : (
                  <div className="col-12 pt-3 headingNameCss">
                    <span>{locale.AddIssueBNT}</span>
                  </div>
                )}
                <div className="col-12 sectionCss px-0">
                  <p className="px-3">{locale.Priority}</p>
                  {isMobile ? (
                    <div
                      className="priotiryClass d-flex justify-content-between align-items-center mx-3"
                      onClick={this.handlePriorityDrawer}
                    >
                      <div
                        className={priorityType ? "" : ""}
                        style={{
                          color: "#000",
                          fontSize: "14px",
                          fontWeight: priorityType ? "500" : "400",
                          opacity: priorityType ? "1" : "0.5",
                          alignItems: "center",
                          display: "flex",
                        }}
                      >
                        {priorityType != "" && (
                          <span
                            style={{
                              padding: "0 5px 4px 0",
                              fontSize: "35px",
                              color:
                                priorityType.toLowerCase() == "urgent" ? "#FC2626" :
                                  priorityType.toLowerCase() == "high" ? "#1B64ED" :
                                    priorityType.toLowerCase() == "normal" ? "#23C40D" :
                                      priorityType.toLowerCase() == "low" ? "#ECBD1B" : "#000"
                            }}
                          >
                            ●
                          </span>
                        )}
                        {priorityType ? (
                          <div>{priorityType}</div>
                        ) : "Select"}
                      </div>
                      <img src={Chevron_Down} alt=""/>
                    </div>
                  ) : (
                    <div className="row mx-0">
                      {options?.length > 0 && options.map((opt => (
                        <div className="col-3">
                          <p
                            className={`priOptionCss m-0 `}
                            style={{
                              color: priorityType == opt.name ? "#fff" : opt.color,
                              border: `1px solid ${opt.color}`,
                              background: priorityType == opt.name ? opt.color : "#fff"
                            }}
                            onClick={() => this.selectionPriority(opt.name)}
                          >
                            {opt.name}
                          </p>
                        </div>
                      )))}
                    </div>
                  )}
                </div>

                <div className="col-12 sectionCss">
                  <p>{locale.Subject}</p>
                  <input
                     type="text"
                    className="inputClass"
                    value={this.state.subjectValue}
                    name="subjectValue"
                    onChange={this.handleChange}
                    placeholder={locale.EnterSubject}
                  />
                  {this.state.subjectValue.length > 0 ? (
              <div onClick={this.handlecorss} className="crossImg brand_title">
                  <img src={BLACK_CROSS} style={{width: "100%",}} alt="cross" />
              </div>
            )   
            :" "}
                </div>

                <div className="col-12 sectionCss">
                  <p>{locale.addUrIssues}</p>
                  <div className="">
                    <textarea
                      name="issueDetail"
                      rows="4"
                      cols="50"
                      className="textAreaCss"
                      onChange={this.handleChange}
                      value={issueDetail}
                      placeholder={locale.explainIssues}
                    />
                  </div>
                </div>

                <div className="input_module col-12">
                  <CircularProgressButton
                    buttonText={locale.Submit}
                    loading={this.state.isBtnLoading}
                    onClick={this.handleNewTicket}
                    disabled={!this.isFormValid()}
                  />
                </div>
              </div>

              <BottomDrawer
                open={this.state.isPriorityDrawer}
                onClose={this.handlePriorityDrawer}
              >
                <PriorityOptions
                  handlePriorityDrawer={this.handlePriorityDrawer}
                  selectionPriority={this.selectionPriority}
                  selectedValue={this.state.priorityType}
                />
              </BottomDrawer>

              {isMobile ? (
                <BottomDrawer
                  open={this.state.isSuccessfull}
                >
                  <div className="successfulDrawer">
                    <img src={SUCCESS_ICON} style={{ width: "95px" }} alt=""/>
                    <h5 className="">{locale?.RaisedIssue}</h5>
                    <p>{locale?.TicketReflect}</p>
                  </div>
                </BottomDrawer>
              ) : (
                <Model open={this.state.isSuccessfull}>
                  <div className="successfulDrawer">
                    <img src={SUCCESS_ICON} style={{ width: "95px" }} alt=""/>
                    <h5 className="">{locale?.RaisedIssue}</h5>
                    <p>{locale?.TicketReflect}</p>
                  </div>
                </Model>
              )}

              <style jsx>{`
              .successfulDrawer {
                height: 38vh;
                width: ${isMobile ? "100vw" : "400px"};
                display: flex;
                align-items: center;
                flex-direction: column;
                justify-content: center;
              }
              .crossImg {
                position: absolute;
                right: 31px;
                top: 59px;
                width: 13px;
                cursor:pointer;
              }

              .priOptionCss {
                border-radius: 30px;
                height: 40px;
                color: ${THEME_COLOR};
                border: 1px solid ${THEME_COLOR};
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
              }
  
              .headingNameCss {
                font-size: 17px;
                //font-weight: 600;
                color: #000;
              }

              .closeIcon {
                position: absolute;
                right: 15px;
                top: 15px;
                cursor: pointer;
                z-index: 9;
                width: 16px;
              }

              .successfulDrawer h5 {
                font-size: 20px;
                //font-weight: 600;
                margin: 15px 0 0;
              }

              .successfulDrawer p {
                color: #454848;
                font-size: 14px;
                text-align: center;
                padding: 6px 10px;
              }

              .sectionCss {
                padding: 10px 15px;
              }
              .sectionCss p {
                margin: 0;
                padding: 8px 0;
                color: #B6B8CE;
                font-size: 14px;
              }

              .priotiryClass {
                border: 1px solid #C9CBDD;
                border-radius: 22px;
                height: 45px;
                padding: 5px 20px;
              }

              .inputClass {
                border: 1px solid #c9cbdd;
                border-radius: 22px;
                height: 45px;
                padding: 5px 20px;
                width: 100%;
                font-size: 14px;
              }

              .textAreaCss {
                border: 1px solid #C9CBDD;
                border-radius: 22px;
                width: 100%;
                height: 160px;
                padding: 10px 20px;
                color: #000;
                font-size: 14px;
                resize:none
              }
              
              .textAreaCss::placeholder, .inputClass::placeholder {
                color: #000;
                fontSize: 14px;
                fontWeight: 400;
                opacity: 0.5;
              }

              .input_module {
                position: ${isMobile ? "fixed" : ""};
                bottom: ${isMobile ? "0px" : ""};
              }

              :global(.input_module button) {
                width: 100%;
                height: 45px;
                border-radius: 30px;
              }

              .card_content {
                width: ${isMobile ? "100vw" : "500px"};
                height: ${isMobile ? "100vh" : "530px"};
                padding-top: ${isMobile ? "60px" : ""};
              }
                .LOGO{
                  width: 45px;
                  height: 45px;
                  background-color: #3ba9e1;
                  justify-content: center;
                  display: flex;
                  align-items: center;
                  font-size: 22px;
                  color: #fff;
                  border-radius: 50%;
                }

                .chat_content {
                  box-shadow: 0px 2px #f2f2f2;
                }

                

                .user_name {
                  font-size: 14px;
                  //font-weight: 600;
                }

                .user_time {
                  font-size: 12px;
                  // font-weight: 500;
                }

                
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(NewTicket));