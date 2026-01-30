import React, { useState } from "react";
import dynamic from "next/dynamic";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import { connect } from "react-redux";
import { BLACK_COLOR, EMPTY_MERCHANDISE, FONT_FAMILY2, FONT_FAMILY3_BOLD, FONT_FAMILY_LIGHT, MEDRCHANDISEID, Merchandiase, REFRESH_TOKEN, THEME_COLOR } from "../../lib/config";
import { useEffect } from "react";
import { AllMerchandiaseForMobile } from "../../services/merchandise";
import Router from "next/router";
import { CAT_URL, PROD_LIST_PAGE } from "../../fixtures/path/path";
const EmptyDonrifa = dynamic(() => import("../empty-screens/empty-donrifa"));
import { getCookie, removeCookie, setCookie } from "../../lib/session";
import Country_select from "../header/Country-select";
import { isMobile } from "../../lib/platform/device-data";
import { NewAccessToken } from "../../services/refresh-token";
import { setupToken } from "../../lib/data-handler/data-handler";
const MainDrawer = dynamic(() => import("../../components/Drawer/Drawer"),{ ssr: false });


const HomeMerchandiseGrid = (props) => {
  const { locale } = props;
  const [merchandiase, setMerchandiase] = useState("");
  const [loading, setLoading] = useState(false);
  const [skip, setSkip] = useState(0);
  const [limit, setLimit] = useState(100);
  const [countryDrawer, setCountryDrawer] = useState(false);
 
  const isMobiles = isMobile();
  useEffect(() => {
    if (!getCookie("C_id")) {
      setCountryDrawer(true); 
      return; // stop PDP load until country chosen (optional)
    }else{
      if(!getCookie("token") || getCookie("token") == undefined || getCookie("token") == 'undefined' ){
        refreshSession();
      }else{
      setLoading(true);
      handleMerchdiseAPicall();
      }
    }
  }, []);

   const refreshSession = () => {
    setCookie("userType", 1);

    removeCookie("token");
    removeCookie("authPass");
    removeCookie("uid");
    NewAccessToken()
      .then((data) => {
        let UserData =
          data && data.data && data.data.data && data.data.data.token
            ? data.data.data.token.accessToken
            : "";
        let RefreshToken =
          data && data.data && data.data.data && data.data.data.token
            ? data.data.data.token.refreshToken
            : "";
        setupToken(UserData);
        setCookie(REFRESH_TOKEN, RefreshToken);
        setLoading(true);
        handleMerchdiseAPicall();
      })
      .catch((err) => { });
  };

  const handleMerchdiseAPicall = () => {
    AllMerchandiaseForMobile(skip, limit, 'Merchandise')
      .then((res) => {
        let Data = res?.data?.data;
        setMerchandiase(Data)
        setLoading(false);
      })
      .catch((e) => {
        setLoading(false);
        setMerchandiase("");
      });
  };

  const handlePlpPage = (catname, id, type) => {
    Router.push(
      `${PROD_LIST_PAGE}/${CAT_URL}/${Merchandiase.replace("-", "_").replace("é", "e").replace(/ /g, "-")}/${catname.replace("-", "_").replace("é", "e").replace(/ /g, "-")}/id/${MEDRCHANDISEID.replace("-", "_")
        .replace("é", "e")
        .replace(/ /g, "-")}/${id.replace("-", "_").replace("é", "e").replace(/ /g, "-")}`
    );
  };

  const handleCountry = () => {
      setCountryDrawer(!countryDrawer);
  };


  return (
    
    <Wrapper>
       {!getCookie("C_id") && (
          <MainDrawer
            onClose={handleCountry}
            open={countryDrawer}
            anchor="bottom"
          >
            <Country_select isMobile={isMobiles} close={handleCountry} locale={locale} />
          </MainDrawer>
        )}
      <div className="row m-0">
        {loading ? (
          <Wrapper>
            {[...Array(4)].map((item) => (
              <div className={"col-12"} key={item}>
                <span className="animate mt-2 d-inline-block" style={{ height: 70, width: "100%", borderRadius: 5 }} />
                <div style={{ aspectRatio: "1/1" }} className="w-100 animate" />
                <span className="animate mt-2 d-inline-block" style={{ height: 50, width: "100%", borderRadius: 5 }} />
              </div>
            ))}
          </Wrapper>
        ) : (
          <Wrapper>
            {
              merchandiase?.length > 0 ? (
                merchandiase?.map(({ catName, categoryType, products, id }, index) => (
                  <Wrapper>
                    <div className="col-12 d-flex py-2 px-0 sectionBg" key={index}>
                      <div className="col-8">
                        <span className="MainHeading">{catName}</span>
                      </div>
                      <div className="col-4 justify-content-end d-flex align-items-center" onClick={() => handlePlpPage(catName, id, categoryType)}>
                        <div className="ViewMoreButton">{locale?.viewAll}</div>
                      </div>
                    </div>

                    {products?.slice(0, 2).map((data, index) => (
                      <div className="col-12 px-3 py-2 sectionBg" key={index}>
                        <a
                          href={`/product/${data?.productName?.replace(/\//g, "-").replace("&", "").replace("%", "").replace("0.5%", "").replace("10%", "").replace("+", "").replace(/#/g, "%23")}?pid=${data?.productId}&cpid=${data?.parentProductId
                            }`}
                          as={
                            `/product/${data?.productName?.replace(/\//g, "-").replace("&", "").replace("%", "").replace("10%", "").replace("0.5%", "").replace("+", "").replace(/#/g, "%23")}?pid=${data?.productId}`
                              .replace(/%20/g, "-")
                              .replace(/,/g, "")
                              .replace(/ /g, "-") + `&cpid=${data?.parentProductId}`
                          }
                          // target="_blank"
                          style={{ textDecoration: "none", color: "#000" }}
                        >
                          <div className="imgsection pb-2">
                            <img src={data?.images?.[0]?.medium} className="subimg" alt={data?.images?.[0]?.altText} />
                          </div>
                          <div className="namePrice">
                            <div className="w-75 ">
                              <p className="productName">{data?.productName}</p>
                            </div>
                            <div className="progressandCoudown">
                              <div className="col-6 pl-0">
                                <div className="PriceGoal">
                                  <span className="Price">
                                    {data?.finalPriceList?.currencySymbol} {data?.finalPriceList?.finalPrice}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </a>
                      </div>
                    ))}
                  </Wrapper>
                ))
              ) : (
                <Wrapper>
                  <div className="col-12 py-5">
                    <EmptyDonrifa image={EMPTY_MERCHANDISE} message={"No Merchandiase found yet, please try after some time. and try your luck with us"} MainMsg={"no merchandiase found!"} />
                  </div>
                </Wrapper>
              )}
          </Wrapper>
        )
        }
      </div >
      <style jsx>
        {`
          .MainHeading {
            color: ${BLACK_COLOR};
            font-family: ${FONT_FAMILY3_BOLD};
            font-size: 1.8rem;
            text-transform: uppercase;
          }

          .ViewMoreButton {
            border: 1px solid ${THEME_COLOR};
            padding: 8px 15px;
            border-radius: 33px;
            display: flex;
            align-items: center;
          }
          .sectionBg{
            background: #F7F8FF;
          }
          .subimg {
            width: 100%;
            object-fit: contain;
          }
          .progressandCoudown {
            display: flex;
            justify-content: space-between;
          }

          .PriceGoal {
            display: flex;
            justify-content: space-between;
          }
          .productName {
            font-family: ${FONT_FAMILY_LIGHT};
            margin: 0px;
            font-size: 13px;
          }
          .Price {
            font-family: ${FONT_FAMILY2};
            font-size: 18px;
          }
        `}
      </style>
    </Wrapper >
  );
};

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(HomeMerchandiseGrid);
