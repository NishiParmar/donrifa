import React, { Component } from 'react'
import moment from "moment";
import _JSXStyle from "styled-jsx/style";
import Wrapper from '../../../../hoc/wrapper'
import { RIGHTARROW, THEME_COLOR, WHITE_COLOR } from '../../../../lib/config';
import StaticMobileHeader from "../../../header/static-mobile-header";
import CircularProgressButton from "../../../../components/loader/progress-loader";
import { getHelpChatHistory, sendOtherMessages } from '../../../../services/help-center-api';
import CircularUnderLoad from '../../../../components/loader/circular-loader';
import DetailDrawer from './detail-drawer';
import MainDrawer from "../../../../components/Drawer/Drawer";
import { connect } from 'react-redux';

export class HelpChat extends Component {
  state = {
    lastMsg: "",
    chatData: {},
    chatLoading: true,
  }

  componentDidMount() {
    this.handleChartHistory()
  }

  componentDidUpdate(prevProps) {
    if(prevProps.chatTicketData != this.props.chatTicketData) {
      this.setState({
        chatLoading: true,
      }, () => this.handleChartHistory())
    }
  }

  handleChartHistory = () => {
    const { chatTicketData } = this.props
    let obj = {
      id: chatTicketData?.id ?? ""
    }
    getHelpChatHistory(obj)
    .then((res) => {
      let editedData = {
        ...res?.data?.data,
        events: res?.data?.data?.events.reverse()
      } 
      this.setState({
        chatData: editedData,
        chatLoading: false,
        msgLoading: false,
      })
    })
    .catch((error) => {
      this.setState({
        chatLoading: false,
        msgLoading: false,
      })
    })
  }

  handleNewMsg = () => {
    this.setState({
      msgLoading: true
    })
    const { chatTicketData, zendeskId } = this.props

    let obj = {
      id: chatTicketData?.id?.toString(),
      body: this.state.lastMsg,
      author_id: zendeskId
    }

    if(this.state.lastMsg != "") {
      sendOtherMessages(obj)
      .then((res) => {
        this.setState({
          lastMsg: ""
        }, () => this.handleChartHistory())
      })
      .catch((error) => {})
    }
  }

  handleMsgChange = (event) => {
    this.setState({
      lastMsg: event.target.value 
    })
  }

  handleKeyPress = (event) => {
    if(event?.key == "Enter") this.handleNewMsg()
  }

  handleDetailDrawer = () => {
    this.setState({
      isDetailDrawer: !this.state.isDetailDrawer
    })
  }

