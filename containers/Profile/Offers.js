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
import { NoOffers } from "../../lib/config";

const styles = () => ({});

class Offers extends React.Component {
  render() {
    return (
      <Context.Consumer>
        {context => {
          return (
            <Wrapper>
              <div>
                <ProfileHeader name={context.locale.Offers} />

                {/* No Data Found */}
                <div className="nodata_found text-center">
                  <img src={NoOffers} className="py-2" width="170px" alt=""/>
                  <p>{context.locale.NoOffer}</p>
                </div>
              </div>

              <style jsx>{`
                .nodata_found {
                  position: absolute;
                  top: 30%;
                  left: 40%;
                }

                .nodata_found p {
                  font-size: 16px;
                  // font-weight: 500;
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

export default connect(mapStateToProps)(withStyles(styles)(Offers));
