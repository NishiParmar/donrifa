import React from "react";
import Wrapper from "../../hoc/wrapper";
import Image from "../../components/image/image";
import {
  NOTIFICATION_DUMMY,
  THEME_COLOR,
  RING_NOTIFICATION,
  BLACK_COLOR,
  FONT_FAMILY,
  FONT_FAMILY_LIGHT,
} from "../../lib/config";
import CustomLink from "../../components/link/link";
import { ORDER_URL, USER_WALLET, WINNER_DETAILS } from "../../fixtures/path/path";
import CircularUnderLoad from "../../components/loader/circular-loader";
import { connect } from "react-redux";
import Router from "next/router";


const UserNotification = (props) => {
  const [from, setFrom] = React.useState(0);
  const [to, setTo] = React.useState(5);
  const [loading, setLoading] = React.useState();
  const [Notification, setNotification] = React.useState([]);
  const [notificationCount, setNotificationCount] = React.useState(0);


  const { locale } = props;
  React.useEffect(() => {
    handleNotification();
  }, []);

  const getnotificationUser = async (from, to) => {
    const NotificationService = await import("../../services/notification");
    NotificationService.getNotification(from, to)
      .then((data) => {
        let newNotification = data && data.data && data.data.data;
        setNotification((prev) => ([...prev, ...newNotification]));
        setLoading(false);
        setNotificationCount(data && data.data && data.data.total_count);
      })
      .catch((err) => {
        setLoading(false);
        setNotificationCount(0);
      });
  };

  const handleNotification = (ispage) => {
    if (ispage) {
      setFrom(to);
      setTo(to + 3);
      setLoading(false);
      getnotificationUser(to, to + 3);
      return;
    }

    getnotificationUser(from, to);
    setLoading(true);
  };


  const handleVideoOpen = React.useCallback((campaignId, url) => {
    // Save URL in localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem("videoUrl", url);
    }

    // // Redirect
    window.location.href = `${WINNER_DETAILS}/${campaignId}`;


    //  const targetPath = `${WINNER_DETAILS}/${campaignId}`;
    //   const currentPath = Router.asPath.split("?")[0]; // strip query params from current path

    //   if (currentPath === targetPath) {
    //     // Same page → add timestamp to force reload
    //     // const time = new Date().getTime();
    //     // Router.replace(`${targetPath}?v=${time}`);
    //   } else {
    //     // Different page → normal push
    //     Router.push(targetPath);
    //   }

  }, [Router]);

  return (
    <Wrapper>
      <div className="col-12 user_notification">
        <h6 className="mb-3 py-3 title__name__hdr border-bottom stickyClass bg-white">
          {locale?.Notifications} ({notificationCount})
        </h6>
        {loading ? (
          <div className="loading_cotainer">
            <CircularUnderLoad
              loaderStyle={{ color: THEME_COLOR }}
              thickness={3}
            />
          </div>
        ) : Notification && Notification.length > 0 ? (
          Notification.map((data, index) => (
            <Wrapper>
              {(data && data?.title.toUpperCase() == 'LOYALTY POINT EXPIRING' ||
                data && data?.title.toUpperCase() == 'LOYALTY POINT EXPIRE') ||
                (data && data?.title.toUpperCase() == 'REWARDED BONUS POINTS EXPIRING' ||
                  data && data?.title.toUpperCase() == 'REWARDED BONUS POINTS EXPIRE') ? (
                <CustomLink href={`${USER_WALLET} `}>
                  <a target="_blank" className="user_notify">
                    <div
                      className={`py - 3 row align - items - center border - bottom ${data.isSeen ? `user_message_unread` : `user_notify_section`} `}
                      key={index}
                    >
                      <div className="col-9">
                        <h6 className="notification_title">{data.title}</h6>
                        <p className="m-0 notification_body">{data.body}</p>
                        <p className="m-0 pt-2 notification_date">{data.day}</p>
                      </div>
                      <div className="col-3 pr-0">
                        <Image
                          src={data.image || NOTIFICATION_DUMMY}
                          className="product_imges"
                          priority
                        />
                      </div>
                    </div>
                  </a>
                </CustomLink>
              )
                : data.winnersVideo && data.winnersVideo.videoUrl ? (
                  <div
                    className={`py - 3 row align - items - center border - bottom ${data.isSeen ? "user_message_unread" : "user_notify_section"
                      } user_notify`}
                    style={{ cursor: "pointer" }}
                    onClick={() => handleVideoOpen(data.campaignId, data.winnersVideo.videoUrl)}
                  >
                    <div className="col-9">
                      <h6 className="notification_title">{data.title}</h6>
                      <p className="m-0 notification_body">{data.body}</p>
                      <p className="m-0 pt-2 notification_date">{data.day}</p>
                    </div>
                    <div className="col-3 pr-0">
                      <Image src={data.image || NOTIFICATION_DUMMY} className="product_imges" priority/>
                    </div>
                  </div>
                )
                  : (
                    <CustomLink href={`${ORDER_URL}/${data.masterOrderId}`
                    }>
                      <a target="_blank" className="user_notify">
                        <div
                          className={`py-3 row align-items-center border-bottom ${data.isSeen ? `user_message_unread` : `user_notify_section`}`}
                          key={index}
                        >
                          <div className="col-9">
                            <h6 className="notification_title">{data.title}</h6>
                            <p className="m-0 notification_body">{data.body}</p>
                            <p className="m-0 pt-2 notification_date">{data.day}</p>
                          </div>
                          <div className="col-3 pr-0">
                            <Image
                              src={data.image || NOTIFICATION_DUMMY}
                              className="product_imges"
                              priority
                            />
                          </div>
                        </div>
                      </a>
                    </CustomLink >
                  )}
            </Wrapper >
          ))
        ) : (
          <div className="no_notification">
            <img
              src={RING_NOTIFICATION}
              width="120px"
              height="120px"
              className="mb-2"
              alt=""
            />
            <p className="m-0" style={{ fontSize: "15px" }}>
              {locale?.NoNotificationFound}
            </p>
          </div>
        )}
        {
          notificationCount > 4 ? (
            notificationCount !== Notification.length &&
            <div className="notification_more">
              <p className="m-0" onClick={() => handleNotification(true)}>
                {loading ? locale?.loading : locale?.vMorenew}
              </p>
            </div>
          ) : (
            ""
          )
        }
      </div >

      <style>
        {`
            .user_notification {
              width: 305px;
              height: ${notificationCount > 4 ? "50vh" : "40vh"};
             overflow-y: auto;
              overflow-x: none;
            }

            .loading_cotainer {
              height: ${notificationCount > 4 ? "50vh" : "40vh"};
              display: flex;
              justify-content: center;
              align-items: center;
              flex-direction: column;
            }

            .user_notify {
                text-decoration: none;
            }

            .user_notify:hover {
                text-decoration: none;
            }

            .no_notification {
                display: flex;
                align-items: center;
                justify-content: center;
                height: 40vh;
                flex-direction: column;
            }

            .notification_body {
                font-size: 11px;
                color: ${BLACK_COLOR};
                font-family: ${FONT_FAMILY_LIGHT};
            }

            .notification_date {
                font-size: 10px;
                color: #787878;
                // font-weight: 500;
            }

            .notification_title {
              font-size: 15px;
              color: #000;
              margin-bottom: 5px !important;
            }

            .product_imges {
                width: 50px;
                height: 50px;
                object-fit: contain;
            }

            .notification_more {
                text-align: center;
                padding: 10px 0;
                cursor: pointer;
            }

            .notification_more p {
                font-size: 12px;
                color: ${THEME_COLOR};
                // font-weight: 500;
            }
          `}
      </style>
    </Wrapper >
  );
};
const mapStateToProp = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProp, null)(UserNotification);
