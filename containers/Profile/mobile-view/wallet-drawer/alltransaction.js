import MobileHeader from "../../../../components/mobile-header/header";
import React, { Component } from "react";
import AllTranWallet from "./all-wallet-trancation";
import NormalTabs from "../../../../components/tabs/normal-tabs";
import Wrapper from "../../../../hoc/wrapper";
import CircularProgress from "@material-ui/core/CircularProgress";
import _JSXStyle from "styled-jsx/style";
import { FONT_FAMILY2 } from "../../../../lib/config";

class Alltransaction extends Component {
  componentDidMount() {
    this.props.getcashbonusHistory();
  }

  handletabss = (data) => {
    if (data == 0) {
      this.props.getcashbonusHistory();
    } else if (data == 1) {
      this.props.handleWalletTab();
    } else if (data == 2) {
      this.props.handleTicketWalletTab();
    } else if (data == 3) {
      this.props.handlewalletEarningTab();
    }
  };

  render() {
    const {
      walletHistory,
      ticketWalletHistory,
      handleWalletTab,
      handleTicketWalletTab,
      handlewalletEarningTab,
      Loading,
      AllHistory,
      webView,
      userProfileData,
      locale
    } = this.props;
    const All = (
      <AllTranWallet
        Loading={Loading}
        type={0}
        AlldataTab={true}
        handleWalletTab={AllHistory}
        walletHistory={AllHistory}
        userProfileData={userProfileData}
        locale ={locale}
      />
    );
    const CashWallet = (
      <AllTranWallet
        Loading={Loading}
        subtabs={true}
        handleWalletTab={handleWalletTab}
        walletHistory={walletHistory}
        userProfileData={userProfileData}
        locale ={locale}
      />
    );

     const TicketWallet = (
      <AllTranWallet
        Loading={Loading}
        subtabs={true}
        handleTicketWalletTab={handleTicketWalletTab}
        ticketWalletHistory={ticketWalletHistory}
        userProfileData={userProfileData}
        locale ={locale}
      />
    );
    const RewardBouns = (
      <AllTranWallet
        Loading={Loading}
        subtabs={true}
        handleWalletTab={handlewalletEarningTab}
        walletHistory={walletHistory}
        userProfileData={userProfileData}
        locale ={locale}
      />
    );

    return (
      <Wrapper>
        {Loading ? (
          <div className="loader_content">
            <CircularProgress size={50} />
          </div>
        ) : (
          <div>
            {/* Header Module */}
            {webView ? (
              <h4 className="text-left" style={{fontSize:"19px",fontFamily:FONT_FAMILY2}}>{locale.RecentTransactions}</h4>
            ) : (
              <MobileHeader
                Headername={locale?.RecentTransactions}
                icon="fa fa-arrow-left"
                onClose={this.props.onClose}
                isBorderNone={true}
              />
            )}

            {/* Tabs Module */}
            <div className="py-0 col-12">
              <NormalTabs
                onTabChange={(event) => this.handletabss(event)}
                tabs={[
                  { label: locale.All },
                  { label: locale.CashWallet },
                  { label: locale.TicketWallet },
                  { label: locale.Mycredits },
                ]}
                tabContent={[
                  { content: All },
                  { content: CashWallet },
                  { content: TicketWallet },
                  { content: RewardBouns },
                ]}
              />
            </div>
          </div>
        )}
        <style jsx>{`
          .loader_content {
            height: 85vh;
            width: 38vw;
            display: flex;
            justify-content: center;
            align-items: center;
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default Alltransaction;
