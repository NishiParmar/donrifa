import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import CircularProgress from '@material-ui/core/CircularProgress';

// Imported Components
import MobileHeader from "../../../../components/mobile-header/header";
import ConfirmationDialog from "../../../../containers/dialogs/confirmation-dialogs";

// Assect && Color
import { THEME_COLOR, NO_CARD, Delete, VisaCard, Card, AmericanCard, FONT_FAMILY } from "../../../../lib/config";

// Redux Components
import { connect } from "react-redux";

const styles = theme => ({});

class NoCart extends React.Component {
  state = {};

  // Close Drawer
  handleClose = () => {
    this.props.onClose("noCard");
  };

  // Delete Card
  openDeleteCard = (data) => {
    this.setState({ cardToDelete: data }, () => {
      this.DeleteCardConf.openmodal();
    });
  }

  // Delete Card API Call
  deleteCardFunc = () => {
    // const { id } = this.state.cardToDelete;
    // deleteCard(id)
    //   .then((data) => {
    //     this.props.getUserCardsFunc();
    //     this.closeDeleteCard();
    //   })
    //   .catch((err) => {
    //   })
  }

  closeDeleteCard = (data) => {
    this.DeleteCardConf.closemodal();
  }

  render() {
    const { classes, userCards, Cardloading, locale } = this.props;

    return (
      <Context.Consumer>
        {context => {
          return (
            <Wrapper>
              <div className="card_content">
                {/* Header Module */}
                <MobileHeader
                  Headername={locale?.BDCDCARDS}
                  icon="fa fa-arrow-left"
                  onClose={this.handleClose}
                />

                {/* btn Module */}
                <div className="pt-3 pb-2 col-12 Continue_btn">
                  <button className="add-card-btn" onClick={this.props.Isopen.bind(this, "AddCard")}>{locale?.AddNewCard}</button>
                </div>

                {Cardloading ?
                  <Wrapper>
                    {/* title Module */}
                    <div className="py-2 col-12">
                      <p className="m-0 save_cardtitle">{locale?.SavedCards}</p>
                    </div>

                    {/* Card Module */}
                    <div className="pb-3 col-12">
                      <div className="card_container">
                        {userCards && userCards.length > 0 ? userCards.map((data, index) => (
                          <div className="saved_cards" key={index}>
                            <div className="m-0 row align-items-center">
                              <div className="col-2">
                                {data.brand == "visa" ?
                                  <img src={VisaCard} width="25px" alt=""></img>
                                  : data.brand == "mastercard" ?
                                    <img src={Card} width="25px" alt=""></img>
                                    : data.brand == "amex" ?
                                      <img src={AmericanCard} width="25px" alt=""></img>
                                      : ''}
                              </div>
                              <div className="p-0 col-5">
                                <p className="m-0">**** **** **** {data.last4} </p>
                              </div>
                              <div className="p-0 col-3 text-center">
                                <p className="m-0">{data.exp_month} / {data.exp_year}</p>
                              </div>
                              <div className="col-2 text-right">
                                <img className="delete_icon" src={Delete} onClick={this.openDeleteCard.bind(this, data)} alt=""/>
                              </div>
                            </div>
                          </div>
                        )) :
                          <div className="col-12 no_card">
                            <img src={NO_CARD} alt=""/>
                            <p className="m-0 pt-2">{locale?.NoCardFound}</p>
                          </div>
                        }
                      </div>
                    </div>
                  </Wrapper>
                  :
                  <div className="card_loading">
                    <CircularProgress />
                  </div>
                }
              </div>

              {/* Delete Conform Module */}
              <ConfirmationDialog
                onRef={ref => (this.DeleteCardConf = ref)}
                title={locale?.DeleteCard}
                message={
                  locale?.DeleteCardMsg
                }
                onConfirmation={this.deleteCardFunc}
                onCancellation={this.closeDeleteCard}
              />

              <style jsx>{`
                .card_content {
                  width: 100vw; 
                  height: 100vh;
                }

                .add-card-btn {
                  background: white;
                  color: ${THEME_COLOR};
                  height: 40px;
                  width: 100%;
                  border: 1px solid ${THEME_COLOR};
                  border-radius: 4px;
                }

                .no_cardmobile {
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  height: 100%;
                }

                .save_cardtitle {
                  font-family: ${FONT_FAMILY};
                  font-size: 16px;
                }

                .no_card {
                  text-align: center;
                  display: flex;
                  justify-content: center;
                  flex-direction: column;
                  align-items: center;
                  height: 80vh;
                }

                .card_loading {
                  height: 90%;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                }

                .saved_cards {
                  box-shadow: 0 2px 3px 0px rgba(0, 0, 0, 0.2);
                  margin-top: 20px;
                }

                .saved_cards > div {
                  height: 50px;
                }
                
                .delete_icon {
                  width: 17px;
                  height: 17px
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

export default connect(mapStateToProps)(withStyles(styles)(NoCart));