  render() {
    const { chatData } = this.state
    const { zendeskId, isMobile, chatTicketData, locale  } = this.props
    const { msgLoading, chatLoading } = this.state

    console.log('locale =>',locale);
    

    return (
      <Wrapper>
        {isMobile ? (
          <Wrapper>
            <StaticMobileHeader 
              img={RIGHTARROW} 
              HeaderName={(
                Object.keys(chatData)?.length > 0 && <div>
                  <p className="issueHeading">{locale?.IssueID} : <span style={{fontWeight: "600"}}>{chatData?.ticket_id}</span></p>
                  <p className="dateCss">{moment(new Date(Number(chatData?.timeStamp) * 1000)).format("D MMM YYYY, hh:mm a")}</p>
                </div>
              )} 
              onClose={this.props.handleChatDrawer}
            >
              <div
                className="col-2 text-right detailText"
                onClick={this.handleDetailDrawer}
              >
                {locale?.Detail}
              </div>
            </StaticMobileHeader>
            <div className='chatMainWrapper'>
              {chatLoading ? (
                <div className="loaderCss">
                  <CircularUnderLoad thickness={3} />
                </div>
              ) : ""}
              {chatData?.events?.length > 0 && chatData?.events.map((message, index) => (
                <div>
                  <div>
                    <p
                      className='msgCss'
                      style={{
                        background: message.author_id == zendeskId ? "#F7F8FF" : THEME_COLOR,
                        color: message.author_id == zendeskId ? "#000" : "#fff",
                        borderRadius: message.author_id == zendeskId ? "15px 15px 0" : "0 15px 15px",
                        border: message.author_id == zendeskId ? "" : "1px solid #F77A5D",
                        margin: message.author_id == zendeskId ? "0 0 0 auto" : "0 auto 0 0",
                      }}
                    >
                      {message.body}
                    </p>
                  </div>
                  <p
                    style={{
                      textAlign: message.author_id == zendeskId ? "right" : "left",
                      fontSize: "13px",
                      fontWeight: "500",
                      paddingTop: "4px"
                    }}
                  >
                    {moment(new Date(Number(message.timeStamp) * 1000)).format("hh:mm a")}
                  </p>
                </div>
              ))}
              {/* Send Btn and input Module */}
              {Object.keys(chatData)?.length > 0 && (
                <div 
                  className="col-12 py-3 input_module"
                  style={{
                    background: chatData?.type == "open" ? "#fff" : "#F7F8FF"
                  }}
                >
                  {chatData?.type == "open" ? (
                    <div className="row">
                      <div className="pr-0 col-9">
                        <input 
                          type="text" 
                          className="user_text" 
                          placeholder={locale?.TypeMessage}
                          onChange={this.handleMsgChange}
                          value={this.state.lastMsg}
                          onKeyPress={this.handleKeyPress} 
                        />
                      </div>
                      <div className="col-3">
                        <div className="send_chat">
                          <CircularProgressButton
                            buttonText={locale?.sendBTN}
                            onClick={() => this.handleNewMsg()}
                            loading={msgLoading}
                          />
                        </div>
                      </div>
                    </div>
                  ) : chatData?.type != "" ? (
                    <div className='resolveMsgCss'>
                      {`${locale?.YourIssueHas} ${chatData?.type}`}
                    </div>
                  ) : ""}
                </div>
              )}
            </div>

            {/* Wallet Drawer */}
            <MainDrawer
              open={this.state.isDetailDrawer}
              onClose={this.handleDetailDrawer}
            >
              <DetailDrawer
                chatData={chatData}
                handleDetailDrawer={this.handleDetailDrawer}
                locale={locale}
              />
            </MainDrawer>
          </Wrapper>
        ) : (
          <Wrapper>
            <div className='pt-3'>
              {chatLoading ? (
                <div className="webLoaderCss">
                  <CircularUnderLoad thickness={3} />
                </div>
              ) : (
                <Wrapper>
                  {chatData?.events?.length > 0 ? (
                    <Wrapper>
                      {chatTicketData && (
                        <div className='d-flex align-items-center justify-content-between chatHedding'>
                          <div>
                            <p className="issueHeading">{locale?.IssueID} : <span style={{fontWeight: "500"}}>{chatTicketData.id}</span></p>
                            <p className="dateCss">{moment(new Date(Number(chatTicketData.timeStamp) * 1000)).format("D MMM YYYY, hh:mm a")}</p>
                          </div>
                          {/* <div className='detailLabel'>Detail</div> */}
                        </div>
                      )}
                      <div className='chatMainWrapper webWrapper'>
                        {chatData?.events.map((message, index) => (
                          <div>
                            <div>
                              <p
                                className='msgCss'
                                style={{
                                  background: message.author_id == zendeskId ? "#F7F8FF" : THEME_COLOR,
                                  color: message.author_id == zendeskId ? "#000" : "#fff",
                                  borderRadius: message.author_id == zendeskId ? "15px 15px 0" : "0 15px 15px",
                                  border: message.author_id == zendeskId ? "" : "1px solid #F77A5D",
                                  margin: message.author_id == zendeskId ? "0 0 0 auto" : "0 auto 0 0",
                                }}
                              >
                                {message.body}
                              </p>
                            </div>
                            <p
                              style={{
                                textAlign: message.author_id == zendeskId ? "right" : "left",
                                fontSize: "13px",
                                fontWeight: "500",
                                paddingTop: "4px"
                              }}
                            >
                              {moment(new Date(Number(message.timeStamp) * 1000)).format("hh:mm a")}
                            </p>
                          </div>
                        ))}
                      </div>
                    </Wrapper>
                  ) : ""}
                </Wrapper>
              )}

              {Object.keys(chatData)?.length > 0 && (
                <div 
                  className="col-12 py-3 web_input_module"
                  style={{
                    background: chatData?.type == "open" ? "#fff" : "#F7F8FF"
                  }}
                >
                  {chatData?.type == "open" ? (
                    <div className="row">
                      <div className="pr-0 col">
                        <input 
                          type="text" 
                          className="user_text" 
                          placeholder={locale?.TypeMessage}
                          onChange={this.handleMsgChange}
                          value={this.state.lastMsg}
                          onKeyPress={this.handleKeyPress} 
                        />
                      </div>
                      <div className="col-auto">
                        <div className="send_chat">
                          <CircularProgressButton
                            buttonText={locale?.sendBTN}
                            onClick={() => this.handleNewMsg()}
                            loading={msgLoading}
                          />
                        </div>
                      </div>
                    </div>
                  ) : chatData?.type != "" ? (
                    <div className='resolveMsgCss'>
                      {`${locale?.YourIssueHas} ${chatData?.type}`}
                    </div>
                  ) : ""}
                </div>
              )}
            </div>
          </Wrapper>
        )}

        <style jsx>{`
        .webWrapper {
          position: fixed;
          width: 61vw;
          height: 76vh;
        }
        .chatMainWrapper {
          width: ${isMobile ? "100vw" : ""};
          height: ${isMobile ? "100vh" : ""};
          padding: ${isMobile ? "70px 15px" : "80px 15px 120px 15px"};
          display: flex;
          flex-direction: column-reverse;
          overflow-y: scroll;
        }
        .chatHedding {
          background: #F7F8FF;
          padding: 15px;
          position: fixed;
          width: 60vw;
          z-index: 10;
        }

        .detailLabel {
          color: ${THEME_COLOR};
          font-size: 14px;
          // font-weight: 500;
        }
        .issueHeading {
          font-size: 15px;
          margin: 0;
        }
        .dateCss {
          color: #646464;
          font-size: 12px;
          margin: 0;
        }
        .webLoaderCss {
          position: fixed;
          top: 50%;
          left: 40%;
          width: 60vw;
          text-align: center;
        }
        .loaderCss {
          position: fixed;
          top: 20%;
          left: 50%;
          transform: translate(-50%, -50%);
        }
        .msgCss {
          margin: 0;
          padding: 20px;
          max-width: 80vw;
          font-size: 13px;
          width: fit-content;
        }
        .detailText {
          color: ${THEME_COLOR};
          font-size: 13px;
        }

        .web_input_module {
          position: fixed;
          bottom: 0px;
          width: 61vw;
        }

        .input_module {
          position: fixed;
          bottom: 0px;
          left: 0;
        }

        :global(.input_module button) {
          width: 100%;
          height: 45px;
          border-radius: 30px;
        }

        .resolveMsgCss {
          color: ${THEME_COLOR};
          font-size: 15px;
          text-align: center;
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
    )
  }
}

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(HelpChat)