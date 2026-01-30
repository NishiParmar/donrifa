import Script from "next/script";
import React from "react";

const GoogleAnalytics = () => {
  return (
    <>
      {/* Load GA library */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-WCV2X4VF52"
        strategy="afterInteractive"
      />

      {/* GA config */}
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-WCV2X4VF52');
        `}
      </Script>
    </>
  );
};

export default GoogleAnalytics;

