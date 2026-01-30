import React from "react";
import _JSXStyle from "styled-jsx/style";
import {
  MuiPickersUtilsProvider,
  DatePicker,
  TimePicker,
} from "@material-ui/pickers";
import DateFnsUtils from "@date-io/date-fns";
import Wrapper from "../../hoc/wrapper";
import DateRangeIcon from "@material-ui/icons/DateRange";
import WatchLaterOutlinedIcon from "@material-ui/icons/WatchLaterOutlined";

const DateTimePicker = (props) => {
  return (
    <Wrapper>
      <div className="Select_timing">
        <div className="row d-flex flex-column align-items-center justify-content-center">
          <div className="col-auto picker">
            <MuiPickersUtilsProvider utils={DateFnsUtils}>
              <DatePicker
                margin="normal"
                id="date-picker-dialog"
                label={
                  <div>
                    <span>Select Date</span> <span className="redcir">*</span>
                  </div>
                }
                leftArrowButtonProps={{
                  "aria-label": "change date",
                }}
                value={props.selectedDate}
                onChange={props.handleDateChange}
                autoOk={true}
                disablePast
                inputVariant="outlined"
                InputLabelProps={{
                  shrink: true,
                }}
                InputProps={{
                  endAdornment: (
                    <DateRangeIcon style={{ color: "#00000033" }} />
                  ),
                }}
                placeholder="Select"
              />
            </MuiPickersUtilsProvider>
          </div>

          <div className="col-auto picker">
            <MuiPickersUtilsProvider utils={DateFnsUtils}>
              <TimePicker
                margin="normal"
                label={
                  <div>
                    <span>Select Time</span> <span className="redcir">*</span>
                  </div>
                }
                value={props.selectedTime}
                onChange={props.handleTimeChange}
                autoOk={true}
                inputVariant="outlined"
                InputLabelProps={{
                  shrink: true,
                }}
                InputProps={{
                  endAdornment: (
                    <WatchLaterOutlinedIcon style={{ color: "#00000033" }} />
                  ),
                }}
                placeholder="Select"
              />
            </MuiPickersUtilsProvider>
            {props.invalidTime ? (
              <p className="invalid_time m-0">
                choose future delivery time only
              </p>
            ) : (
              ""
            )}
          </div>
        </div>
      </div>
      <style jsx>{`
        .Select_timing {
          width: 100%;
        }
        .redcir {
          color: red;
        }
        .invalid_time {
          font-size: 13px;
          color: red;
          text-transform: capitalize;
        }
      `}</style>
    </Wrapper>
  );
};

export default DateTimePicker;
