import React from 'react'
import { getMessage } from '../../../containers/validation/getMessage';
import { CROSS, DESK_LOGO, EMAIL } from '../../../lib/config'
import { getParameterByName } from '../../../lib/url/getQueryParameterValue';
import { isUserLoggedIn } from '../../../lib/user-actions/isUserLoggedIn'
import CircularProgressButton from '../../loader/progress-loader';
import _JSXStyle from "styled-jsx/style";

const NotifyModel = (props) => {
    const { userProfileData, handleCloseNotifyModel, handleChangeEmail, notifyproduct, signUpPayload, isFormValid } = props;

    // Notify Me API Call Login User
  const handleNotifyUserLogIn = async () => {
    const { userProfileData } = this.props;
    const productServices = await import('../../../services/products');
    const notificationActions  = await import('../../../lib/notifications/handle-notifications');

    let payload = {
      childproductId: getParameterByName("pid"),
      parentproductId: getParameterByName("cpid"),
      email: userProfileData?.email || "",
    };

    productServices.stockNotify(payload)
      .then(() => {
        handleCloseNotifyModel();
        let options = {
          body: `We'll notify you once the ${notifyproduct?.productName} available! Stay Tuned.`,
          icon: DESK_LOGO,
          image: 
              notifyproduct?.images?.[0]
              ? notifyproduct.images[0].small
              : DESK_LOGO,
          dir: "ltr",
          lang: "en-US", // BCP 47,
          vibrate: [100, 50, 200],
          badge: DESK_LOGO,
        };
        notificationActions.showNotification(options);
      })
      .catch((err) => {
        handleCloseNotifyModel();

        let options = {
          body: `We'll notify you once the ${notifyproduct?.productName} available! Stay Tuned.`,
          icon: DESK_LOGO,
          image:
              notifyproduct?.images?.[0]
              ? notifyproduct.images[0].small
              : DESK_LOGO,
          dir: "ltr",
          lang: "en-US", // BCP 47,
          vibrate: [100, 50, 200],
          badge: DESK_LOGO,
        };
        notificationActions.showNotification(options);
      });
  };

// Notify Me API Call
const handleNotifyUser = async () => {
    const productServices = await import('../../../services/products');
    const notificationActions  = await import('../../../lib/notifications/handle-notifications');
    let payload = {
        childproductId: getParameterByName("pid"),
        parentproductId: getParameterByName("cpid"),
        email: signUpPayload?.email || ""
    };

    productServices.stockNotify(payload)
        .then(() => {
        handleCloseNotifyModel();
        let options = {
            body: `We'll notify you once the ${notifyproduct?.productName} available! Stay Tuned.`,
            icon: DESK_LOGO,
            image:
                notifyproduct?.images?.[0]
                ? notifyproduct.images[0].small
                : DESK_LOGO,
            dir: "ltr",
            lang: "en-US", // BCP 47,
            vibrate: [100, 50, 200],
            badge: DESK_LOGO,
        };
        notificationActions.showNotification(options);
        })
        .catch((err) => {
        handleCloseNotifyModel();

        let options = {
            body: `We'll notify you once the ${notifyproduct.productName} available! Stay Tuned.`,
            icon: DESK_LOGO,
            image:
            notifyproduct.images &&
                notifyproduct.images[0]
                ? notifyproduct.images[0].small
                : DESK_LOGO,
            dir: "ltr",
            lang: "en-US", // BCP 47,
            vibrate: [100, 50, 200],
            badge: DESK_LOGO,
        };
        notificationActions.showNotification(options);
        });
    };
    
  return (
    <>
         <div className="notify_content position-relative">
            <img
                src={CROSS}
                className="crossIconCss"
                onClick={handleCloseNotifyModel}
                alt=""
            />

            <div className="col-12">
                <p className="m-0 notify_header">
                Get notified as soon as the product is available again
                </p>
            </div>

            {isUserLoggedIn() ? (
                <div className="text-center col-12 pt-3">
                    <div className="inputControlGroup">
                        <input
                            className="notify_input"
                            value={userProfileData?.email || ""}
                        />
                    </div>
                </div>
            ) : (
                <div className="text-center col-12 pt-3">
                <div className="inputControlGroup">
                    <input
                    className="notify_input"
                    placeholder="Please enter email address"
                    onChange={handleChangeEmail("email")}
                    name={EMAIL}
                    />

                    {this.state[EMAIL] == 0 || this.state[EMAIL] == 2 ? (
                    <p className="m-0 err_email">
                        {getMessage("Enter Valid Email")}
                    </p>
                    ) : (
                    ""
                    )}
                </div>
                </div>
            )}

            {/* btn Module */}
            <div className="notify_btn">
                <div className="pt-2 col-12 text-center">
                {isUserLoggedIn() ? (
                    <CircularProgressButton
                    buttonText={"SUBMIT"}
                    className="m-0 notify_user"
                    onClick={handleNotifyUserLogIn}
                    />
                ) : (
                    <CircularProgressButton
                    buttonText={"SUBMIT"}
                    className="m-0 notify_user"
                    onClick={handleNotifyUser}
                    disabled={isFormValid}
                    />
                )}
                </div>
            </div>
        </div>
        <style jsx>
          {`
           .notify_content {
            padding: 40px 20px 20px 20px;
            width: 30vw;
          }

          .crossIconCss {
            position: absolute;
            right: 15px;
            top: 15px;
          }
          
          .notify_header {
            font-size: 14px;
            // font-weight: 500;
          }
          
          .notify_input {
            width: 100%;
            text-align: left;
            font-size: 15px;
            padding: 0 15px;
            height: 35px;
            border: 1.3px solid #d1d1d1;
            border-radius: 4px;
          }
          
          :global(.err_email label) {
            margin: 0;
            margin-top: 20px;
          }
          
          .notify_btn {
            padding-top: 25px;
          }

          :global(.notify_btn button) {
            width: 100%;
          }
          `}
        </style>
    </>
  )
}

export default NotifyModel