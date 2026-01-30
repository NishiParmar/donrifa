// Main React Components
import React from "react";
import Image from "../../components/image/image";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";
import { APP_STORE_ICON, PLAY_STORE_ICON } from "../../lib/config";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
import { connect } from "react-redux";

const EcomOfferHeader = (props) => {
  const [AppLinks, setAppLinks] = React.useState();

  const [loggedIn, setLoggedIn] = React.useState(false);
  const [isClient, setIsClient] = React.useState(false);
   const {locale} = props;
  

  React.useEffect(() => {
    setIsClient(true);
    setLoggedIn(isUserLoggedIn());
  }, []);

 

  React.useEffect(() => {
    handleFooterData();
  }, []);

const handleFooterData = async () => {
  const { getFooterData } = await import("../../services/city");
  getFooterData().then((data) => {
      setAppLinks(data && data.data && data.data.data[0]);
    })
    .catch((err) => {
      setAppLinks([]);
    });
};

  return (
    <Wrapper>
      <Wrapper>
        {props.ecomheader == null || props.ecomheader == undefined ? (
            ""
          ) : (
            <div className="col-12 ecom_offer">
              <div className="row ecom_offer_name align-items-center">
                <div
                  className="col-7 col-md-7 col-lg-7 col-xl-7 text-left"
                  style={{ paddingLeft: "30px" }}
                >{isClient && (
                  <p className="m-0 offer_text">
                      {loggedIn
                        ? props.ecomheader && props.ecomheader.afterLoginTitle
                        : props.ecomheader && props.ecomheader.title}{" "}
                      {!loggedIn && (
                        <a className="ecom_cursor">
                          : <span onClick={props.handleClickOpen}>{locale?.SIGNIN}</span> /<span onClick={props.handleSignOpen}>{locale?.SIGNUP}</span>
                        </a>
                      )}
                      <span className="pl-2">
                        <a target="_blank" href={AppLinks?.homepage?.androidAppLink}>
                          <Image
                            src={PLAY_STORE_ICON}
                            alt="APP_STORE_ICON"
                            className="appIcons"
                            priority
                          />
                        </a>
                      </span>
                      <span className="pl-3">
                        <a target="_blank" href={AppLinks?.homepage?.iosAppLink}>
                          <Image
                            src={APP_STORE_ICON}
                            alt="APP_STORE_ICON"
                            className="appIcons"
                            priority
                          />
                        </a>
                      </span>
                    </p>
                    )}
                </div>

                <div
                  className="col-5 col-md-5 col-lg-5 col-xl-5 text-right"
                  style={{ paddingRight: "30px" }}
                >
                  
                  <div
                    className="ecom_social"
                    dangerouslySetInnerHTML={{
                      __html: isClient ? props.ecomheader?.description ?? "" : "",
                    }}
                  />
                </div>
              </div>
              
            </div>
            )}
      </Wrapper>

      <style>{`
        .ecom_offer {
          height: 41px  !important;
          background-color: #2F2F2F;
        }

        .appIcons{
          height: 24px;
          width: 24px;
        }

        .ecom_offer_name {
          height: 41px ;
        }

        .ecom_cursor {
          cursor: pointer;
          color: #ffeb02 !important;
          text-transform: uppercase;
          //font-weight: 600;
          font-size: 0.922vw;
        }
        .ecom_social p {
          margin: 0 !important;
        }
        .ecom_social > span img {
          cursor: pointer;
        }

        .offer_text {
          font-size: 0.922vw;
          color: white;
          // font-weight: 500;
        }

        .cmn_intro {
          display: flex;
          align-items: center;
        }

        .cmn_intro > i {
          font-size: 21px;
        }

        .cmn_intro span {
          font-size: 0.922vw;
          // font-weight: 500;
          padding: 0 10px;
        }

        @media only screen and (min-width: 600px) and (max-width: 1000px) {
          .offer_text {
            font-size: 13px !important;
          }

          .icon_spacing > span {
            font-size: 12px !important;
          }
        }

        @media only screen and (min-width: 960px) and (max-width: 1024px) {
          .offer_text {
            font-size: 13px !important;
          }
        }
      `}</style>
    </Wrapper>
  );
}
const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(EcomOfferHeader);