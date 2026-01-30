import React from "react";
import StillShoppingFor from "./still-shoppingfor";
import Accepted from "./accepted";
import Shopped from "./shopped";
import Cancelled from "./cancelled";
import RejectedItems from "./rejceted-items";
import Susbstitue from "./substitute";
import NewRecommendation from "./new-recommendation";

const CommonInfoHeader = ({
  currentOrderStatus,
  handleCancelOrder,
  accordionNumber,
  onClose,
}) => {
  const renderSectionBasedOnStatus = (arr) => {
    let newArr = [
      { status: "one", otherData: [] },
      { status: "eight", otherData: [] },
      { status: "three", otherData: [] },
      { status: "four", otherData: [] },
      { status: "five", otherData: [] },
      { status: "six", otherData: [] },
      { status: "replacement", otherData: [] },
    ];
    let length = arr && arr.length;
    for (let i = 0; i < length; i++) {
      let newStatus = arr && arr[i] && arr[i].status && arr[i].status.status;
      let newStatusV2 = arr && arr[i] && arr[i].status && arr[i].status;
      if (
        newStatus === 1 ||
        newStatus === 2 ||
        newStatus === 11 ||
        (newStatus === 10 &&
          newStatusV2.updatedBy == "user" &&
          newStatusV2.customerConfirm == true)
      ) {
        newArr[0].otherData.push(arr[i]);
      } else if (newStatus === 8) {
        newArr[1].otherData.push(arr[i]);
      } else if (
        newStatus === 4 ||
        newStatus === 5 ||
        newStatus === 6 ||
        newStatus === 7
      ) {
        newArr[2].otherData.push(arr[i]);
      } else if (newStatus === 3) {
        newArr[3].otherData.push(arr[i]);
      } else if (newStatus === 9) {
        newArr[4].otherData.push(arr[i]);
      } else if (newStatus === 10 && "subsitute" in arr[i]) {
        newArr[5].otherData.push(arr[i]);
      } else if (newStatus === 10 && !("subsitute" in arr[i])) {
        newArr[6].otherData.push(arr[i]);
      }
    }
    return newArr.map((k, i) => {
      if (i === 0) {
        if (k && k.otherData.length > 0) {
          return (
            <StillShoppingFor
              accordionNumber={accordionNumber}
              data={k.otherData}
            />
          );
        }
      } else if (i === 1) {
        if (k && k.otherData.length > 0) {
          return <Shopped data={k.otherData} />;
        }
      } else if (i === 2) {
        if (k && k.otherData.length > 0) {
          return <Accepted data={k.otherData} />;
        }
      } else if (i === 3) {
        if (k && k.otherData.length > 0) {
          return (
            <Cancelled data={k.otherData} accordionNumber={accordionNumber} />
          );
        }
      } else if (i === 4) {
        if (k && k.otherData.length > 0) {
          return (
            <RejectedItems
              onClose={onClose}
              accordionNumber={accordionNumber}
              handleCancelOrder={handleCancelOrder}
              data={k.otherData}
            />
          );
        }
      } else if (i === 5) {
        if (k && k.otherData.length > 0) {
          return (
            <Susbstitue
              onClose={onClose}
              accordionNumber={accordionNumber}
              handleCancelOrder={handleCancelOrder}
              data={k.otherData}
            />
          );
        }
      } else if (i === 6) {
        if (k && k.otherData.length > 0) {
          return (
            <NewRecommendation
              onClose={onClose}
              accordionNumber={accordionNumber}
              handleCancelOrder={handleCancelOrder}
              data={k.otherData}
            />
          );
        }
      }
    });
  };

  return (
    <div>
      {renderSectionBasedOnStatus(
        currentOrderStatus && currentOrderStatus.products
      )}
    </div>
  );
};

export default CommonInfoHeader;
