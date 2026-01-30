import React from "react";
import CustomLink from "../../components/link/link";
import { PROD_LIST_PAGE, OFFERS_URL } from "../../fixtures/path/path";

const MeatOffer = (props) => {
  const { offer, index, className } = props;
  return (
    <div key={"offersec-" + index}>
      <div className="px-1">
        <CustomLink
          key={"offersec-" + index}
          href={`${PROD_LIST_PAGE}/${OFFERS_URL}/${offer.offerName}/o_id/${offer.offerId}`.replace(
            /%/g,
            "-percentage"
          )}
        >
          <div className=" my-2" style={{ padding: "10px" }}>
            <img src={offer.webimages} height="140px" width="280px" alt=""/>
          </div>
        </CustomLink>
      </div>
    </div>
  );
};

export default MeatOffer;
