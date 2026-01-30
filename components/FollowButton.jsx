import React, { useState } from 'react';
import { THEME_COLOR } from '../lib/config';

import { CircularProgress } from '@material-ui/core';
import Button from './button/button';

function FollowButton(props) {
  // use
  return (
    <div className="col-2 d-flex p-0 align-items-start">
      {/* <div className="col pl-0 pr-2">
        <Button
          variant="contained"
          className="Contact_Btn cursor custom__btn w-100"
          onClick={() =>
            this.dialogOpenHanler("isModalContact")
          }
          type="button"
        >
          CONTACT
        </Button>
      </div> */}
      <div className="col pr-0 pl-2">
        <Button
          variant="contained"
          className="Follow_Btn cursor custom__btn w-100"
          // onClick={props.onClick}
          type="button"
          onClick={() =>
            props.handleFavStore(
              props.storeData,
              props.favriteUser
            )
          }
        >
          {props.flag ? <CircularProgress size={20} className="buttonProgress" />
            :props.text
          }
        </Button>
      </div>
      <style jsx>{
        `
        :global(.Follow_Btn) {
          background: #ffffff;
          color: ${THEME_COLOR};
          border: 2px solid ${THEME_COLOR};
          width: ${props.isMobileViewServer ? "100px" : "150px"}  !important;
        }
        `
      }</style>
    </div>
  )
}

export default FollowButton;
