import dynamic from "next/dynamic";
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { CLOSE_SNACKBAR } from "../../redux/actions/actionTypes";

const Snackbar = dynamic(() => import("../snackbar-new/snackbar"),{ ssr: false });

function SnackbarWrapper() {
  const snackBarConfig = useSelector((state) => state.snackBar)
  const dispatch = useDispatch();

  const handleSnackbarClose = () => {
    dispatch({type: CLOSE_SNACKBAR, data: false})
  }

  return (
    <>
      {snackBarConfig?.open && <Snackbar
            vertical={snackBarConfig.vertical}
            horizontal={snackBarConfig.horizontal}
            type={snackBarConfig.variant}
            message={snackBarConfig.message}
            autoHideDuration={snackBarConfig.timeout}
            open={snackBarConfig.open}
            onClose={handleSnackbarClose}
      />}
    </>
  );
}

export default SnackbarWrapper;