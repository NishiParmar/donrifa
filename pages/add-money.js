import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Imported Components
import CircularProgressButton from "../components/loader/progress-loader";
import InputBox from "../components/input-box/input-box";
import ConfirmationDialog from "../containers/dialogs/confirmation-dialogs";
import StaticMobileHeader from "../containers/header/static-mobile-header";
import ActionResponseCheckout from "../containers/action-loaders/action-loader-checkout";
// Assect && Color
import {
    THEME_COLOR,
    WHITE_COLOR,
    DEFAULT_CURRENCY,
    DEFAULT_CURRENCY_INDIA,
    RIGHTARROW,
    New_right,
} from "../lib/config";

// Redux Components
import { connect } from "react-redux";




// Services Components
import {
    getUserCards,
    deleteCard,
    rechargeWallet,
} from "../services/payment";
import { getUserId } from "../lib/user-actions/getUserId";
import {
    setUserProfile,
    getUserProfile,
} from "../redux/actions/profile/profile";
// import { Router } from "express";
import Router from "next/router";
import { getAppConfig } from "../redux/actions/config/config";
import Head from "next/head";
import isEmpty from "lodash/isEmpty";
import { getCookie, setCookie } from "../lib/session";
import AthMovileWallete from "../containers/user-profile/wallet/athWalletePayments"
import { SHOW_SNACKBAR } from "../redux/actions/actionTypes";
const styles = (theme) => ({});

const unitoptions = [
    { value: DEFAULT_CURRENCY_INDIA, label: DEFAULT_CURRENCY_INDIA },
    { value: "dollar", label: "dollar" },
    { value: "rupee", label: "rupee" },
];

class AddMoney extends React.Component {
    state = {
        inputpayload: {},
        isfromvalid: true,
        WalletCard: false,
        Cardloading: false,
    };

    componentDidMount = () => {
        this.props.dispatch(getUserProfile());
        this.props.dispatch(getAppConfig());
        this.AthMovilTokeApiforPayment();
        
    };

    AthMovilTokeApiforPayment = async () => {
        if( isEmpty(getCookie("ATHPtoken")) || getCookie("ATHPtoken") == "undefined") {
          const atHPaymentService = await import('../services/athMovilToken');
          atHPaymentService.ATHMovileToken()
          .then((data) => {
            let PublickToken = data?.data?.data?.publicToken
            setCookie("ATHPtoken",PublickToken);
        
          })
          .catch((error)=>{
            console.log("errro",error)
          })
        }
      
      }

    // Used for User Wallet Balance
    handleOnchangeInput = () => (e) => {
        this.setState({ rechargeAmount: e.target.value }, () => {
            //   this.props.WalletValue(this.state.rechargeAmount);
            this.setState({ isfromvalid: false });
        });
    };

    // Used for User Wallet Balance
    handleOnchangeInputWallet = () => (e) => {
        this.setState({ rechargeAmount: e.target.value }, () => {
            this.setState({ isfromvalid: false });
        });
    };

    // used to create inputpayload for selection inputs and append to inputpayload
    handleOnSelectInput = (name, fieldname) => (e) => {
        let inputControl = e.value;
        this.setState(
            {
                [name]: inputControl,
            },
            () => {
                let temppayload = this.state.inputpayload;
                temppayload[fieldname] = this.state[fieldname] + this.state[name];
                this.setState({
                    inputpayload: temppayload,
                });
            }
        );
    };

