import { getLocalStorage, setLocalStorage } from "../session";
import { APP_NAME, DESK_LOGO, FCM_TOPIC, FCM_TOKEN } from "../config";
import firebase from "firebase";

export const checkNotification = () => {
  if ("Notification" in window) {
    if (!firebase.apps.length) {
      initNotification();
    }
  }
};

const initNotification = () => {
  // Your web app's Firebase configuration
  var firebaseConfig = {
    apiKey: "AIzaSyCGtiFT-veQzR65_2A0giE65pzQ11QqYSo",
    authDomain: "shoppd-c7fd0.firebaseapp.com",
    databaseURL: "https://shoppd-c7fd0.firebaseio.com",
    projectId: "shoppd-c7fd0",
    storageBucket: "shoppd-c7fd0.appspot.com",
    messagingSenderId: "747970721945",
    appId: "1:747970721945:web:e71d9b7e93687ddc14e008",
    measurementId: "G-KXS6R5X33B",
  };

  // Initialize Firebase
  firebase.initializeApp(firebaseConfig);

  // Retrieve Firebase Messaging object.
  const messaging = firebase.messaging();

  Notification.requestPermission()
    .then((permission) => {
      console.log("Notification permission accepted.", permission);
      return messaging.getToken({
        vapidKey:
          "BNxx3U0U9RE_2SftB5fkd_Wv18CYpKuZB1Hi3GZHs0dojjThPo60xezeZeoSecGTTQF146AUinJ8hcd8hZ-0YZ8",
      });
    })
    .then((token) => {
      // messaging.usePublicVapidKey(

      // );

      setLocalStorage(FCM_TOKEN, token);
      subscribeTokenToTopic(
        getLocalStorage(FCM_TOKEN),
        getLocalStorage(FCM_TOPIC)
      );
    })
    .catch((err) => {
      console.log("Notification permission blocked.", err);
    });

  function subscribeTokenToTopic(token, topic) {
    fetch(
      "https://iid.googleapis.com/iid/v1/" + token + "/rel/topics/" + topic,
      {
        method: "POST",
        headers: new Headers({
          Authorization:
            "key=" +
            "AAAAriaHeJk:APA91bFwTeJq2G-VrVy1GekcNvpIO_9cycuMKfsumLSEhBqh-hVTvrcv12NBBcj2EhQXhqvFHXr1qD4gabuuADCoKMK_YX45jyCrPE8uAgkRRsyzStei7ggxfA72DVFV9TWH8ScSWthd",
        }),
      }
    )
      .then((response) => {
        if (response.status < 200 || response.status >= 400) {
          console.log(
            "Error subscribing to topic: ",
            response.status,
            response
          );
          return;
        }
      })
      .catch((error) => {
        console.error(error);
      });
  }

  messaging.onMessage(
    (paylod) => {
      console.log("paylod", paylod);
      let { notification } = paylod;

      notification = {
        ...notification,
        icon: DESK_LOGO,
        image: DESK_LOGO,
      };

      new Notification(APP_NAME, notification);
    },
    () => {
      console.log("paylod", paylod);
    }
  );
};

export const showNotification = (settings) => {
  Notification.requestPermission()
    .then((permission) => {
      new Notification(APP_NAME, settings);
    })
    .catch((err) => {
      console.log("Notification permission blocked.", err);
    });
};
