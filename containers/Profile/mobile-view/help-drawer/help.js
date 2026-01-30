import React from "react";
import _JSXStyle from "styled-jsx/style";
import moment from "moment";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Imported Components
import MobileHeader from "../../../../components/mobile-header/header";
import CircularProgressButton from "../../../../components/loader/progress-loader";
import MainDrawer from "../../../../components/Drawer/Drawer";
import StaticMobileHeader from "../../../header/static-mobile-header";

// Assect && Color
import {
  THEME_COLOR,
  WHITE_COLOR,
  EMPTY_TICKET,
  RIGHTARROW,
  Search_Icon_Gray,
  PLUS_THEME_ICON,
  Chevron_Left,
  CROSS,
  FONT_FAMILY,
  BLACK_COLOR,
  FONT_FAMILY2
} from "../../../../lib/config";

// Redux Components
import { connect } from "react-redux";
import { getUserTicket, getZendeskUser } from "../../../../services/help-center-api";
import NewTicket from "./NewTicket";
import HelpChat from "./HelpChat";
import CircularUnderLoad from "../../../../components/loader/circular-loader";
import Model from "../../../../components/model/model";
import Button from "../../../../components/button/button";

const styles = theme => ({});

class HelpCenter extends React.Component {
  state = {
    isNewTicket: false,
    inputpayload: {},
    zendeskId: "",
    userTickets: {},
    chatTicketData: {},
    isLoading: true,
  };

  componentDidMount() {
    if (this.props.userProfileData) {
      this.handleZendeskUser()
      this.handleUserTicket()
    }
    
  }

  componentDidUpdate(prevProps) {
    if (prevProps.userProfileData != this.props.userProfileData) {
      this.handleZendeskUser()
      this.handleUserTicket()
    }
  }

  handleZendeskUser = () => {
    const { userProfileData } = this.props
    const data = {
      userName: userProfileData?.name,
      email: userProfileData?.email
    }

    getZendeskUser(data)
      .then((res) => {
        this.setState({
          zendeskId: res?.data?.data?.zendeskId
        })
      })
      .catch((error) => {})
  }

  handleUserTicket = () => {
    const hashValue = window.location.hash?.replace("#", "")
    const { userProfileData } = this.props
    const data = {
      email: userProfileData?.email
    }
    getUserTicket(data)
      .then((res) => {
        this.setState({
          userTickets: res?.data?.data,
          isLoading: false
        }, () => hashValue ? this.handleDefaultOpenChat(hashValue) : "")
      })
      .catch((error) =>
        this.setState({
          isLoading: false
        })
      )
  }

  handleDefaultOpenChat = (id) => {
    const { userTickets } = this.state
    Object.values(userTickets)?.length > 0 &&
      Object.values(userTickets).map(typeArray => {
        typeArray?.length > 0 && typeArray.map(ticket => {
          ticket.id == id ? this.setState({ chatTicketData: ticket }) : ""
        })
      })
  }
  handleClear = () => {
    this.setState({
      value: "",
    });
  };
  handleChange = (event) => {
    this.setState({
      value: event.target.value,
    });
  };

  // Close Drawer
  handleClose = () => {
    this.props.onClose("HelpCenter");
  };

  // Open Ticket Drawer
  handleNewTicketDrawer = () => {
    this.setState({
      isNewTicket: !this.state.isNewTicket
    })
  };

  handleDrawerAndApi = () => {
    this.setState({
      isNewTicket: false
    }, () => this.handleUserTicket())
  }

  handleChatDrawer = () => {
    this.setState({
      isChatDrawer: !this.state.isChatDrawer,
    })
  }

  setChatData = (ticket) => {
    this.setState({
      isChatDrawer: true,
      chatTicketData: ticket
    })
  }

  handleWebChat = (ticket) => {
    window.location.hash = ticket.id
    this.setState({ chatTicketData: ticket })
  }

