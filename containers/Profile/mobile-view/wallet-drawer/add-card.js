// Main React Components
import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Img && Color
import { Stripe_Key } from "../../../../lib/config";

// Imported Components
import MobileHeader from "../../../../components/mobile-header/header";
import CardForm from "./card-from";

// Stripe Components
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

// Redux Components
import { connect } from "react-redux";

let stripePromise;

const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(Stripe_Key);
  }
  return stripePromise;
};

// const stripePromise = loadStripe(Stripe_Key);

class AddCart extends React.Component {
  state = {
    loading: false,
  };

  // To go Add Card Drawer
  handleGoBack = () => {
    this.props.onClose("AddCard");
  };

  // After Succcess Responce of Card It Redirect to Cart Drawer
  handleCardBack = () => {
    this.props.onClose("SaveCard");
  };

  render() {
    const { loading } = this.state;
    const { locale } = this.props;
    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <div className="card_content">
                {/* Header Module */}
                {this.props.PaymentCard ? ( // Props if user Come here from payment page
                  <MobileHeader
                    Headername={locale?.AddCard}
                    icon="fa fa-arrow-left"
                    onClose={this.props.handleCloseCard}
                  />
                ) : (
                  <MobileHeader
                    Headername={locale?.AddCard}
                    icon="fa fa-arrow-left"
                    onClose={this.handleGoBack}
                  />
                )}

                {/* Stripe Card Module */}
                <div className="p-3 col-12">
                  {/* <Elements stripe={stripePromise}> */}
                  <Elements stripe={getStripe()}>
                    <CardForm
                      props={this.props}
                      ConfigDataKeyData={this.props.ConfigDataKeyData}
                      handleCardBack={this.handleCardBack}
                      handleCloseCard={this.props.handleCloseCard}
                      PaymentCard={this.props.PaymentCard}
                      showSnackbar={this.props.showSnackbar}
                      PaymentWallet={this.props.PaymentWallet}
                      locale={locale}
                    // handleCardClose={this.props.handleCardClose}
                    />
                  </Elements>
                </div>
              </div>

              <style jsx>{`
                .card_content {
                  width: 100vw;
                  height: calc(100vh - 58px);
                }

                .no_card {
                  height: 90vh;
                  margin: 0 auto;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                }

                .add_card {
                  width: 100%;
                  height: 225px;
                  background: linear-gradient(
                    to bottom,
                    #40404e 0%,
                    #373738 100%
                  );
                  border-radius: 8px;
                }

                .main_title {
                  font-size: 17px;
                  color: #fff;
                  //font-weight: 600;
                }

                :global(.inputFields) {
                  border: 1px solid #5f5f5f;
                  background: linear-gradient(
                    to left,
                    #40404e 0%,
                    #373738 100%
                  );
                  color: #fff;
                  height: 40px;
                  padding: 0 10px;
                  width: 100%;
                  border-radius: 4px;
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
  };
};

export default connect(mapStateToProps)(AddCart);
