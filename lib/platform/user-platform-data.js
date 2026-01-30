import publicIp from "public-ip";

export const getBrowserData = () => {
  let nVer = navigator.appVersion;
  let nAgt = navigator.userAgent;
  let browserName = navigator.appName;
  let fullVersion = "" + parseFloat(navigator.appVersion);
  let majorVersion = parseInt(navigator.appVersion, 10);
  let nameOffset, verOffset, ix;

  // In Opera, the true version is after "Opera" or after "Version"
  if ((verOffset = nAgt.indexOf("Opera")) != -1) {
    browserName = "Opera";
    fullVersion = nAgt.substring(verOffset + 6);
    if ((verOffset = nAgt.indexOf("Version")) != -1)
      fullVersion = nAgt.substring(verOffset + 8);
  }
  // In MSIE, the true version is after "MSIE" in userAgent
  else if ((verOffset = nAgt.indexOf("MSIE")) != -1) {
    browserName = "Microsoft Internet Explorer";
    fullVersion = nAgt.substring(verOffset + 5);
  }
  // In Chrome, the true version is after "Chrome"
  else if ((verOffset = nAgt.indexOf("Chrome")) != -1) {
    browserName = "Chrome";
    fullVersion = nAgt.substring(verOffset + 7);
  }
  // In Safari, the true version is after "Safari" or after "Version"
  else if ((verOffset = nAgt.indexOf("Safari")) != -1) {
    browserName = "Safari";
    fullVersion = nAgt.substring(verOffset + 7);
    if ((verOffset = nAgt.indexOf("Version")) != -1)
      fullVersion = nAgt.substring(verOffset + 8);
  }
  // In Firefox, the true version is after "Firefox"
  else if ((verOffset = nAgt.indexOf("Firefox")) != -1) {
    browserName = "Firefox";
    fullVersion = nAgt.substring(verOffset + 8);
  }
  // In most other browsers, "name/version" is at the end of userAgent
  else if (
    (nameOffset = nAgt.lastIndexOf(" ") + 1) <
    (verOffset = nAgt.lastIndexOf("/"))
  ) {
    browserName = nAgt.substring(nameOffset, verOffset);
    fullVersion = nAgt.substring(verOffset + 1);
    if (browserName.toLowerCase() == browserName.toUpperCase()) {
      browserName = navigator.appName;
    }
  }
  // trim the fullVersion string at semicolon/space if present
  if ((ix = fullVersion.indexOf(";")) != -1)
    fullVersion = fullVersion.substring(0, ix);
  if ((ix = fullVersion.indexOf(" ")) != -1)
    fullVersion = fullVersion.substring(0, ix);

  majorVersion = parseInt("" + fullVersion, 10);
  if (isNaN(majorVersion)) {
    fullVersion = "" + parseFloat(navigator.appVersion);
    majorVersion = parseInt(navigator.appVersion, 10);
  }

  let browserData = {
    browserName: browserName,
    appVersion: fullVersion,
  };

  return browserData;
};


export const getMyIP = async () => {
  return await publicIp.v4();
  // return "49.34.128.79"
};

export const getMyRunningIP = async () => {
  const publicIp = await import("public-ip");
  return await publicIp.v4();
};

// const findLocalIp = (logInfo = true) =>
//   new Promise((resolve, reject) => {
//     window.RTCPeerConnection =
//       window.RTCPeerConnection ||
//       window.mozRTCPeerConnection ||
//       window.webkitRTCPeerConnection;

//     if (typeof window.RTCPeerConnection == "undefined")
//       return reject("WebRTC not supported by browser");

//     let pc = new RTCPeerConnection();
//     let ips = [];

//     pc.createDataChannel("");
//     pc.createOffer()
//       .then((offer) => pc.setLocalDescription(offer))
//       .catch((err) => reject(err));
//     pc.onicecandidate = (event) => {
//       if (!event || !event.candidate) {
//         // All ICE candidates have been sent.
//         if (ips.length == 0)
//           return reject("WebRTC disabled or restricted by browser");

//         return resolve(ips);
//       }

//       let parts = event.candidate.candidate.split(" ");
//       let [base, componentId, protocol, priority, ip, port, , type, ...attr] =
//         parts;
//       let component = ["rtp", "rtpc"];

//       if (!ips.some((e) => e == ip)) ips.push(ip);

//       if (!logInfo) return;
//     };
//   });
