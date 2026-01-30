import React from "react";
import _JSXStyle from "styled-jsx/style";
import CustomLink from "../../components/link/link";
import { PROD_LIST_PAGE, OFFERS_URL } from "../../fixtures/path/path";
import Wrapper from "../../hoc/wrapper";

const Offer = (props) => {
  const { offer, index, className, isMobile } = props;


  if (isMobile) {
    return (
      <Wrapper>
        <div
          className={className ? className : "col-md-4 itemOfferSec px-2"}
          key={"offersec-" + index}
        >
          <div className="col-12 itemOfferSecInner px-1">
            <CustomLink
              key={"offersec-" + index}
              href={`${PROD_LIST_PAGE}/${OFFERS_URL}/${offer.offerName}/o_id/${offer.offerId}`.replace(
                /%/g,
                "-percentage"
              )}
            >
              <div className="col-12 itemOfferSec pr-0">
                <div
                  className="col-12 itemOfferSecInner"
                  title={offer.offerName}
                >
                  <div className="row itemOfferSecRow align-items-center offerBanner">
                    <img src={offer.webimages} width="100%" height="100%" alt=""/>
                  </div>
                </div>
              </div>
            </CustomLink>
          </div>
        </div>
        <style jsx>
          {`
            .itemOfferSecRow {
              height: 145px;
              box-shadow: rgb(0 0 0 / 11%) 0px 1px 6px 1px;
              background-position: center;
              background-size: 100%;
              background-repeat: no-repeat;
              border-radius: 3px;
            }
          `}
        </style>
      </Wrapper>
    );
  } else {
    return (
      <Wrapper>
        <div
          className={className ? className : "col-md-4 itemOfferSec px-0"}
          key={"offersec-" + index}
        >
          <div className="col-12 itemOfferSecInner px-1">
            <CustomLink
              key={"offersec-" + index}
              href={`${PROD_LIST_PAGE}/${OFFERS_URL}/${offer.offerName}/o_id/${offer.offerId}`.replace(
                /%/g,
                "-percentage"
              )}
            >
              <div
                className="col-12 itemOfferSec my-2"
                style={{ padding: "10px" }}
              >
                <div
                  className="col-12 itemOfferSecInner"
                  title={offer.offerName}
                >
                  {/* <div
                    className="row itemOfferSecRow align-items-center offerBanner"
                    style={{
                      backgroundImage: `url(${offer.webimages})`,
                    }}
                  /> */}
                  <img src={offer.webimages} width="100%" height="100%" alt=""/>
                </div>
              </div>
            </CustomLink>
          </div>
        </div>
      </Wrapper>
    );
  }
};

export default Offer;
