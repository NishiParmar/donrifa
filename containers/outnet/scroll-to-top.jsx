import React from 'react'
import { Ecom_DownArrow } from '../../lib/config';
import { attachListener, removeListener } from '../../lib/eventManagement';
import { SCROLL } from '../../listeners/listener';

const ScrollToTop = () => {
  const [showIcon, setshowIcon] = React.useState(false);

  React.useEffect(() => {
    attachListener(window, SCROLL, handleScroll); // attach event listeners

    return () => {
        removeListener(window, SCROLL, handleScroll);
    }

  }, []);

   // Take User Scroll Event
   const handleScroll = () => {
    if (window.scrollY > 175) {
      setshowIcon(true);
    } else {
      setshowIcon(false);
    }
  };

    // Scroll Top
    const handlePosition = () => {
        window.scroll({
            top: 0,
            left: 0,
            behavior: "smooth",
        });
    };
    return (
        <>
            {showIcon && <div className="up_arrow" onClick={handlePosition}>
                <img src={Ecom_DownArrow} alt=""/>
            </div>}
            <style jsx>
                {`
                 .up_arrow {
                    cursor: pointer;
                    position: fixed;
                    right: 32px;
                    bottom: 85px;
                    z-index: 199;
                    background: rgb(255,255,255);
                    border-radius: 50%;
                    height: 41px;
                    width: 41px;
                    box-shadow: rgb(149 157 165 / 20%) 0px 1px 3px;
                  }
          
                  .up_arrow img {
                    padding-left: 11px;
                    padding-top: 14px;
                    width: 75%;
                  }
          
                `}
            </style>
        </>
    )
}

export default ScrollToTop;