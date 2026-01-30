import React, { useState } from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import { connect } from "react-redux";
import { BLACK_COLOR, EMPTY_GIVEAWAY, FONT_FAMILY, THEME_COLOR } from "../../lib/config";
import Router, { useRouter } from "next/router";
import { useEffect } from "react";
import dynamic from "next/dynamic";
const EmptyDonrifa = dynamic(() => import("../../containers/empty-screens/empty-donrifa"));
const MobilehomapgeRaffles = dynamic(() => import("../../containers/Home-Raffels/HomeRaffeles"),{ ssr: false });
// const MobileHomeMerchandise = dynamic(() => import("../../containers/Home-Merchandise/HomeMerchandiase"),{ ssr: false });

const MobileHomeMerchandise = dynamic(
  () =>
    import("../../containers/Home-Merchandise/HomeMerchandiase").catch(() => {
      if (typeof window !== "undefined") {
        window.location.reload()
      }
    }),
  {
    ssr: false,
  }
)

const MobilehomapgeTab = (props) => {
  const { locale, Timer } = props;
  const [tab, setTab] = useState(1);

  useEffect(() => {
    const queryString = window.location.search;
    const params = new URLSearchParams(queryString);
    const paramObject = {};
    for (const [key, value] of params.entries()) {
      paramObject[key] = value;
    }

    if (paramObject.tab) {
      setTab(paramObject.tab);
    } else {
      setTab(1);
    }
  }, []);

  const ChangeTab = (tab) => {
    setTab(tab);
    Router.push({
      pathname: "/",
      query: { tab },
    });
  };

  return (
    <Wrapper>
      <div className="pt-2 HomeTabnew">
        <div className="col-12 d-flex">
          <div className={`${tab == 1 ? "TabHeaddingActive" : "TabHeadding"} col-6 p-0`} onClick={() => ChangeTab(1)}>
            <span>{locale?.RAFFLES}</span>
          </div>
          <div className={`${tab == 2 ? "TabHeaddingActive" : "TabHeadding"} col-6 p-0`} onClick={() => ChangeTab(2)}>
            <span>{locale?.MERCHANDISE}</span>
          </div>
          {/* <div className={`${tab == 3 ? "TabHeaddingActive" : "TabHeadding"} col-4 p-0`} onClick={() => ChangeTab(3)}>
            <span>{locale?.GIVEAWAYS}</span>
          </div> */}
        </div>
      </div>

      {tab == 1 && (
        //  Raffles Home Page Mobile
        <MobilehomapgeRaffles isMobile={true} Timer={Timer} />
      )}

      {tab == 2 && (
        //  Merchandiase Home Page Mobile
        <MobileHomeMerchandise isMobile={true} />
      )}

      {tab == 3 && (
        //  Give Away page need to make here right now we rendered empty screen
        <Wrapper>
          <div className="col-12 py-5">
            <EmptyDonrifa image={EMPTY_GIVEAWAY} message={"No GiveAway found yet, please try after some time. and try your luck with us"} MainMsg={"no Giveaways found!"} />
          </div>
        </Wrapper>
      )}

      <style jsx>
        {`
          .TabHeadding {
            text-align: center;
          }
          .TabHeadding span {
            font-size: 16px;
            // font-family: ${FONT_FAMILY};
            text-transform: uppercase;
            color: #be9e09;
          }
          .TabHeaddingActive span {
            font-size: 16px;
            // font-family: ${FONT_FAMILY};
            text-transform: uppercase;
            color: ${BLACK_COLOR};
            border-bottom: 2px solid ${BLACK_COLOR};
            padding-bottom: 2px;
          }
          .TabHeaddingActive {
            text-align: center;
          }
          .HomeTabnew {
            background: ${THEME_COLOR};
            position: sticky;
            top: 92px;
            left: 0;
            z-index: 99;
            border-bottom: 1px solid#ddd;
            width: 100%;
          }
        `}
      </style>
    </Wrapper>
  );
};

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(MobilehomapgeTab);