    handleOpenCard = () => {
        this.setState({ WalletCard: true });
    };
    handleRozarpay = () => {
        this.RazorPay()

    }
    handleErrResponseActions = () => {
        this.ActionLoader.dialogClose();
    };
    RazorPay = () => {
        const {
            userProfileData,
            myCart,
            PromotionData,
            FinalAmountCart,
            pointChecked,
            bonusPoint,
            cartMainValue,
        } = this.props;



        // let userAmount = convertToFloat(FinalAmountCart, 2);
        // let amount = userAmount * 100;

        var options = {
            key: `${this.props.appConfig ? this.props.appConfig.razorPayKeyId : "rzp_test_jYMzLuqNBmUhtP"}`, // Enter the Key ID generated from the Dashboard
            amount: parseInt(this.state.rechargeAmount) * 100, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
            currency: "INR",
            name: userProfileData ? userProfileData.firstName + " " + userProfileData.lastName : "",
            description: "Transaction",
            image: `https://cdn.shoppd.net/FileData/0/0/1644474411954.png`,

            //This is a sample Order ID. Pass the `id` obtained in the response of Step 1
            handler: async response => {
                setTimeout(() => {
                    window.history.back()
                    Router.back()
                }, 1500)
                let payment_id = response.razorpay_payment_id;

                this.setState(
                    {

                    },
                    () => {
                        this.ActionLoader.openDialog();
                    }
                );

                this.setState(
                    {
                        successMsg: "Wallet Recharged Successfuly",
                        actionErrMsg: null,
                        loadingMsg: null,
                    },
                    () => {

                    }
                );
                // this.setState({ razorPay: payment_id }, () => Router.back());

            },
            prefill: {
                name: userProfileData ? userProfileData.firstName + " " + userProfileData.lastName : "",
                email: userProfileData && userProfileData.email,
                contact: userProfileData && userProfileData.mobile,
            },
            notes: {
                razorPayOrderId: "",
                paymentAction: 2,
                userType: 1,
                userId:
                    userProfileData && userProfileData.userId
                        ? userProfileData.userId
                        : getCookie("uid"),
                amount: parseInt(this.state.rechargeAmount), // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
                currency: "INR",
            },
            theme: {
                color: `${THEME_COLOR}`,
            },
        };

        var rzp1 = new window.Razorpay(options);
        rzp1.open();
        rzp1.on("payment.failed", (response) => {
            // alert(response.error.code); 
            // alert(response.error.description);
            // alert(response.error.source);
            // alert(response.error.step);
            alert(response.error.reason);
            // alert(response.error.metadata.order_id);
            // alert(response.error.metadata.payment_id);
            // this.ActionLoader.openDialog();
            // this.setState(
            //     {
            //         successMsg: null,
            //         actionErrMsg: "Wallet Recharged Failed !",
            //         loadingMsg: null,
            //     },
            //     () => {
            //     }
            // );
        });
    };
    handleCloseCard = () => {
        this.setState({ WalletCard: false }, () => {
            this.getUserCardsFunc();
            //   this.props.onClose();
        });
    };

    handleConfirmation = () => {
        this.wishListRef.openmodal();
    };

    handleConfirmationClose = () => {
        this.wishListRef.closemodal();
    };
    handleResponseActions = () => {
        this.ActionLoader.dialogClose();
        setTimeout(() => {
            window.history.back()
            Router.back()
        }, 1500)
    };

