import React, { useState } from "react";
import _JSXStyle from "styled-jsx/style";
import Button from "../../components/button/button";
import { FatLeftArrow, THEME_COLOR } from "../../lib/config";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormControl from "@material-ui/core/FormControl";

const ReportDrawer = ({
  reportReasons,
  onClose,
  selectReasonToCancelOrderFunc,
  handleCancelOrder,
}) => {
  const [selected, setSelect] = useState({});
  return (
    <section className="getorder_content">
      <div className="py-3 col-12 border-bottom order-page-header">
        <div className="m-0 align-items-center row">
          <div className="col-4 p-0" onClick={onClose}>
            <img src={FatLeftArrow} alt="left-arrow" height={20} width={20} />
          </div>
          <div className="col-8 px-0">
            <h6 className="m-0 heading">Select Reason</h6>
          </div>
        </div>
      </div>
      <div className="pt-3">
        {reportReasons &&
          reportReasons.map((k, i) => (
            <div className="col-12 py-1" onClick={() => setSelect(k)} key={i}>
              <div className="row align-items-center">
                <RadioGroup
                  aria-label="filter"
                  name="filter1"
                  value={selected}
                  onChange={(changeEvent) =>
                    setSelect(changeEvent.target.value)
                  }
                >
                  <FormControlLabel
                    value={k.reason}
                    control={<Radio color="primary" />}
                    label={k.reason}
                    labelPlacement="start"
                  />
                </RadioGroup>

                {/* <div className="col-11 reason">{k.reason}</div>
                <input
                  type="radio"
                  value={k.reason}
                  checked={selected === k.reason}
                  onChange={(changeEvent) => setSelect(changeEvent.target.value)}
                /> */}
              </div>
            </div>
          ))}
      </div>

      <Button
        className="m_cancelOrderBtn"
        onClick={() => {
          selectReasonToCancelOrderFunc(selected);
          handleCancelOrder();
        }}
      >
        Save
      </Button>

      <style jsx>
        {`
          .getorder_content {
            width: 100vw;
            height: 100vh;
          }
          .heading {
            font-size: 18px;
            color: #222222;
            //font-weight: 600;
          }
          :global(.m_cancelOrderBtn) {
            width: 96%;
            bottom: 20px;
            padding: 10px;
            color: rgb(255, 255, 255);
            background: ${THEME_COLOR};
            border: none;
            position: absolute;
            margin-left: 2%;
          }
          :global(.MuiTypography-body1) {
            width: 290px !important;
          }
          .reason {
            font-family: Poppins;
            font-size: 16px;
          }
          .selected {
          }
          .notSelected {
          }
        `}
      </style>
    </section>
  );
};

export default ReportDrawer;
