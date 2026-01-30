import React from 'react'
import { Dialog, DialogActions, DialogContent, DialogContentText, Button, DialogTitle } from "@material-ui/core";

const ConfirmationDialog = (props) => {
    const {open, closeDialog, TitleText, ContentText, handleDialog} = props
    return (
        <Dialog open={open} onClose={closeDialog}>
              <DialogTitle style={{paddingBottom: "0px"}} id="alert-dialog-slide-title"> {TitleText}</DialogTitle>
              <DialogContent>
                <DialogContentText style={{lineHeight: "1.3", marginBottom: "0px"}} id="alert-dialog-slide-description">
                  {ContentText}
                </DialogContentText>
              </DialogContent>
              <DialogActions>
                <Button onClick={closeDialog} color="primary">
                  NO
                </Button>
                <Button onClick={handleDialog} color="primary">
                  YES
                </Button>
              </DialogActions>
          </Dialog>
    )
}

export default ConfirmationDialog
