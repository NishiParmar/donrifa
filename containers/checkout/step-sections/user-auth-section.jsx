import React from "react";

const UserAuthSections = props => {
  const { userProfileData } = props;
  return (
    <div className="login_head">
      <div className="mt-3">
        <span className="cmn_checkcolor mr-2">Name:</span>
        <span style={{ textTransform: "capitalize" }}>
          {userProfileData && userProfileData.userProfileData}
        </span>
      </div>
      <div className="mb-3">
        <span className="cmn_checkcolor mr-2">Phone:</span>
        <span>{userProfileData && userProfileData.mobile}</span>
      </div>
    </div>
  );
};

export default UserAuthSections;
