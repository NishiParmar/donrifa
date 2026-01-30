import React from "react";
import _JSXStyle from "styled-jsx/style";
import {
  Business_icon,
  Group_Icon,
  Wallet_Pay,
  BLACK_COLOR,
  Theme_Yellow,
} from "../../lib/config";
import MobileSearchbar from "../../components/pedija-mobile-searchbar/searchbar";
import { getCookie } from "../../lib/session";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
import { getUserId } from "../../lib/user-actions/getUserId";
import { seacrhService } from "../../services/servicecity";
import { getUserCards, getUserWallet } from "../../services/payment";
import WalletMobile from "../../containers/Profile/mobile-view/wallet-drawer/wallet";
import MainDrawer from "../Drawer/Drawer";
import Login from "../../pages/user";
import { connect } from "react-redux";
import AddMoney from "../../containers/Profile/mobile-view/wallet-drawer/add-money";
import SelectCard from "../../containers/Profile/mobile-view/wallet-drawer/select-card";
import NoCard from "../../containers/Profile/mobile-view/wallet-drawer/no-card";
import SaveCard from "../../containers/Profile/mobile-view/wallet-drawer/card-from";
import AddCart from "../../containers/Profile/mobile-view/wallet-drawer/add-card";

class MobileWallet extends React.Component {
  state = {
      walletApiData: "",
      wallet: false, 
      Login: false, 
      AddMoney:false,
      UserCard: false,
      AddCard: false,
      noCard: false,
      SaveCard: false,
  };
  
  componentDidMount() {
    this.getWalletDetail();
  }

  getWalletDetail = () => {
    getUserWallet(getUserId()).then((data) => {
      this.setState({ walletApiData: data && data.data && data.data.data });
    });
  };

  handleWalletDrawer = () => {
    isUserLoggedIn()
      ? this.setState({ wallet: !this.state.wallet })
      : this.handleLogin();
  };

  searchServiceData = (event) => {
    let params1 = {
      lat: getCookie("lat"),
      long: getCookie("long"),
      search: event.target.value,
    };

    seacrhService(params1)
      .then((response) => {
        this.props.changeServiceData(response);
      })
      .catch((err) => {
      });
  };

  handleLogin = () => {
    this.setState({ Login: !this.state.Login });
  };

  OpenDrawer = name => {
    this.setState({ [name]: true });
  };

  // Common Close Drawer
  closeSectionDrawers = name => {
    this.setState({ [name]: false }, () => {
      switch (name) {
        case "AddCard":
          this.getUserCardsFunc();
          break;

        case "AddMoney":
          this.getWalletDetail();
          break;
      }
    });
  };

   // Getting Wallet Value from Child to Parent
   WalletValue = data => {
    this.setState({ UserWalletAmount: data });
  };

  // Get Card API Call
  // getUserCardsFunc = () => {
  //   getUserCards(getUserId())
  //     .then(data => {
  //       this.setState({ userCards: data.data.data, Cardloading: true });
  //     })
  //     .catch(err => {
  //       this.setState({ userCards: [] });
  //     });
  //   };

