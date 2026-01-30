import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Imported Components
import MobileHeader from "../../../../components/mobile-header/header";

// Assect && Color
import { DEBIT, CREDIT } from "../../../../lib/config";

// Redux Components
import { connect } from "react-redux";

const styles = theme => ({});

class CreditTranWallet extends React.Component {
  state = {};

  render() {
    const { classes } = this.props;

    return (
      <Context.Consumer>
        {context => {
          return (
            <Wrapper>
              {/* Debit Module */}
              <div className="pt-2 pb-3 row">
                <div className="col-8 text-left">
                  <p className="m-0 tran_id">Transaction ID: DR123456</p>
                  <p className="m-0 tran_id">BOOKING ID: GL98HS</p>
                </div>
                <div className="col-4 text-center">
                  <img src={DEBIT} alt=""/>
                </div>
              </div>

              <div className="pb-3 row">
                <div className="col-8">
                  <p className="m-0 user_name">USD 484.63</p>
                  <p className="m-0 user_date">DATE: 24/JUNE/2019 20:42</p>
                </div>
                <div className="col-4 text-center">
                  <p className="m-0 total_money">USD 484.63</p>
                </div>
              </div>

              {/* Credit Module */}
              <div className="pt-2 pb-3 row">
                <div className="col-8 text-left">
                  <p className="m-0 tran_id">Transaction ID: DR123456</p>
                  <p className="m-0 tran_id">BOOKING ID: GL98HS</p>
                </div>
                <div className="col-4 text-center">
                  <img src={CREDIT} alt=""/>
                </div>
              </div>

              <div className="pb-3 row">
                <div className="col-8">
                  <p className="m-0 user_name">USD 484.63</p>
                  <p className="m-0 user_date">DATE: 24/JUNE/2019 20:42</p>
                </div>
                <div className="col-4 text-center">
                  <p className="m-0 total_money">USD 484.63</p>
                </div>
              </div>

              <style jsx>{`
                .tran_id {
                  font-size: 13px;
                  font-weight: normal;
                }

                .user_name {
                  font-size: 15px;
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
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

const mapStateToProps = state => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale
  };
};

export default connect(mapStateToProps)(withStyles(styles)(CreditTranWallet));
