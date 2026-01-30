import React, { useRef } from "react";
import Wrapper from "../../hoc/wrapper";
import _JSXStyle from "styled-jsx/style";
import { CopyToClipboard } from "react-copy-to-clipboard";

import { ORDER_URL, ADDRESS_URL, PROFILE_URL, USER_WALLET, CARDS, HELPCENTER, MYENTRIES } from "../../fixtures/path/path";
import { profile_account, profile_address, profile_buyagain, profile_order, profile_logout, BLACK_COLOR, Header_Wallet, USER_DUMMY, profile_card, BUY_AGAIN_ICON, THEME_COLOR, COPY_ICON, SHARE_ICON2, APP_NAME, TICEKT_ICON, HELP_CENTER_ICON, FONT_FAMILY, FONT_FAMILY3_REGULAR, FONT_FAMILY2 } from "../../lib/config";
import ConfirmationDialog from "../../containers/dialogs/confirmation-dialogs";
import { logOut } from "../../lib/user-actions/logout-user";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";
import { connect } from "react-redux";

const UserProfileMenu = (props) => {
  const { locale, userProfileData, referCode } = props;
  const wishListRef = useRef();
  const handlelogoout = () => {
    wishListRef.current.openmodal();
  };

  const closeConfirmationDialog = () => {
    wishListRef.current.closemodal();
  };

  const handleCopy = () => {
    const { locale } = props;
    props.dispatch({
      type: SHOW_SNACKBAR,
      data: {
        vertical: "bottom",
        horizontal: "left",
        message: locale?.codeCopyMsg,
        variant: "success",
        timeout: 3000,
        open: true,
      },
    });
  };
  const handleShareRefer = () => {
    if (navigator.share) {
      navigator
        .share({
          title: APP_NAME,
          text: `Tap on the link to download the app and use my invitation code ${referCode} to register on DonRifa for some amazing rewards`,
          url: "https://play.google.com/store/apps/details?id=com.donrifa.donrifa&hl=en_IN",
        })
        .then(() => {})
        .catch(console.error);
    } else {
    }
  };

  return (
    <Wrapper>
      <div className="Account_section">
        <div className="">
          <div className="col-12">
            <div className="row border__cus__btm pb-2 mt-3 align-items-center">
              <div className="col-auto">
                <img src={USER_DUMMY} width="40" alt="profile image" />
              </div>
              <div className="col px-0">
                <p className="mb-0 title__sta">{locale?.Hello}</p>
                <h6 className="mb-0 title__name__hdr">
                  {userProfileData && userProfileData.firstName} {userProfileData && userProfileData.lastName}
                </h6>
              </div>
            </div>
          </div>

          <div className="col-12 py-3 refere-friend">
            <div className="Refere-text pl-0 col-auto">
              <p className="m-0 refer_text">
                {locale?.REFERFRIENDS}
              </p>
            </div>
            <div className="Share-copy py-1 col-6">
              <div className="Code">
                <span>{referCode}</span>
              </div>
              <div className="copy">
                <CopyToClipboard text={referCode} onCopy={() => handleCopy()}>
                  <img src={COPY_ICON} width="18" height="18" alt="menu image" />
                </CopyToClipboard>
              </div>

              <div className="share">
                <img src={SHARE_ICON2} width="18" height="18" alt="menu image" onClick={() => handleShareRefer()} />
              </div>
            </div>
          </div>

          <div className="col-12">
            <a className="profile_menu" href={PROFILE_URL}>
              <div className="form-row border__cus__btm pb-2 my-3 align-items-center">
                <div className="col-auto">
                  <img src={profile_account} width="28" height="28" alt="menu image" />
                </div>
                <div className="col">
                  <p className="mb-0 title__hdr">{locale?.ManageProfile}</p>
                </div>
              </div>
            </a>

            <a className="profile_menu" href={ORDER_URL}>
              <div className="form-row border__cus__btm pb-2 mb-3 align-items-center">
                <div className="col-auto">
                  <img src={profile_order} width="28" height="28" alt="menu image" />
                </div>
                <div className="col">
                  <p className="mb-0 title__hdr">{locale?.myOrders}</p>
                </div>
              </div>
            </a>

            <a className="profile_menu" href={ADDRESS_URL}>
              <div className="form-row border__cus__btm pb-2 mb-3 align-items-center">
                <div className="col-auto">
                  <img src={profile_address} width="28" height="28" alt="menu image" />
                </div>
                <div className="col">
                  <p className="mb-0 title__hdr">{locale?.MyAddress}</p>
                </div>
              </div>
            </a>

            <a className="profile_menu" href={MYENTRIES}>
              <div className="form-row border__cus__btm pb-2 mb-3 align-items-center">
                <div className="col-auto">
                  <img src={TICEKT_ICON} width="28" height="28" alt="menu image" />
                </div>
                <div className="col">
                  <p className="mb-0 title__hdr">{locale?.MyEntries}</p>
                </div>
              </div>
            </a>

            <a className="profile_menu" href={USER_WALLET}>
              <div className="form-row border__cus__btm pb-2 mb-3 align-items-center">
                <div className="col-auto">
                  <img src={Header_Wallet} width="28" height="28" alt="menu image" />
                </div>
                <div className="col">
                  <p className="mb-0 title__hdr">{locale?.Wallets}</p>
                </div>
              </div>
            </a>

            {/* <a className="profile_menu" href={CARDS}>
              <div className="form-row border__cus__btm pb-2 mb-3 align-items-center">
                <div className="col-auto">
                  <img src={profile_card} width="28" height="28" alt="menu image" />
                </div>
                <div className="col">
                  <p className="mb-0 title__hdr">{locale?.BDCDCARDS}</p>
                </div>
              </div>
            </a> */}

            <a className="profile_menu" href={HELPCENTER}>
              <div className="form-row border__cus__btm pb-2 mb-3 align-items-center">
                <div className="col-auto">
                  <img src={HELP_CENTER_ICON} width="28" height="28" alt="menu image" />
                </div>
                <div className="col">
                  <p className="mb-0 title__hdr">{locale?.HelpCenter}</p>
                </div>
              </div>
            </a>

            <div className="form-row pb-2 align-items-center" onClick={handlelogoout}>
              <div className="col-auto">
                <img src={profile_logout} width="28" height="28" alt="menu image" />
              </div>
              <div className="col">
                <p className="mb-0 title__hdr">{locale?.SignOut}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* logout confirmation dialog */}
      <ConfirmationDialog onRef={(ref) => (wishListRef.current = ref)} message={locale?.LogoutMsg} onConfirmation={logOut} onCancellation={closeConfirmationDialog} confirmButtonText={locale.SignOut} />
      <style jsx>
        {`
          .border__cus__btm {
            // border-bottom: 1px solid #e1e3f5;
          }

          .border__cus__btm__bold {
            border-bottom: 4px solid #e1e3f5;
          }
          .title__sta {
            color: ${BLACK_COLOR};
          }

          .title__name__hdr {
            color: ${BLACK_COLOR};
            font-family: ${FONT_FAMILY};
          }

          .profile_menu {
            text-decoration: none;
          }

          .title__hdr {
            color: ${BLACK_COLOR};
            font-family: ${FONT_FAMILY2 };
            text-transform: uppercase;
            font-size: 16px;
          }

          .title__dyna {
            color: #808080;
            font-size: 14px;
          }
          .Code{
            font-family: ${FONT_FAMILY2};
            font-size: 14px;
          }
          .base__clr__bold {
            color: #f77a5c !important;
          }

          .w-400 {
            width: 400px;
            display: flex;
            justify-content: center;
            flex-direction: column;
            z-index: 9999;
          }
          .refere-friend {
            background: ${THEME_COLOR};
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .refere-friend p{
            font-family: ${FONT_FAMILY3_REGULAR};
            font-size: 16px;
          }

          .Share-copy {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: white;
            border: 1px dotted;
            border-radius: 33px;
          }
          .Account_section {
            width:300px;
          }
        `}
      </style>
    </Wrapper>
  );
};

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};
export default connect(mapStateToProps)(UserProfileMenu);
