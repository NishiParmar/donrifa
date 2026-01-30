import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import CircularProgress from "@material-ui/core/CircularProgress";

// Imported Components
import { convertToFloat } from "../../../../lib/math/convertToFloat";
import { formatDate } from "../../../../lib/date-operation/date-operation";

// Assect && Color
import {
  DEBIT,
  CREDIT,
  FONT_FAMILY,
  BONUS_POINT,
  WALLET_ICON,
  THEME_COLOR,
  FONT_FAMILY_NEWS,
  FONT_FAMILY2,
} from "../../../../lib/config";

// Imported Components
import NormalTabs from "../../../../components/tabs/normal-tabs";
import TrancationCard from "./trancationCard";

const getIcon = (type) => {
  return type === "CREDIT" ? CREDIT : DEBIT;
};

class AllTranWallet extends React.Component {
  render() {
    const {
      classes,
      walletHistory,
      ticketWalletHistory,
      type,
      Loading,
      handleWalletTab,
      handleTicketWalletTab,
      AlldataTab,
      userProfileData,
      locale,
    } = this.props;

    const { data } = walletHistory || {};
    console.log('data =>',data);
    
    const All = (
      <TrancationCard
        Loading={Loading}
        type={0}
        walletHistory={walletHistory}
        ticketWalletHistory={ticketWalletHistory}
        isTicket={handleTicketWalletTab ? true : false}
        userProfileData={userProfileData}
        locale={locale}
      />
    );

    const Credit = (
      <TrancationCard
        Loading={Loading}
        type={1}
        walletHistory={walletHistory}
        ticketWalletHistory={ticketWalletHistory}
         isTicket={handleTicketWalletTab ? true : false}
        userProfileData={userProfileData}
        locale={locale}
      />
    );

    const Debit = (
      <TrancationCard
        Loading={Loading}
        type={2}
        walletHistory={walletHistory}
        ticketWalletHistory={ticketWalletHistory}
        isTicket={handleTicketWalletTab ? true : false}
        userProfileData={userProfileData}
        locale={locale}
      />
    );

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
                  <div className="innerTab">
                    {this.props.subtabs && (
                      <NormalTabs
                        onTabChange={handleTicketWalletTab ? handleTicketWalletTab :handleWalletTab}
                        stylee={{
                          border: `1px solid #AEAEC5`,
                          margin: "5px",
                          maxHeight: "20px",
                          minHeight: "34px",
                          minWidth: "50px",
                          width: "20",
                          padding: " 0px 15px",
                          color: '#AEAEC5',
                          borderRadius: '33px'
                        }}
                        innerSec={true}
                        tabs={[
                          { label: locale.All },
                          { label: locale.Credit },
                          { label: locale.Debit },
                        ]}
                        tabContent={[
                          { content: All },
                          { content: Credit },
                          { content: Debit },
                        ]}
                      />
                    )}

                    {AlldataTab && (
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
                                      {locale.TxnID}: ******
                                      {wallet.txnid.slice(-6)}
                                    </p>
                                  </div>
                                  <div className="col-auto text-right">
                                    <img src={getIcon(wallet.txntypetext)} alt=""/>
                                  </div>
                                </div>

                                <div className="pb-3 row border-bottom">
                                  <div className="col-8">
                                    <p className="m-0 user_name">
                                      {wallet.description}
                                    </p>
                                    <p className="m-0 user_date">
                                      {locale.DATE}:{" "}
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
                            <p>{locale.NoTrans}</p>
                          </div>
                        ) : (
                          ""
                        )}
                      </div>
                    )}
                  </div>
                </Wrapper>
              )}

              <style jsx>{`
                .tran_id {
                  font-size: 13px;
                  font-family:${FONT_FAMILY}
                  font-weight: normal;
                }

                :global(.innerTab .MuiTabs-root){
                  border-bottom: none !important;
                  padding: 10px 0px;
                }
                .backShadow {
                  border-radius: 50%;
                  width: 21px;
                  height: 21px;
                  box-shadow: rgb(5 5 5 / 6%) 0px 1px 2px 3px;
                }
                :global(.innerTab .MuiTab-textColorInherit.Mui-selected) {
                  background: white !important;
                  border-color: ${THEME_COLOR}!important;
                  color: ${THEME_COLOR};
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
                }

                .user_date {
                  font-size: 11px;
                  color: #888888;
                  font-family:${FONT_FAMILY_NEWS};
                }

                .total_money {
                  font-size: 16px;
                  font-family:${FONT_FAMILY2};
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

export default AllTranWallet;
