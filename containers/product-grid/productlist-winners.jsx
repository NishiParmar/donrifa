import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import dynamic from "next/dynamic";


// Wrapper Components
import Wrapper from "../../hoc/wrapper";
// Assets && Color
import { Dummy_user_img,WHITE_COLOR, FONT_FAMILY, FONT_FAMILY_LIGHT } from "../../lib/config";
import CustomLink from "../../components/link/link";
import { WINNER_DETAILS } from "../../fixtures/path/path";

const ProductGridWinners = (props) => {
  const { plpList, locale, isMobile } = props;

  return (
    <Wrapper>
      {plpList?.length > 0 &&
        plpList.map((data, index) => (
          <Wrapper>
            {isMobile ? (
              <div className="winner_plp_mobile mb-4 pb-3 pt-2" key={index} style={{ cursor: "pointer" }}>
                <CustomLink href={`${WINNER_DETAILS}/${data?._id}`} className="Linktag">
                  <Wrapper>
                    <div className="product_img">
                      <img src={data?.image?.[0]?.medium} className="prod_img" alt=""/>
                    </div>
                    <div className="mt-2">
                      <div className="product_Det w-100">
                        {/* <p className="m-0 rafflename">{data?.campaignTitle}</p> */}
                        <p className="m-0">{data?.productName}</p>
                      </div>
                      <div className="d-flex position-relative">
                        {data?.winnersList.length > 0 &&
                          data?.winnersList.map((Winner, index) => <img style={{ left: `${index * 20}px` }} src={Winner?.profilePic ? Winner?.profilePic : Dummy_user_img} className="user_img" alt="userimage" />)}
                      </div>
                    </div>
                  </Wrapper>
                </CustomLink>
              </div>
            ) : (
              <div className="Winner_plp" key={index} style={{ cursor: "pointer" }}>
                <div className="">
                  <CustomLink href={`${WINNER_DETAILS}/${data?._id}`} className="Linktag">
                    <Wrapper>
                      <div className="product_img_web">
                        <img src={data?.image?.[0]?.medium} className="prod_img" alt=""/>
                      </div>
                      <div className="pt-1">
                        <div className="product_Det w-100">
                          {/* <p className="m-0 rafflename">{data?.campaignTitle}</p> */}
                          <p className="m-0">{data?.productName}</p>
                        </div>
                        <div className="d-flex position-relative">
                          {data?.winnersList.length > 0 &&
                            data?.winnersList.map((Winner, index) => <img style={{ left: `${index * 20}px` }} src={Winner?.profilePic ? Winner?.profilePic : Dummy_user_img} className="user_img" alt="userimage" />)}
                        </div>
                      </div>
                    </Wrapper>
                  </CustomLink>
                </div>
              </div>
            )}
          </Wrapper>
        ))}

      <style jsx>
        {`
          .product_img_web {
            position: relative;
            width: 100%;
            height: 14.725vw;
            background:${WHITE_COLOR};
          }

          .rafflename {
            color: #f6cb02;
            font-family: ${FONT_FAMILY};
            font-size: 15px;
          }

          .prod_img {
            height: 100%;
            width: 100%;
            object-fit: contain;
          }
          .user_img {
            height: 30px;
            width: 30px;
            object-fit: contain;
            border-radius: 50%;
            position: absolute;
          }
          .Linktag {
            cursor: pointer;
          }
          .product_Det p {
            font-size: 16px;
            font-family: ${FONT_FAMILY_LIGHT};
          }
          :global(.Linktag a) {
            font-size: 20px;
            text-decoration: none !important;
          }
          .winner_plp_mobile .product_img {
            position: relative;
            width: 100%;
            height: auto;
          }
          .winner_plp_mobile .product_Det p {
            color: var(--font-color);
          }
          .Winner_plp  {
            // background: ${WHITE_COLOR};
            padding:0px 10px;
          }
        `}
      </style>
    </Wrapper>
  );
};

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    menuCategories: state.menuCategories,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
    outOfstock: state.outOfstock,
    cartError: state.cartError,
    myCart: state.myCart,
    cartLoading: state.cartLoading,
    addCartProductId: state.addCartProductId,
    cartSucess: state.cartSucess,
  };
};

export default connect(mapStateToProps)(ProductGridWinners);
