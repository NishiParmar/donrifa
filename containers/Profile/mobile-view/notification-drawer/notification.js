import React from "react";
import dynamic from "next/dynamic";
import Wrapper from "../../../../hoc/wrapper";
import MobileHeader from "../../../../components/mobile-header/header";
import { BLACK_COLOR, EMPTY_NOTIFICATION, FONT_FAMILY, NOTIFICATION_DUMMY, THEME_COLOR } from "../../../../lib/config";
import { connect } from "react-redux";
import { useState } from "react";
import { useEffect } from "react";
const EmptyDonrifa = dynamic(() => import("../../../empty-screens/empty-donrifa"));

const NotificationMobile = (props) => {
  const { onClose, locale } = props;
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(10);
  const [Notification, setNotification] = useState([]);
  const [loading, setLoading] = useState([false]);
  const [notificationCount, setNotificationCount] = useState(0);
  const [nodata, setNoData] = useState(true);

  useEffect(() => {
    handleNotification();
  }, []);

  const handleNotification = (ispage) => {
    if (ispage) {
      setFrom(to);
      setTo(to + 10);
      setLoading(true);
      getnotificationUser(to, to + 10);
      return;
    }

    getnotificationUser(from, to);
    setLoading(true);
  };

  const getnotificationUser = async (from, to) => {
    const NotificationService = await import("../../../../services/notification");
    NotificationService.getNotification(from, to)
      .then((data) => {
        data?.data?.data?.length == 0 && setNoData(false);
        let newNotification = data && data.data && data.data.data;
        setNotification((prev) => [...prev, ...newNotification]);
        setLoading(false);
        setNotificationCount(data && data.data && data.data.total_count);
      })
      .catch((err) => {
        setLoading(false);
        setNotificationCount(0);
      });
  };

  return (
    <Wrapper>
      <div className="Notification_Mobile overflow-auto">
        <MobileHeader
          Headername={locale?.Notifications}
          icon="fa fa-arrow-left"
          onClose={() => {
            onClose("notification");
          }}
        />

        {loading ? (
          <Wrapper>
            {[...Array(9)].map((item) => (
              <div className={"col-12"} key={item}>
                <span className="animate mt-2 d-inline-block" style={{ height: 70, width: "70%", borderRadius: 10 }} />
                <span className="animate mt-2 d-inline-block" style={{ height: 70, width: "30%", borderRadius: 10 }} />
              </div>
            ))}
          </Wrapper>
        ) : (
          <Wrapper>
            <div className="row m-0">
              {Notification?.length > 0 ? (
                Notification?.map((data, index) => (
                  <div className={`col-12 d-flex  ${index + 1 == Notification.length ? "bottompadding" : "py-1"}`} key={index}>
                    <div className="col-10 pl-0">
                      <div className="Details py-1">
                        <p className="Title m-0">
                          {" "}
                            <span className="newDot pr-1">⚫</span>
                          {data?.title}
                        </p>
                        <p className="body m-0">{data.body}</p>
                        <p className="date m-0">{data.day}</p>
                      </div>
                    </div>

                    <div className="col-2">
                      <img src={data.image || NOTIFICATION_DUMMY} alt="notification-product" className="notitication_img" />
                    </div>
                  </div>
                ))
              ) : (
                <Wrapper>
                  <div className="col-12 py-5">
                    <EmptyDonrifa image={EMPTY_NOTIFICATION} message={" "} MainMsg={" "} />
                  </div>
                </Wrapper>
              )}
            </div>
            {nodata && Notification?.length > 0 && (
              <div className="notification_more py-3 col-12 d-flex" onClick={() => handleNotification(true)}>
                <p className="m-0 ViewMore">{loading ? locale?.loading : locale?.vMorenew}</p>
              </div>
            )}
          </Wrapper>
        )}
      </div>

      <style>
        {`
      .Notification_Mobile {
        width: 100vw;
        height: 100vh;
      }
      .bottompadding {
        padding-bottom:60px;
      }
      .notification_more {
        background: ${THEME_COLOR};
        align-items: center;
        justify-content: center;
        position: absolute;
        bottom: 0px;
      }
      .ViewMore {
        font-family: ${FONT_FAMILY};

        font-size:16px;
        color:${BLACK_COLOR};
      }
      .Title {
        font-family: ${FONT_FAMILY};
        text-transform: uppercase;
        font-size:15px;
      }
      .body {
        font-weight:13px;
        color:var(--font-color-grey);
      }
      .date {
        font-weight:12px;
        color:var(--font-color-grey);
      }
      .notitication_img {
        width: 50px;
        height: 50px;
        object-fit: contain;
      }
          
        `}
      </style>
    </Wrapper>
  );
};
const mapStateToProp = (state) => {
  return {
    locale: state.locale,
  };
};
export default connect(mapStateToProp, null)(NotificationMobile);