  render() {
    let { userProfileData } = this.props;
    const { walletApiData } = this.state;
    const walletInfo =
      walletApiData && walletApiData.walletData && walletApiData.walletData[0];

    return (
      <>
        <div className="row">
          <div className="col-12 mainDiv">
            <div className="walletBg d-flex justify-content-between align-items-center">
              <img src={Wallet_Pay} alt="icon" className="icon pl-3" />
              <div className="qrCode">
                <img src={Group_Icon} alt="" />
              </div>
              <div className="pr-3" onClick={this.handleWalletDrawer}>
                <p className="m-0 balance">Your Balance</p>
                <div className="d-flex align-items-center justify-content-end">
                  <img
                    src={Business_icon}
                    alt="wallet"
                    className="business pr-1"
                  />
                  {isUserLoggedIn() ? (
                    <p className="balanceM m-0 font-weight-bold">
                      {walletInfo && walletInfo.currency}{" "}
                      {walletInfo && walletInfo.balance}
                    </p>
                  ) : (
                    <p className="balanceM m-0 font-weight-bold">INR 0</p>
                  )}
                </div>
              </div>
            </div>
          </div>
          {/* search for services  */}
          {/* <div className="col-12 pt-4">
            <div className="d-flex align-items-center inputForm">
              <MobileSearchbar searchServiceData={this.searchServiceData} />
            </div>
          </div> */}
        </div>

        <MainDrawer open={this.state.wallet} onClose={this.handleWalletDrawer}>
          <WalletMobile
            onClose={this.handleWalletDrawer}
            Isopen={this.OpenDrawer}
            walletApiData={this.state.walletApiData}
            getWalletDetail={this.getWalletDetail}
          />
        </MainDrawer>

        {/* Login Module */}

        <MainDrawer open={this.state.Login} onClose={this.handleLogin}>
          <Login
            MobileClose={this.handleLogin}
            // Isopen={this.OpenDrawer}
            MobileView={"true"}
          />
        </MainDrawer>

        {/* Add Money Drawer */}
        <MainDrawer
          open={this.state.AddMoney}
          onClose={this.closeSectionDrawers.bind(this, "AddMoney")}
        >
          <AddMoney
            onClose={this.closeSectionDrawers}
            Isopen={this.OpenDrawer}
            WalletValue={this.WalletValue}
          />
        </MainDrawer>

         {/* UserCard Drawer */}
         <MainDrawer
            open={this.state.UserCard}
            onClose={this.closeSectionDrawers.bind(this, "UserCard")}
          >
            <SelectCard
              onClose={this.closeSectionDrawers}
              Isopen={this.OpenDrawer}
              UserWalletAmount={this.state.UserWalletAmount}
              userCards={this.state.userCards}
              getUserCardsFunc={this.getUserCardsFunc}
              Cardloading={this.state.Cardloading}
              getWalletDetail={this.getWalletDetail}
            />
          </MainDrawer>

          {/* No Card Drawer */}
          <MainDrawer
            open={this.state.noCard}
            onClose={this.closeSectionDrawers.bind(this, "noCard")}
          >
            <NoCard
              onClose={this.closeSectionDrawers}
              Isopen={this.OpenDrawer}
              userCards={this.state.userCards}
              getUserCardsFunc={this.getUserCardsFunc}
              Cardloading={this.state.Cardloading}
            />
          </MainDrawer>

        {/* Add Card Drawer */}
        <MainDrawer
          open={this.state.AddCard}
          onClose={this.closeSectionDrawers.bind(this, "AddCard")}
        >
          <AddCart
            onClose={this.closeSectionDrawers}
            Isopen={this.OpenDrawer}
            getUserCardsFunc={this.getUserCardsFunc}
          />
        </MainDrawer>

        {/* Saved Card Drawer */}
        <MainDrawer
          open={this.state.SaveCard}
          onClose={this.closeSectionDrawers.bind(this, "SaveCard")}
        >
          <SaveCard
            onClose={this.closeSectionDrawers}
            Isopen={this.OpenDrawer}
          />
        </MainDrawer>

        <style jsx>{`
          .mainDiv {
            margin-top: 85px;
          }
          .border {
            border: 1px solid black;
          }
          .icon {
            height: 20px;
          }
          .walletBg {
            height: 50px;
            background: ${BLACK_COLOR};
            box-shadow: 0px 5px 15px #b916e029;
            border-radius: 6px;
          }
          .qrCode {
            left: 43%;
            position: absolute;
            background: ${Theme_Yellow};
            width: 62px;
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 0;
            padding: 0;
            border-radius: 50%;
            height: 65px;

            border: 2px solid #fff;
          }
          .balance {
            color: #fff;
            font-size: 13px;
          }
          .balanceM {
            color: #b8960b;
            font-size: 13px;
          }
          .inputForm {
            background: #f7f7f7;
            border-radius: 3px;
            height: 35px;
            border: 1px solid #e3e3e3;
          }
        `}</style>
      </>
    );
  }
}

const mapStateToProp = (state) => {
  return {
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProp)(MobileWallet);
