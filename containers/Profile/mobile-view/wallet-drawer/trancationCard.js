import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import CircularProgress from "@material-ui/core/CircularProgress";

// Imported Components
import MobileHeader from "../../../../components/mobile-header/header";
import { convertToFloat } from "../../../../lib/math/convertToFloat";
import { formatDate } from "../../../../lib/date-operation/date-operation";

// Assect && Color
import {
  DEBIT,
  CREDIT,
  FONT_FAMILY,
  BONUS_POINT,
  WALLET_ICON,
  DEBIT_TICKET,
} from "../../../../lib/config";

const getIcon = (type) => {
  return type === "CREDIT" ? CREDIT : DEBIT;
};

class TrancationCard extends React.Component {
  render() {
    const { classes, walletHistory, ticketWalletHistory, type, isTicket, Loading, userProfileData, locale } =
      this.props;
    const { data } = walletHistory || {};
    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              {Loading ? (
                <div className="loader_content">
                  <CircularProgress size={50} />
                </div>
              ) : (
                <Wrapper>
                  {isTicket ?
                    <div>
                      {ticketWalletHistory && ticketWalletHistory.length > 0
                        ? ticketWalletHistory.map((wallet) => (
                          <div>
                            <div className="pt-4 row">
                              <div className="col-auto pr-0 text-left">
                                <div className="d-flex justify-content-center backShadow mb-1">
                                  {/* {wallet.currency == "EARN_COIN" ? (
                                    <img src={BONUS_POINT} width="14" />
                                  ) : (
                                    )} */}
                                  <img src={WALLET_ICON} width="12" alt=""/>
                                </div>
                              </div>
                              <div className="col pl-2 text-left d-flex align-items-center">
                                <p className="m-0 tran_id">
                                  {locale?.TxnID}: ******{wallet.transactionid.slice(-6)}
                                </p>
                              </div>
                              <div className="col-auto text-right">
                                <img src={getIcon(wallet.transactiontype == DEBIT_TICKET ? 'DEBIT' : 'CREDIT')} alt=""/>
                              </div>
                            </div>

                            <div className="pb-3 row">
                              <div className="col-8">
                                {/* <p className="m-0 user_name">{wallet.currency} {convertToFloat(wallet.amount, 2)}</p> */}
                                <p className="m-0 user_name">
                                  {locale?.Tickets}:{" "}{wallet.ticketcount}
                                </p>
                                <p className="m-0 user_name">
                                  {locale?.description}:{" "}{wallet.description}
                                </p>
                                <p className="m-0 user_date">
                                  {locale?.DATE}:{" "}
                                  {formatDate(
                                    wallet.created_at,
                                    "DD/MM/YYYY HH:mm a"
                                  )}
                                </p>
                              </div>
                              <div className="col text-right d-flex justify-content-end align-items-end">
                                {/* <p className="m-0 total_money">
                              
                                  {userProfileData &&
                                    userProfileData.currencyCode}{" "}
                                  {convertToFloat(wallet.amount, 2)}
                                </p> */}
                              </div>
                            </div>
                          </div>
                        ))
                        : ""}

                      {!ticketWalletHistory || (ticketWalletHistory && ticketWalletHistory.length < 1) ? (
                        <div className="noTransaction">
                          <p>{locale?.NoTrans}</p>
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                    :
                    <div>
                      {data && data.length > 0
                        ? data.map((wallet) => (
                          <div>
                            <div className="pt-4 row">
                              <div className="col-auto pr-0 text-left">
                                <div className="d-flex justify-content-center backShadow mb-1">
                                  {wallet.currency == "EARN_COIN" ? (
                                    <img src={BONUS_POINT} width="14" alt=""/>
                                  ) : (
                                    <img src={WALLET_ICON} width="12" alt=""/>
                                  )}
                                </div>
                              </div>
                              <div className="col pl-2 text-left d-flex align-items-center">
                                <p className="m-0 tran_id">
                                  {locale?.TxnID}: ******{wallet.txnid.slice(-6)}
                                </p>
                              </div>
                              <div className="col-auto text-right">
                                <img src={getIcon(wallet.txntypetext)} alt=""/>
                              </div>
                            </div>

                            <div className="pb-3 row">
                              <div className="col-8">
                                {/* <p className="m-0 user_name">{wallet.currency} {convertToFloat(wallet.amount, 2)}</p> */}
                                <p className="m-0 user_name">
                                  {wallet.description}
                                </p>
                                <p className="m-0 user_date">
                                  {locale?.DATE}:{" "}
                                  {formatDate(
                                    wallet.txntimestamp,
                                    "DD/MM/YYYY HH:mm a"
                                  )}
                                </p>
                              </div>
                              <div className="col text-right d-flex justify-content-end align-items-end">
                                <p className="m-0 total_money">
                                  {/* {wallet.currency}{" "} */}
                                  {wallet.currencySymbol}{" "}
                                  {convertToFloat(wallet.amount, 2)}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))
                        : ""}

                      {!data || (data && data.length < 1) ? (
                        <div className="noTransaction">
                          <p>{locale?.NoTrans}</p>
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                  }
                </Wrapper>
              )}

              <style jsx>{`
                .tran_id {
                  font-size: 13px;
                  font-weight: normal;
                }
                .backShadow {
                  border-radius: 50%;
                  width: 21px;
                  height: 21px;
                  box-shadow: rgb(5 5 5 / 6%) 0px 1px 2px 3px;
                }
                .loader_content {
                  height: 85vh;
                  width: 38vw;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                }

                .user_name {
                  font-size: 11px;
                  // font-weight: 500;
                }

                .user_date {
                  font-size: 11px;
                  color: #707070;
                  font-weight: normal;
                }

                .total_money {
                  font-size: 13px;
                  //font-weight: 600;
                }

                .noTransaction {
                  height: 55vh;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  flex-direction: column;
                }

                .noTransaction p {
                  margin: 20px 0;
                }

                .noTransaction img {
                  width: 130px;
                }

                :global(.MuiTypography-body1) {
                  font-family: ${FONT_FAMILY};
                }
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

export default TrancationCard;
