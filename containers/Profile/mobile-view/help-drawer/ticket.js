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
import {formatTImeSlots} from '../../../../lib/date-operation/date-operation'

// Assect && Color
import { THEME_COLOR, WHITE_COLOR, DUMMY_LOGO } from "../../../../lib/config";

// Redux Components
import { connect } from "react-redux";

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

class Ticket extends React.Component {
  state = {
    age: "",
    name: "hai",
    labelWidth: 0,
  };

  componentDidMount(){
    this.setState({
      currentTime:formatTImeSlots(new Date()),
      currentDate:moment(new Date()).format("ddd Do MMM Y"),
    })
  }
  // Close Drawer
  handleClose = () => {
    this.props.onClose("Ticket");
  };

  // Select Module
  handleChange = event => {
    this.setState({ [event.target.name]: event.target.value });
  };

  render() {
    const { classes, userProfileData, locale } = this.props;

    return (
      <Context.Consumer>
        {context => {
          return (
            <Wrapper>
              <div className="card_content">
                {/* Header Module */}
                <MobileHeader
                  Headername={locale?.NewTicket}
                  icon="fa fa-arrow-left"
                  onClose={this.handleClose}
                />

                {/* Body Module */}
                <div className="col-12 chat_content">
                  {/* User Module */}
                  <div className="py-3 row align-items-center">
                    <div className="col-auto">
                      {/*<img src={DUMMY_LOGO} width="45px" height="45px" />*/}
                      <div className="LOGO">{userProfileData && userProfileData.firstName && userProfileData.firstName.charAt(0)}</div>
                    </div>
                    <div className="pl-0 col-8">
                      <p className="m-0 user_name">
                      {(userProfileData && userProfileData.firstName && 
                        userProfileData.firstName +" "+ userProfileData.lastName)}
                      </p>
                      <p className="m-0 user_time">
                        {this.state.currentDate} | {this.state.currentTime}
                      </p>
                    </div>
                  </div>

                  {/* User Subject Module */}
                  <div className="pb-3 m-0 row">
                    <TextField
                      id="standard-name"
                      label="Subject"
                      placeholder={locale?.AddSubject}
                      className={classes.textField}
                      margin="normal"
                      InputLabelProps={{
                        shrink: true,
                      }}
                    />
                    <div className="pt-4 w-100">
                      <form className={classes.root} autoComplete="off">
                        <FormControl className={classes.formControl}>
                          <InputLabel htmlFor="age-simple">{locale?.Priority}</InputLabel>
                          <Select
                            value={this.state.age || "Normal"}
                            onChange={this.handleChange}
                            inputProps={{
                              name: "age",
                              id: "age-simple"
                            }}
                          >
                            {/* <MenuItem value="">
                              <em>None</em>
                            </MenuItem> */}
                            <MenuItem value={locale?.Urgent}>{locale?.Urgent}</MenuItem>
                            <MenuItem value={locale?.High}>{locale?.High}</MenuItem>
                            <MenuItem value={locale?.Normal}>{locale?.Normal}</MenuItem>
                            <MenuItem value={locale?.Low}>{locale?.Low}</MenuItem>
                          </Select>
                        </FormControl>
                      </form>
                    </div>
                  </div>
                </div>

                {/* Send Btn and input Module */}
                <div className="col-12 input_module">
                  <div className="row">
                    <div className="pr-0 col-9">
                      <input type="text" className="user_text" placeholder={locale?.TypeMessage}/>
                    </div>
                    <div className="col-3">
                      <div className="send_chat">
                        <CircularProgressButton
                          buttonText={locale?.sendBTN}
                            // onClick={this.props.Isopen.bind(this, "AddMoney")}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <style jsx>{`
                .card_content {
                  width: 100vw;
                  height: 100vh;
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

                .input_module {
                  position: fixed;
                  bottom: 10px;
                }

                .user_text {
                  width: 100%;
                  background: #f2f2f2;
                  padding: 15px;
                  border: 1px solid #f1f1f1;
                  border-radius: 100px;
                  height: 42px;
                }

                :global(.send_chat) {
                  height: 100%;
                }
                :global(.send_chat > div) {
                  height: 100%;

                }
                :global(.send_chat > div > div) {
                  margin: 0;
                  height: 100%;
                }

                :global(.send_chat > div > div button) {
                  background: ${THEME_COLOR};
                  color: ${WHITE_COLOR};
                  border-radius: 100px;
                  height: 100%;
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

export default connect(mapStateToProps)(withStyles(styles)(Ticket));