  render() {
    const { classes, userProfileData, isMobile,locale } = this.props;
    const { zendeskId, userTickets, isLoading, chatTicketData } = this.state
    const hashValue = window.location.hash?.replace("#", "");
   
          return (
            <Wrapper>
              {isMobile ? (
                <Wrapper>
                  {/* Header Module */}
                  <StaticMobileHeader sectionCols="col" img={RIGHTARROW} HeaderName={locale?.HelpCenter} onClose={this.handleClose}>
                    <div
                      className="col-2 text-right"
                      onClick={this.handleNewTicketDrawer}
                    >
                      <img src={PLUS_THEME_ICON} alt=""/>
                    </div>
                  </StaticMobileHeader>

                  {/* chat Listing */}
                  <div className="card_content">
                    {isLoading ? (
                      <div className="notFoundCss">
                        <CircularUnderLoad thickness={3} />
                      </div>
                    ) : (
                      <Wrapper>
                        <div className="col-12 pt-4 pb-2 searchBarCss">
                          <div className="position-relative">
                            <input
                            type="text"
                              className="inputBar"
                              placeholder={locale?.Search}
                              value={this.state.value}
                              onChange={this.handleChange}
                            />
                             {
                                     this.state.value?.length >0 ? (
                                     <div className ="crossImg"onClick={this.handleClear}>
                                     {/* <span className="applyBtn">APPLY</span> */}
                                    <img src={CROSS} alt=""/>
                                     </div>
                                        ):""
                             }
                            <img src={Search_Icon_Gray} className="searchIconCss" alt=""/>
                          </div>
                        </div>
                        {Object.keys(userTickets)?.length > 0 &&
                          (userTickets["open"]?.length > 0 || userTickets["close"]?.length > 0) ?
                          Object.keys(userTickets).sort().reverse().map((type, index) => (
                            userTickets[type]?.length > 0 && (
                              <div className="pt-2">
                                <div
                                  className="col-12 titleCss"
                                  style={{
                                    color: index == 0 ? "#3BD327" : "#FC2626"
                                  }}
                                >{type} {locale?.Issues}</div>
                                {userTickets[type].map((ticket, ind) => (
                                  <div
                                    className="coi-12 d-flex align-items-center justify-content-between ticketCss"
                                    style={{
                                      borderBottom: ind < userTickets[type].length - 1 ? "1px solid #EAEAEA" : "",
                                    }}
                                    onClick={() => this.setChatData(ticket)}
                                  >
                                    <div>
                                      <p className="issueHeading">{locale?.IssueID} : <span style={{ fontWeight: "500" }}>{ticket.id}</span></p>
                                      <p className="dateCss">{moment(new Date(Number(ticket.timeStamp) * 1000)).format("D MMM YYYY, hh:mm a")}</p>
                                    </div>
                                    <img src={Chevron_Left} height="14px" className="" alt=""/>
                                  </div>
                                ))}
                              </div>
                            )
                          )) : (
                            <div className="notFoundCss text-center">
                              <img src={EMPTY_TICKET} className="help_icon" alt=""/>
                              <h6>{locale?.NoIssuesFound}</h6>
                              {/* <p>There is no issues raised</p> */}
                            </div>
                          )}
                      </Wrapper>
                    )}
                  </div>

                  {/* Wallet Drawer */}
                  <MainDrawer
                    open={this.state.isNewTicket}
                    onClose={this.handleNewTicketDrawer}
                  >
                    <NewTicket
                      handleNewTicketDrawer={this.handleNewTicketDrawer}
                      handleDrawerAndApi={this.handleDrawerAndApi}
                      zendeskId={this.state.zendeskId}
                      isMobile={isMobile}
                      locale={locale}
                    />
                  </MainDrawer>

                  {/* Chat Drawer */}
                  <MainDrawer
                    open={this.state.isChatDrawer}
                    onClose={this.handleChatDrawer}
                  >
                    <HelpChat
                      handleChatDrawer={this.handleChatDrawer}
                      chatTicketData={chatTicketData}
                      zendeskId={zendeskId}
                      isMobile={isMobile}
                      locale={locale}
                    />
                  </MainDrawer>
                </Wrapper>
              ) : (
                <Wrapper>
                  <div>
                    <div className="row mx-0 headerCss py-1">
                      <div className="col px-0 d-flex">
                        <h3 className="MainHelp m-0">{locale.HelpCenter}</h3>
                      </div>
                      <div className="col-auto">
                      <Button className="HelpBtn"  onClick={() => this.handleNewTicketDrawer()}>
                            {locale.AddIssueBNT}
                      </Button>
                       
                      </div>
                    </div>
                    <div>
                      {Object.keys(userTickets)?.length > 0 &&
                        (userTickets["open"]?.length > 0 || userTickets["close"]?.length > 0) ? (
                        <Wrapper>
                          <div className="row mx-0 heightMain">
                            <div className="col-3 borderRight">
                              <div>
                                {Object.keys(userTickets).sort().reverse().map((type, index) => (
                                  userTickets[type]?.length > 0 && (
                                    <div className="pt-2">
                                      <div
                                        className="col-12 titleCss px-0"
                                        style={{
                                          color: index == 0 ? "#3BD327" : "#FC2626"
                                        }}
                                      >{type} {locale.Issues}</div>
                                      {userTickets[type].map((ticket, ind) => (
                                        <div
                                          className="coi-12 d-flex align-items-center justify-content-between ticketCss"
                                          style={{
                                            borderBottom: ind < userTickets[type].length - 1 ? "1px solid #EAEAEA" : "",
                                            background: hashValue == ticket.id ? "#F7E6DE" : ""
                                          }}
                                          onClick={() => this.handleWebChat(ticket)}
                                        >
                                          <div>
                                            <p className="issueHeading">{locale.IssueID} : <span style={{ fontWeight: "500" }}>{ticket.id}</span></p>
                                            <p className="dateCss">{moment(new Date(Number(ticket.timeStamp) * 1000)).format("D MMM YYYY, hh:mm a")}</p>
                                          </div>
                                          {/* <img src={Chevron_Left} height="14px" className=""/> */}
                                        </div>
                                      ))}
                                    </div>
                                  )
                                ))}
                              </div>
                            </div>
                            <div className="col-9">
                              {Object.keys(chatTicketData)?.length > 0 ? (
                                <HelpChat
                                  handleChatDrawer={this.handleChatDrawer}
                                  chatTicketData={chatTicketData}
                                  zendeskId={zendeskId}
                                  isMobile={isMobile}
                                />
                              ) : (
                                <div className="fixedClass webEmptyTicket text-center">
                                  <img src={EMPTY_TICKET} className="help_icon" alt=""/>
                                  <h6 className="mt-3">{locale.IssuesNotselect}</h6>
                                  {/* <p>There is no issues raised</p> */}
                                </div>
                              )}
                            </div>
                          </div>
                        </Wrapper>
                      ) : (
                        <div className="webEmptyTicket text-center">
                          <img src={EMPTY_TICKET} className="help_icon" alt=""/>
                          {/* <h6 className="mt-3">No Issues Found</h6> */}


                          <p className="mt-2 helpcenterf">{locale.NoIssues}</p>
                        </div>
                      )}

                    </div>
                  </div>
                  <Model open={this.state.isNewTicket} onClose={this.handleNewTicketDrawer}>
                    <NewTicket
                      handleNewTicketDrawer={this.handleNewTicketDrawer}
                      handleDrawerAndApi={this.handleDrawerAndApi}
                      zendeskId={this.state.zendeskId}
                      isMobile={isMobile}
                      locale ={locale}
                    />
                  </Model>
                </Wrapper>
              )}
              <style jsx>{`
                .fixedClass {
                  position: fixed;
                  width: 60vw;
                }
                .MainHelp {
                  font-family:${FONT_FAMILY2};
                  font-size:20px !important;

                }
                :global(.HelpBtn) {
                  background: #f6cd46;
                  width: 9vw;
                  font-family:${FONT_FAMILY2};
                  height: 40px;
                  color: #000000;
                  font-size: 18px;
                  -webkit-border-radius: 4px;
                  -moz-border-radius: 4px;
                  border-radius: 4px;
                  border: 1px solid#f6cd46;
                  text-transform: uppercase;
                }
                .crossImg {
                  position: absolute;
                  right: 22px;
                  top: 15px;
                  width: 13px;
                  cursor:pointer;
                }
                .headerCss {
                  // border-bottom: 1px solid #D8D9E6;
                  position: sticky;
                  top: 115px;
                  
                  z-index: 9;
                  background: #fff;
                }
                .helpcenterf{
                  font-size:1rem;
                }

                .borderRight {
                  border-right: 1px solid #D8D9E6;
                }

                .addIssueBtn :global(button) {
                  width: 13vw;
                  height: 42px;
                  border-radius: 30px;
                }

                .heightMain {
                  height: 75vh;
                }

                .webEmptyTicket {
                  padding: 150px 0;
                }

                .headerCss h3 {
                  font-size: 20px;
                  margin: auto 0;
                }

                .card_content {
                  width: 100vw;
                  padding-top: 113px;
                  padding-bottom: 30px;
                }

                .titleCss {
                  position: sticky;
                  top: ${isMobile ? "112px" : "162px"};
                  left: 0;
                  text-transform: capitalize;
                  font-size: 17px;
                  // font-weight: 500;
                  padding: 12px 15px;
                  background: #fff;
                }

                .searchBarCss {
                  position: fixed;
                  top: 52px;
                  left: 0;
                  z-index: 9;
                  background: #fff;
                }

                .inputBar {
                  width: 100%;
                  height: 45px;
                  border-radius: 30px;
                  border: 1px solid #F7F7F7;
                  background: #F7F8FF;
                  padding: 3px 20px 3px 44px;
                }

                .inputBar::placeholder {
                  color: #B6B8CE;
                  font-size: 14px;
                }

                .searchIconCss {
                  position: absolute;
                  top: 13px;
                  left: 15px;
                  width: 18px;
                }

                .ticketCss {
                  background: #F7F8FF;
                  padding: 15px;
                  cursor: pointer;
                }

                .issueHeading {
                  font-size: 17px;
                  margin: 0;
                }

                .dateCss {
                  color: #646464;
                  font-size: 13px;
                  margin: 0;
                }

                .notFoundCss {
                  position: fixed;
                  top: 50%;
                  left: 50%;
                  transform: translate(-50%, -50%);
                }

                .notFoundCss h6 {
                  font-size: 18px;
                  //font-weight: 600;
                  padding-top: 12px;
                  font-family: ${FONT_FAMILY};
                }

                .notFoundCss p {
                  color: #454848;
                  font-size: 12px;
                }

                :global(.Continue_btn > div > div > button) {
                  background: ${THEME_COLOR};
                  color: #2F2F2F;
                  width: 92%;
                  position: fixed;
                  bottom: 15px;
                }

                .no_card {
                  text-align: center;
                  display: flex;
                  justify-content: center;
                  flex-direction: column;
                  align-items: center;
                  height: 80vh;
                }

                .top_navigation {
                  position: sticky;
                  top: 0;
                  background: #fff;
                  zindex: 999;
                }
              `}</style>
            </Wrapper>
          );
       
  }
}

const mapStateToProps = state => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(HelpCenter));
