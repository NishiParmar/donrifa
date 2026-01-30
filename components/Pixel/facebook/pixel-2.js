import React from "react";

export default () => (
  <React.Fragment>
    <script
      dangerouslySetInnerHTML={{
        __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '913575219375684');
fbq('track', 'Purchase', {value: 0.00, currency: 'USD'});`,
      }}
    />
    <noscript
      dangerouslySetInnerHTML={{
        __html: `<img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=913575219375684&ev=PageView&noscript=1" />`,
      }}
    />
    <script
      dangerouslySetInnerHTML={{
        __html: `gtag('event', 'conversion', { 'send_to': 'G-WCV2X4VF52/vMPCCPKV7PIBEJ-ehdAB', 'value': 1.0, 'currency': 'INR', 'transaction_id': '' }); 
`,
      }}
    ></script>
  </React.Fragment>
);
