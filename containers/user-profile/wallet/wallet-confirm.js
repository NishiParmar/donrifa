import React from "react";
import _JSXStyle from "styled-jsx/style";
import NormalProgressButton from "../../../components/loader/normal-button-with-loader";
import Wrapper from "../../../hoc/wrapper";
import {
  FLOW_TYPE,
  GREY_VARIANT_3,
  THEME_COLOR,
  WHITE_COLOR,
} from "../../../lib/config";
import Button from "../../../components/button/button";
import { getCookie } from "../../../lib/session";

const WalletConfirm = (props) => {
  const { userProfileData, UserWalletAmount, rechargeAmount, locale } = props;
  const currencyCode =
    userProfileData && userProfileData.currencyCode
      ? userProfileData.currencyCode
      : "";
  return (
    <Wrapper>
      <div className="col-12" style={{ padding: "15px 25px" }}>
        {/* <h6 style={{ textTransform: "capitalize" }}>
                    Add Money
                </h6> */}

        <p className="confirmMsgText my-2 text-center">
          {locale?.RechargeWalletMsg} {currencyCode || "INR"}{" "}
          {rechargeAmount} ?
        </p>

        <div className="d-flex col-12 p-0 logoutBtnContainer">
          <div className="col-6 d-flex justify-content-center px-2">
            <Button onClick={props.closemodel} className="cancelBtn">
              {locale?.cancelbtn}
            </Button>
          </div>
          <div className="col-6 d-flex justify-content-center px-2">
            <NormalProgressButton
              loading={props.rechargeLoading}
              onClick={() => props.rechargeWalletFunc(props.SelectedData)}
            >
              {locale?.Confirm}
            </NormalProgressButton>
          </div>
        </div>
      </div>
      <style jsx>{`
        .confirmMsgText {
          font-size: 14px;
          //font-weight: 600;
        }
        :global(.cancelBtn) {
          border: none;
          padding: 7px 15px;
          background: ${WHITE_COLOR};
          color: ${THEME_COLOR};
          border: 1px solid ${THEME_COLOR};
          border-radius: 3px;
          font-size: 13px;
          width: 100%;
          //font-weight: 600;
        }
      `}</style>
    </Wrapper>
  );
};

export default WalletConfirm;
