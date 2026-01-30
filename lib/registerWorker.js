const registerWorker = () => {
  return new Promise((resolve, reject) => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/service-worker.js")
        .then(function (sw) {
          return resolve();
        })
        .catch((err) => {
        });
    }
  });
};

export default registerWorker;
