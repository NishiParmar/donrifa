import React from "react";
import _JSXStyle from "styled-jsx/style";

function Header({ STATUS, itemInfo, currentOrderStatus }) {
  const renderHeader = () => {
    if (STATUS === 1) {
      if (itemInfo && itemInfo.status && itemInfo.status.status === 1) {
        return (
          <div className="pl-3 pr-3 mb-2 stillshopping-class d-flex align-items-center justify-content-between" style={{ height: "25px" }}>
            <span className="state_heading_stillShopping">STILL SHOPPING FOR</span>
          </div>
        );
      }
      if (
        (itemInfo && itemInfo.status && itemInfo.status.status !== 3 && itemInfo && itemInfo.status && itemInfo.status.status !== 7) ||
        (itemInfo &&
          itemInfo.status &&
          itemInfo.status.status === 9 &&
          itemInfo &&
          itemInfo.reason &&
          itemInfo.status.statusText === "Pending Confirmation")
      ) {
        return (
          <div className="pl-3 pr-3 mb-2 rejected-class d-flex align-items-center justify-content-between" style={{ height: "25px" }}>
            <span className="state_heading_rejected">REJECTED ITEMS</span>
          </div>
        );
      }
      if (
        (itemInfo && itemInfo.status && itemInfo.status.status === 9 && itemInfo && itemInfo.reason && itemInfo.reason.length > 0) ||
        (itemInfo && itemInfo.status && itemInfo.status.status === 3)
      ) {
        return (
          <div className="pl-3 pr-3 mb-2 rejected-class d-flex align-items-center justify-content-between" style={{ height: "25px" }}>
            <span className="state_heading_rejected">REJECTED ITEMS</span>
          </div>
        );
      }
    } else if (STATUS === 2) {
      if (itemInfo && itemInfo.status && itemInfo.status.status === 2) {
        return (
          <div className="pl-3 pr-3 mb-2 stillshopping-class d-flex align-items-center justify-content-between" style={{ height: "25px" }}>
            <span className="state_heading_stillShopping">STILL SHOPPING FOR</span>
          </div>
        );
      } else if (itemInfo && itemInfo.status && itemInfo.status.status === 8) {
        return (
          <div className="pl-3 pr-3 mb-2 accepted-class d-flex align-items-center justify-content-between" style={{ height: "25px" }}>
            <span className="state-heading-accepted">SHOPPED</span>
          </div>
        );
      } else if (
        (itemInfo && itemInfo.status && itemInfo.status.status === 11) ||
        (itemInfo && itemInfo.status && itemInfo.status.status === 3)
      ) {
        return (
          <div className="pl-3 pr-3 mb-2 rejected-class d-flex align-items-center justify-content-between" style={{ height: "25px" }}>
            <span className="state_heading_rejected">NOT AVAILABLE</span>
          </div>
        );
      } else if (itemInfo && itemInfo.status && itemInfo.status.status === 10) {
        return (
          <div className="pl-3 pr-3 mb-2 replacement-class d-flex align-items-center justify-content-between" style={{ height: "25px" }}>
            <span className="replacement-heading">SUBSTITUTE</span>
          </div>
        );
      }
      // if (
      //   (itemInfo && itemInfo.status && itemInfo.status.status === 1) ||
      //   (itemInfo && itemInfo.status && itemInfo.status.status === 11) ||
      //   (itemInfo && itemInfo.status && itemInfo.status.status === 4) ||
      //   (itemInfo && itemInfo.status && itemInfo.status.status === 8) ||
      //   (itemInfo && itemInfo.status && itemInfo.status.status === 5) ||
      //   (itemInfo && itemInfo.status && itemInfo.status.status === 6)
      // ) {
      //   return (
      //     <div className="pl-3 pr-3 mb-2 stillshopping-class d-flex align-items-center justify-content-between" style={{ height: "25px" }}>
      //       <span className="state_heading_stillShopping">SHOPPED</span>
      //     </div>
      //   );
      // } else if (itemInfo && itemInfo.status && itemInfo.status.status === 2) {
      //   return (
      //     <div className="pl-3 pr-3 mb-2 accepted-class d-flex align-items-center justify-content-between" style={{ height: "25px" }}>
      //       <span className="state-heading-accepted">APPROVED ITEMS</span>
      //     </div>
      //   );
      // } else if (itemInfo && itemInfo.status && itemInfo.status.status === 3) {
      //   return (
      //     <div className="pl-3 pr-3 mb-2 rejected-class d-flex align-items-center justify-content-between" style={{ height: "25px" }}>
      //       <span className="state_heading_rejected">REJECTED ITEMS</span>
      //     </div>
      //   );
      // } else if (itemInfo && itemInfo.status && itemInfo.status.status === 10) {
      //   return (
      //     <div className="pl-3 pr-3 mb-2 replacement-class d-flex align-items-center justify-content-between" style={{ height: "25px" }}>
      //       <span className="replacement-heading">Substitute</span>
      //     </div>
      //   );
      // }
    } else if (STATUS === 3) {
      if (
        // (itemInfo && itemInfo.status && itemInfo.status.status === 1) ||
        // (itemInfo && itemInfo.status && itemInfo.status.status === 2) ||

        // (itemInfo && itemInfo.status && itemInfo.status.status === 6) ||
        // (itemInfo && itemInfo.status && itemInfo.status.status === 7) ||
        (itemInfo && itemInfo.status && itemInfo.status.status === 8) ||
        (itemInfo && itemInfo.status && itemInfo.status.status === 4) ||
        (itemInfo && itemInfo.status && itemInfo.status.status === 5)
        // (itemInfo && itemInfo.status && itemInfo.status.status === 11)
      ) {
        return (
          <div className="pl-3 pr-3 mb-2 accepted-class d-flex align-items-center justify-content-between" style={{ height: "25px" }}>
            <span className="state-heading-accepted">SHOPPED</span>
          </div>
        );
      } else if (itemInfo && itemInfo.status && itemInfo.status.status === 3) {
        return (
          <div className="pl-3 pr-3 mb-2 rejected-class d-flex align-items-center justify-content-between" style={{ height: "25px" }}>
            <span className="state_heading_rejected">REJECTED ITEMS</span>
          </div>
        );
      }
    }
  };
  return (
    <>
      {renderHeader()}
      <style jsx>
        {`
          :global(.state-heading-accepted) {
            //font-weight: 700 !important;
            font-size: 14px;
            color: #16bc42 !important;
          }
          :global(.replacement-heading) {
            color: #eda318 !important;
            //font-weight: 700 !important;
            font-size: 14px;
          }
          :global(.replacement-class) {
            background: #eda31822 !important;
          }

          :global(.state_heading_rejected) {
            //font-weight: 700 !important;
            font-size: 14px;
            color: #fc0808 !important;
          }
          :global(.accepted-class) {
            background-color: #e7faec !important;
          }
          :global(.rejected-class) {
            background-color: rgba(253, 171, 171, 0.4) !important;
          }
          :global(.state_heading_stillShopping) {
            color: #3a3abf !important;
            //font-weight: 700 !important;
          }
          :global(.stillshopping-class) {
            background: #f4f4f4 !important;
          }
        `}
      </style>
    </>
  );
}

export default Header;
