import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Redux Components
import { connect } from "react-redux";

// Imported Components
import ProfileHeader from "../../components/profile-header/ProfileHeader";

// Images
import { Delete, Edit, StoreImg } from "../../lib/config";

const styles = () => ({});

class Payment extends React.Component {
  render() {
    const { classes } = this.props;

    return (
      <Context.Consumer>
        {context => {
          return (
            <Wrapper>
              <div>
                <ProfileHeader name={context.locale.Payments} />

                {/* Current Coin Module  */}
                <div className="coincotainer">
                  <div className="user_coin">
                    <p className="m-0">{context.locale.CurrentCredit}</p>
                    <h4 className="m-0">$ 0.00</h4>
                    <button>{context.locale.RecentTransaction}</button>
                  </div>
                </div>

                {/* Card Add Module */}
                <div className="my-5 row justify-content-center">
                  <div className="col-10">
                    <div className="row">
                      <div className="col-5">
                        <div className="pay_coin">
                          <p className="m-0">{context.locale.PayUsingCard}</p>
                          <input
                            type="text"
                            className="d-block"
                            placeholder="Enter Card Details"
                          />
                          <button>{context.locale.AddNewCard}</button>
                        </div>
                      </div>
                      <div className="col-5">
                        <div className="pay_coin">
                          <p className="m-0">{context.locale.PayAmount}</p>
                          <input
                            type="text"
                            className="d-block"
                            placeholder="Enter Amount"
                          />
                          <button>{context.locale.Confirm}</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <style jsx>{`
                .coincotainer {
                  display: table;
                  width: 100%;
                  border-bottom: 1px solid #d5d5d5;
                }

                .user_coin {
                  text-align: center;
                  height: 300px;
                  display: table-cell;
                  vertical-align: middle;
                }

                .user_coin p {
                  color: #7d7d7d;
                  // font-weight: 500;
                  font-size: 18px;
                }

                .user_coin h4 {
                  padding: 15px 0px;
                  font-size: 32px;
                }

                .user_coin button {
                  border: 2px solid rgb(80, 80, 80);
                  color: rgb(80, 80, 80);
                  background: white none repeat scroll 0% 0%;
                  border-radius: 20px;
                  font-size: 14px;
                  padding: 5px 20px;
                  // font-weight: 500;
                  cursor: pointer;
                }

                .pay_coin {
                  border: 1px solid transparent;
                  padding: 25px 20px;
                  background-color: rgb(255, 255, 255);
                  box-shadow: rgba(0, 0, 0, 0.1) 0px 5px 10px;
                  border-radius: 15px;
                }

                .pay_coin p {
                  font-size: 16px;
                  // font-weight: 500;
                  margin-bottom: 5px !important;
                }

                .pay_coin input {
                  border: 1px solid #bfbfbf;
                  margin-bottom: 10px;
                  padding: 5px 10px;
                  font-size: 14px;
                }

                .pay_coin button {
                  border: 2px solid rgb(80, 80, 80);
                  color: rgb(80, 80, 80);
                  background: white none repeat scroll 0% 0%;
                  border-radius: 20px;
                  font-size: 12px;
                  padding: 5px 20px;
                  // font-weight: 500;
                  text-transform: uppercase;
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

export default connect(mapStateToProps)(withStyles(styles)(Payment));
