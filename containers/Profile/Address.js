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
import { Delete, Edit, FONT_FAMILY, FONT_FAMILY3_REGULAR, StoreImg } from "../../lib/config";

const styles = () => ({});

class Address extends React.Component {
  render() {
    const { classes } = this.props;

    return (
      <Context.Consumer>
        {context => {
          return (
            <Wrapper>
              <div>
                <ProfileHeader name={context.locale.ManageAddress} />

                {/* Box Module */}
                <div className="p-0 mt-4 col-12">
                  <div className="row">
                    <div className="col-4">
                      <div className="delivery_address">
                        <p className="mb-1">Add New Address</p>
                        <p className="m-0">
                          8617, Mayent Tunnel, Luciefurt, Connecticult, 98856,
                          Unites State, Minor
                        </p>
                        <div className="pt-4 row">
                          <div className="col-5">
                            <button>{context.locale.AddNew}</button>
                          </div>
                          <div className="col text-right">
                            <img src={Edit} alt=""/>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="delivery_address">
                        <p className="mb-1">Home</p>
                        <p className="m-0">
                          8617, Mayent Tunnel, Luciefurt, Connecticult, 98856,
                          Unites State, Minor
                        </p>
                        <div className="pt-4 row">
                          <div className="col-5">
                            <button className="selectedaddress">
                              {context.locale.Selected}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="delivery_address">
                        <p className="mb-1">Work</p>
                        <p className="m-0">
                          8617, Mayent Tunnel, Luciefurt, Connecticult, 98856,
                          Unites State, Minor
                        </p>
                        <div className="pt-4 row">
                          <div className="col-5">
                            <button>{context.locale.SelectAddress}</button>
                          </div>
                          <div className="col-7">
                            <div className="row float-right">
                              <div className="col-auto">
                                <img src={Edit} alt=""/>
                              </div>
                              <div className="col-auto">
                                <img src={Delete} alt=""/>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Box Module */}
                  <div className="py-4 row">
                    <div className="col-4">
                      <div className="delivery_address">
                        <p className="mb-1">Work</p>
                        <p className="m-0">
                          8617, Mayent Tunnel, Luciefurt, Connecticult, 98856,
                          Unites State, Minor
                        </p>
                        <div className="pt-4 row">
                          <div className="col-5">
                            <button>{context.locale.SelectAddress}</button>
                          </div>
                          <div className="col-7">
                            <div className="row float-right">
                              <div className="col-auto">
                                <img src={Edit} alt=""/>
                              </div>
                              <div className="col-auto">
                                <img src={Delete} alt=""/>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <style jsx>{`
                .delivery_address {
                  border: 1px solid transparent;
                  padding: 20px;
                  background-color: rgb(255, 255, 255);
                  box-shadow: rgba(0, 0, 0, 0.1) 0px 5px 10px;
                  border-radius: 15px;
                }

                .delivery_address p:nth-child(1) {
                  font-size: 16px;
                  font-family: ${FONT_FAMILY2};
                }

                .delivery_address p:nth-child(2) {
                  color: #7a7a7a;
                  font-size: 14px;
                  font-weight: inherit;
                }

                .delivery_address button {
                  border: 2px solid #505050;
                  color: #505050;
                  background: white;
                  border-radius: 20px;
                  font-size: 14px;
                  width: 100%;
                  padding: 5px 0;
                  // font-weight: 500;
                  cursor: pointer;
                }

                .selectedaddress {
                  background: #6973bf !important;
                  color: #fff !important;
                  border: 1px solid #fff !important;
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

export default connect(mapStateToProps)(withStyles(styles)(Address));
