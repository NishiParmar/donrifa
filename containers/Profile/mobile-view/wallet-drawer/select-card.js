import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import {
  RadioGroup,
  FormControl,
  FormControlLabel,
  Radio,
  Box,
} from "@material-ui/core";
import { withStyles } from "@material-ui/core/styles";
import CircularProgress from "@material-ui/core/CircularProgress";

// Imported Components
import MobileHeader from "../../../../components/mobile-header/header";
import CircularProgressButton from "../../../../components/loader/progress-loader";
import WalletConfirm from "../../../user-profile/wallet/wallet-confirm";
import Model from "../../../../components/model/model";

// Assect && Color
import {
  THEME_COLOR,
  WHITE_COLOR,
  NO_CARD,
  DEFAULT_CURRENCY_INDIA,
  VisaCard,
  Card,
  AmericanCard,
  CardPlaceholder,
  FLOW_TYPE,
} from "../../../../lib/config";

// Redux Components
import { connect } from "react-redux";

// Services Components
import {
  getUserCards,
  getUserWallet,
  rechargeWallet,
} from "../../../../services/payment";
import { getUserId } from "../../../../lib/user-actions/getUserId";
import AddCard from "./add-card";
import MainDrawer from "../../../../components/Drawer/Drawer";
import CustomSnackbars from "../../../../components/snackbar/snackbar";

const styles = () => ({
  radioRoot: {
    width: "2px !important",
    height: "2px !important",
    margin: "10px",
  },
  checked: {
    color: `${THEME_COLOR} !important`,
  },
  label: {
    fontSize: "10px",
    width: "100%",
  },
  formControl: {
    width: "100%",
  },
  labelRoot: {
    padding: "5px 0",
    borderBottom: `2px dotted #f8f8f8`,
  },
});

class SelectCard extends React.Component {
  state = {
    isfromvalid: true,
    loading: false,
    CardAdd: false,
  };

  // Main Wallet Close Drawer
  handleClose = () => {
    this.props.onClose("UserCard");
    this.props.onClose("AddMoney");
    this.props.getUserCardsFunc();
    this.props.getWalletDetail();
  };

  // Radio Button Module
  handleChangeCard = (event) => {
    this.setState(
      { SelectCard: event.target.checked, CardID: event.target.value },
      () => {
        if (this.state.SelectCard) {
          this.setState({ isfromvalid: false });
        } else {
          this.setState({ isfromvalid: false });
        }
      }
    );
  };

  rechargeWalletFunc = () => {
    this.handleModel(); // close Drawer
    const { userProfileData } = this.props;

    this.setState({ loading: true });

    let payload = {
      cardId: this.state.CardID,
      currency:
        userProfileData && userProfileData.currencyCode
          ? userProfileData.currencyCode || "US$"
          : "US$",
      amount: this.props.UserWalletAmount,
    };

    rechargeWallet(payload)
      .then(() => {
        this.setState({ loading: false });
        this.props.PaymentWallet ? this.props.onClose() : this.handleClose();
        const {locale} = this.props;
        let snackBarConfig = {
          message: `${locale?.Added} ${payload.currency} ${payload.amount} ${locale?.WalletSuccessfully}`,
          variant: "success",
          timeout: 2000,
          horizontal: "center",
          vertical: "bottom",
        };

        this.props.PaymentWallet
          ? ""
          : this.props.handleSnackbar(snackBarConfig);
      })
      .catch(() => {
        this.setState({ loading: false });
        const {locale} = this.props;
        let snackBarConfig = {
          message: locale?.RechargeFailedMsg,
          variant: "error",
          timeout: 2000,
          horizontal: "center",
          vertical: "bottom",
        };

        this.props.PaymentWallet
          ? ""
          : this.props.handleSnackbar(snackBarConfig);
      });
  };

  // Add Card Drawer Open
  handleCardOpen = () => {
    this.setState({ CardAdd: true });
  };