    rechargeWalletWithAthmovile = (amount) => {
        this.props.dispatch({
          type: SHOW_SNACKBAR, 
          data:{
            message: `${amount} ${this.props.userProfileData?.currencyCode} Recharge Wallet succesfully`,
            variant: "success",
            vertical: "bottom",
            horizontal: "left",
            timeout: 3000,
            open: true,
          }
        });
        setTimeout(() => {
            Router.back();
        }, 1500)
    }
    render() {
        const { classes, userProfileData, PaymentWallet, locale } = this.props;
        return (
            <Context.Consumer>
                {(context) => {
                    return (
                        <Wrapper>
                            <Head>
                                <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
                            </Head>
                            <div className="wallet_content">
                                {/* Header Module */}

                                {this.props.PaymentWallet ? (
                                    <StaticMobileHeader
                                        HeaderName={locale?.AddMoney}
                                        onClose={() => Router.back()}
                                        img={RIGHTARROW}
                                    />
                                ) : (
                                    <StaticMobileHeader
                                        HeaderName={locale?.AddMoney}
                                        onClose={() => Router.back()}
                                        img={RIGHTARROW}
                                    />
                                )}

                                {/* Body Module */}
                                <div className="pb-3 col-12 amountRow">
                                    <p className="m-0 money_title">{locale?.EnterAmount}</p>
                                    <div className="mt-2 row position-relative">
                                        <div className="col pr-0">
                                            {this.props.PaymentWallet ? (
                                                <InputBox
                                                    className="inputBox"
                                                    name="rechargeAmount"
                                                    onChange={this.handleOnchangeInputWallet(
                                                        "rechargeAmount"
                                                    )}
                                                    type="number"
                                                    inputMode='numeric'
                                                    autoFocus={true}
                                                    inputmode="numeric"
                                                />
                                            ) : (
                                                <InputBox
                                                    className="inputBox"
                                                    name="rechargeAmount"
                                                    onChange={this.handleOnchangeInput("rechargeAmount")}
                                                    type="number"
                                                    inputMode='numeric'
                                                    autoFocus={true}
                                                    inputmode="numeric"
                                                />
                                            )}
                                        </div>
                                        <div className="col-auto pl-0">
                                            <span className="Inr_module">
                                                {userProfileData && userProfileData.currencySymbol
                                                    ? userProfileData.currencySymbol
                                                    : ""}
                                            </span>
                                        </div>
                                    </div> 
                                </div>

                                {/* ATH MOVILE PAYMENT WALLETE BUTTON */}
                                {this.state.rechargeAmount > 0 && (
                                    <Wrapper>
                                        <div className="col-12 btnBar">
                                        <AthMovileWallete amount={this.state.rechargeAmount} rechargeWalletWithAthmovile={this.rechargeWalletWithAthmovile}/>
                                        </div>
                                    </Wrapper>
                                )}

                                {/* btn Module */}
                                {/* <div className="col-12 btnBar">

                                    <div className="Continue_btn">
                                        <CircularProgressButton
                                            buttonText={locale?.continue}
                                            disabled={this.state.isfromvalid}
                                            onClick={
                                                this.state.rechargeAmount <= 100
                                                    ? this.handleConfirmation
                                                    : this.handleRozarpay
                                            }
                                        />
                                    </div>

                                </div> */}
                            </div>

                            {/* Add Money Drawer */}
                            <ActionResponseCheckout
                                onRef={(ref) => (this.ActionLoader = ref)}
                                handleResponseActions={this.handleResponseActions}
                                handleErrResponseActions={this.handleErrResponseActions}
                                loadingMsg={this.state.loadingMsg}
                                actionErrMsg={this.state.actionErrMsg}
                                successMsg={this.state.successMsg}
                                top={0}
                                circleColor="#1ed25f"
                                preventDialogClose={true}
                                currentIcon={New_right}
                                fromPayment={true}
                            />

                            <ConfirmationDialog
                                onRef={(ref) => (this.wishListRef = ref)}
                                message={`${locale?.minimunAmountMsg} ${userProfileData && userProfileData.currencyCode
                                    ? userProfileData.currencyCode
                                    : ""
                                    }`}
                                onConfirmation={this.handleConfirmationClose}
                                onCancellation={this.handleConfirmationClose}
                                confirmButtonText={locale?.Ok}
                            />

                            <style jsx>{`
                .wallet_content {
                  width: 100vw;
                }
                .amountRow {
                  padding-top: 70px;
                }
                .Inr_module {
                  align-items: center;
                  background-color: #f3f3f3;
                  border: 1px solid #c3c3c3 !important;
                  border-radius: 24px;
                  box-shadow: none;
                  cursor: default;
                  display: flex;
                  font-size: 13px;
                  width: 60px;
                  height: 100%;
                  justify-content: center;
                  border-left: none;
                  position: absolute;
                  right: 16px;
                }
                :global(.inputBox :focus-visible){
                    outline: none !important;
                }
                :global(.Continue_btn > div > div > button) {
                  background: ${THEME_COLOR};
                  color: #2F2F2F;
                  width: 92%;
                  position: fixed;
                  bottom: 15px;
                  padding: 10px 16px !important;
                  border-radius: 24px;
                }
                .btnBar {
                  position: fixed;
                  bottom: 5px;
                }
                .money_title {
                  font-size: 21px;
                  //font-weight: 600;
                }

                :global(.inputBox) {
                  width: 100%;
                  border: 1.1px solid;
                  height: 37px;
                  border-radius: 24px ;
                  padding: 0 15px;
                  border: 1px solid #c3c3c3 !important;
                  box-shadow: none;
                  cursor: default;
                  display: flex;
                  font-size: 13px;
                  justify-content: center;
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
        appConfig: state.appConfig
    };
};

export default connect(mapStateToProps)(withStyles(styles)(AddMoney));