  // Add Card Drawer Close
  handleCardClose = () => {
    this.setState({ CardAdd: false }, () => {
      this.props.getUserCardsFunc();
    });
  };

  handleModel = () => {
    this.setState({
      isModel: !this.state.isModel,
    });
  };

  render() {
    const { classes, userCards, Cardloading, locale } = this.props;
    const { loading } = this.state;

    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <div className="wallet_content">
                {/* Header Module */}
                {this.props.PaymentWallet ? (
                  <MobileHeader
                    Headername={locale?.SelectCard}
                    icon="fa fa-arrow-left"
                    onClose={this.props.onClose}
                  />
                ) : (
                  <MobileHeader
                    Headername={locale?.SelectCard}
                    icon="fa fa-arrow-left"
                    onClose={this.handleClose}
                  />
                )}

                {/* btn Module */}
                {userCards && userCards.length > 0 ? (
                  ""
                ) : (
                  <div className="row m-0">
                    {this.props.PaymentWallet ? (
                        <span
                          className="add_newcard"
                          onClick={this.handleCardOpen}
                        >
                          {locale?.AddCard}
                      </span>
                      // ""
                    ) : (
                      <div className="col-12 add_moneybtn">
                        <CircularProgressButton
                          buttonText={locale?.AddCard}
                          onClick={this.props.Isopen.bind(this, "AddCard")}
                        />
                      </div>
                    )}
                  </div>
                )}

                {Cardloading ? (
                  <Wrapper>
                    {/* Card Module */}
                    <div className="col-12">
                      <div className="Saved_CardSec">
                        <FormControl
                          classes={{ root: classes.formControl }}
                          component="fieldset"
                        >
                          <RadioGroup
                            name="Cards"
                            onChange={(e) => this.handleChangeCard(e)}
                          >
                            {userCards && userCards.length > 0 ? (
                              userCards.map((data, index) => (
                                <FormControlLabel
                                  labelPlacement="start"
                                  key={index}
                                  classes={{
                                    root: classes.labelRoot,
                                    label: classes.label,
                                  }}
                                  value={data.id}
                                  control={
                                    <Radio
                                      classes={{
                                        root: classes.radioRoot,
                                        checked: classes.checked,
                                      }}
                                    />
                                  }
                                  label={
                                    <div className="row align-items-center Select_Card">
                                      <div className="col-2">
                                        {data.brand == "visa" ? (
                                          <img
                                            src={VisaCard}
                                            width="25px"
                                            alt=""
                                          ></img>
                                        ) : data.brand == "mastercard" ? (
                                          <img src={Card} width="25px" alt=""></img>
                                        ) : data.brand == "amex" ? (
                                          <img
                                            src={AmericanCard}
                                            width="25px" 
                                            alt=""
                                          ></img>
                                        ) : (
                                          ""
                                        )}
                                      </div>
                                      <div className="p-0 col-5">
                                        <p className="m-0">
                                          **** **** **** {data.last4}{" "}
                                        </p>
                                      </div>
                                      <div className="p-0 col-4 text-center">
                                        <p className="m-0">
                                          {data.exp_month} / {data.exp_year}
                                        </p>
                                      </div>
                                    </div>
                                  }
                                />
                              ))
                            ) : (
                              <div className="col-12 no_card">
                                <img src={CardPlaceholder} width="50%" alt=""/>{" "}
                                {/*NO_CARD*/}
                                <p className="m-0 pt-2">{locale?.NoCardFound}</p>
                              </div>
                            )}
                          </RadioGroup>
                        </FormControl>
                      </div>
                    </div>

                    {/* Add Card Module */}
                    {userCards && userCards.length > 0 && (
                      <div className="col-12">
                        {this.props.PaymentWallet ? (
                            <span
                              className="add_newcard"
                              onClick={this.handleCardOpen}
                            >
                              {locale?.AddCard}
                          </span>
                          // ""
                        ) : (
                          <span
                            className="add_newcard"
                            onClick={this.props.Isopen.bind(this, "AddCard")}
                          >
                            {locale?.AddCard}
                          </span>
                        )}
                      </div>
                    )}

                    {userCards && userCards.length > 0 ? (
                      <div className="row w-100 m-0 addbtn">
                        {this.props.PaymentWallet ? (
                          <div className="col-12 add_moneybtn">
                            <CircularProgressButton
                              buttonText={locale?.AddMoney}
                              loading={loading}
                              onClick={this.handleModel}
                              disabled={this.state.isfromvalid}
                            />
                          </div>
                        ) : (
                          <div className="col-12 add_moneybtn">
                            <CircularProgressButton
                              buttonText={locale?.AddMoney}
                              loading={loading}
                              onClick={this.handleModel}
                              // onClick={this.props.Isopen.bind(this, "AddMoney")}
                              disabled={this.state.isfromvalid}
                            />
                          </div>
                        )}
                      </div>
                    ) : (
                      ""
                    )}
                  </Wrapper>
                ) : (
                  <div className="card_loading">
                    <CircularProgress />
                  </div>
                )}

                {/* Add Card Drawer */}
                <MainDrawer
                  open={this.state.CardAdd}
                  onClose={this.handleCardClose}
                >
                  <AddCard
                    handleCloseCard={this.handleCardClose}
                    PaymentWallet={this.props.PaymentWallet}
                    PaymentCard={true}
                    locale={locale}
                  />
                </MainDrawer>

                <Model open={this.state.isModel} onClose={this.handleModel}>
                  <WalletConfirm
                    closemodel={this.handleModel}
                    rechargeWalletFunc={this.rechargeWalletFunc}
                    rechargeLoading={false}
                    UserWalletAmount={this.props.UserWalletAmount}
                    userProfileData={this.props.userProfileData}
                    locale={locale}
                  />
                </Model>
              </div>

              <style jsx>{`
                .wallet_content {
                  width: 100vw;
                  height: 100vh;
                }

                :global(.add_moneybtn > div > div > button) {
                  background: ${THEME_COLOR};
                  color: ${WHITE_COLOR};
                  width: 100%;
                  padding: 10px 16px !important;
                }

                .addbtn {
                  position: absolute;
                  bottom: 0;
                }

                .Select_Card > div > p {
                  font-size: 15px;
                }

                :global(.MuiFormControlLabel-labelPlacementStart) {
                  margin-left: 0;
                }

                .card_loading {
                  height: 90%;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                }

                .Saved_CardSec {
                  padding: 10px 0;
                }

                .add_money {
                  position: fixed;
                  bottom: 0;
                }

                .no_card {
                  min-height: 72vh;
                  height: 100%;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  flex-direction: column;
                }

                .add_newcard {
                  border: 1px solid ${THEME_COLOR};
                  padding: 5px 15px;
                  color: ${THEME_COLOR};
                }

                :global(.card_number) {
                  font-size: 15px;
                  //font-weight: 600;
                }

                .CvvInput {
                  width: 50px;
                  height: 30px;
                  text-align: center;
                  margin: 0 10px;
                  letter-spacing: 1px;
                }

                .CvvInput:focus {
                  color: ${THEME_COLOR};
                  border: 1px solid ${THEME_COLOR};
                  outline: 0;
                }

                .Saved_CardSec > .SubmitBtn > button {
                  width: 100%;
                  margin: 10px 0;
                  background: ${THEME_COLOR};
                  color: ${WHITE_COLOR};
                  text-transform: capitalize;
                  font-weight: lighter !important;
                }

                .Saved_CardSec > .SubmitBtn > button:focus,
                .Saved_CardSec > .SubmitBtn > button:active {
                  outline: none;
                }

                .Saved_CardSec > .SubmitBtn {
                  position: relative;
                }

                .Saved_CardSec > .SubmitBtn > button img {
                  width: 14px;
                  margin: 0 20px 2px 0;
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

export default connect(mapStateToProps)(withStyles(styles)(SelectCard));
