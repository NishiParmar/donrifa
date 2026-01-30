import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Typography from "@material-ui/core/Typography";
import Box from "@material-ui/core/Box";
import FormLabel from "@material-ui/core/FormLabel";
import FormControl from "@material-ui/core/FormControl";
import FormGroup from "@material-ui/core/FormGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormHelperText from "@material-ui/core/FormHelperText";
import Checkbox from "@material-ui/core/Checkbox";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";

// Redux Components
import { connect } from "react-redux";
import {
  RIGHTARROW,
  THEME_COLOR,
  WHITE_COLOR,
  NORMAL_BLACK,
  GREY_VARIANT_8,
  FONT_FAMILY,
  GREY_VARIANT_4,
} from "../../lib/config";
import Image from "../../components/image/image";
import VerticalTabs from "../filters/tabs/vertical-tabs-filters";

// moment
import moment from "moment";

// function a11yProps(index) {
//   return {
//     id: `vertical-tab-${index}`,
//     "aria-controls": `vertical-tabpanel-${index}`
//   };
// }

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <Typography
      component="div"
      role="tabpanel"
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
    >
      <Box pl={3}>{children}</Box>
    </Typography>
  );
}

const styles = (theme) => ({
  root: {
    flexGrow: 1,
    backgroundColor: theme.palette.background.paper,
    display: "flex",
    height: "auto",
  },
  tabs: {
    // borderRight: `1px solid ${theme.palette.divider}`,
    backgroundColor: "#f9f9f9",
    "&:focus": {
      outline: "none",
    },
  },
  labelRoot:{
    label:{
      fontSize: '12px'
    },
    '& .MuiRadio-root': {
      color: "#000",
    },
    '& .MuiTypography-root': {
      fontSize: '12px',
      color: '#000'
    },
    '&, &.Mui-checked': {
      color: THEME_COLOR,
    },
    '& .Mui-checked': {
      color: THEME_COLOR,
    },
  },
  indicator: {
    left: "0px",
    width: "5px",
    backgroundColor: THEME_COLOR,
  },
  selected: {
    backgroundColor: WHITE_COLOR,
    // fontWeight: 600,
    "&:focus": {
      outline: "none",
    },
  },
  wrapper: {
    fontSize: "12px",
    fontFamily: FONT_FAMILY,
    textTransform: "capitalize",
    padding: "10px 0px",
  },
  tabRoot: {
    padding: "20px 10px",
    fontFamily: FONT_FAMILY,
    borderBottom: `1px solid ${GREY_VARIANT_8}`,
    fontSize: "13px",
    // textTransform: "capitalize"
  },
  tabSelected: {
    backgroundColor: WHITE_COLOR,
    "&:focus": {
      outline: "none",
    },
  },
});
class GetOrderMobileFilter extends React.Component {
  state = {
    value: "clear",
    selecteddate: this.props.selecteddate,
    OrderType: this.props.OrderType,
    startDate: this.props.startDate,
    endDate: this.props.endDate,
  };

  // To Close Filter Drawer
  handleCloseFilter = () => {
    this.props.onClose("filterorder");
  };

  // Main Clear Filter Button
  handleClearFilter = () => {
    this.setState({
      selecteddate: "",
      OrderType: "",
      startDate: "",
      endDate: "",
    });
  };

  // Order Time Filter Button Module
  handleChange = (event) => {
    let fromDate;
    let toDate = moment().unix();

    if (event.target.value == "1") {
      fromDate = moment().subtract(1, "months").unix();
    } else if (event.target.value == "3") {
      fromDate = moment().subtract(3, "months").unix();
    } else if (event.target.value == "12") {
      fromDate = moment().subtract(12, "months").unix();
    } else if (event.target.value == "13") {
      fromDate = moment().subtract(13, "months").unix();
    }

    this.setState({
      startDate: fromDate,
      endDate: toDate,
      selecteddate: event.target.value,
    });
  };

  // Order Type Button Module
  handleChangeType = (event) => {
    this.setState({ OrderType: event.target.value });
  };

  // Passing Value to Parent Component
  handleOrder = () => {
    this.props.onClose("filterorder");
    this.props.handleFilterOrder(
      this.state.startDate,
      this.state.endDate,
      "",
      this.state.OrderType
    );

    this.props.handleSelectedDate(
      this.state.selecteddate,
      this.state.OrderType,
      this.state.startDate,
      this.state.endDate
    );
  };

  render() {
    const { classes } = this.props;

    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <div className="filter_content">
                {/* Header Sections */}
                <div className="col-12 py-3 border-bottom sticky-filter-header">
                  <div className="row filterContainer align-items-center pr-0 mx-0">
                    <div className="col-3 pl-0 text-left">
                      <a>
                        <Image
                          src={RIGHTARROW}
                          onClick={this.handleCloseFilter}
                          className="filterIcons" priority
                        />
                      </a>
                    </div>
                    <div className="col-5 text-center pr-0">
                      <h5 className="title m-0">Filters</h5>
                    </div>
                    <div
                      className="col-4 text-right pr-0"
                      onClick={this.handleClearFilter}
                    >
                      <a style={{ fontSize: "12px" }}>Clear Filters</a>
                    </div>
                  </div>
                </div>

                {/* Order Type Filter Module */}
                <div className="col-12 py-3 border-bottom">
                  <h5 className="filter_header">Order Type</h5>
                  <div className={classes.root}>
                    <FormControl
                      component="fieldset"
                      className={classes.formControl}
                    >
                      <RadioGroup
                        aria-label="Filter"
                        className={classes.group}
                        value={
                          this.state.OrderType != undefined
                            ? this.state.OrderType
                            : this.state.OrderType
                        }
                        onChange={this.handleChangeType}
                      >
                        <FormControlLabel
                          value="0"
                          control={<Radio color="primary" />}
                          label="All Order"
                          className={classes.labelRoot}
                        />
                        <FormControlLabel
                          value="12456"
                          control={<Radio color="primary" />}
                          label="Open orders"
                          className={classes.labelRoot}
                        />
                        <FormControlLabel
                          value="7"
                          control={<Radio color="primary" />}
                          label="Completed Orders"
                          className={classes.labelRoot}
                        />
                        <FormControlLabel
                          value="3"
                          control={<Radio color="primary" />}
                          label="Cancelled Orders"
                          className={classes.labelRoot}
                        />
                      </RadioGroup>
                    </FormControl>
                  </div>
                </div>

                {/* Time Filter Module */}
                <div className="col-12 py-4">
                  <h5 className="filter_header">Time Filter</h5>
                  <div className={classes.root}>
                    <FormControl
                      component="fieldset"
                      className={classes.formControl}
                    >
                      <RadioGroup
                        aria-label="Filter"
                        className={classes.group}
                        value={
                          this.state.selecteddate != undefined
                            ? this.state.selecteddate
                            : this.state.selecteddate
                        }
                        onChange={this.handleChange}
                      >
                        <FormControlLabel
                          value="1"
                          control={<Radio color="primary" />}
                          label="Last month"
                          className={classes.labelRoot}
                        />
                        <FormControlLabel
                          value="3"
                          control={<Radio color="primary" />}
                          label="Last 3 months"
                          className={classes.labelRoot}
                        />
                        <FormControlLabel
                          value="12"
                          control={<Radio color="primary" />}
                          label="Last 12 months"
                          className={classes.labelRoot}
                        />
                        <FormControlLabel
                          value="13"
                          control={<Radio color="primary" />}
                          label="Last 1 year"
                          className={classes.labelRoot}
                        />
                      </RadioGroup>
                    </FormControl>
                  </div>
                </div>
              </div>

              {/* Footer Module */}
              <div className="col-12 applyBtnContainer">
                <div className="row align-items-center">
                  <div className="col-12">
                    <button
                      type="button"
                      className="applyBtn"
                      onClick={this.handleOrder}
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </div>

              <style jsx>{`
                .filter_content {
                  width: 100vw;
                  height: 100vh;
                  overflowy: auto;
                }

                .filter_header {
                  font-size: 17px;
                  //font-weight: 600;
                }

                .filterContainer :global(.filterIcons) {
                  height: 14px;
                  margin: 0 8px;
                }

                .filterContent {
                  width: 100vw;
                  height: 100vh;
                  overflowy: auto;
                }

                .sticky-filter-header {
                  padding: 20px 10px;
                }

                .applyBtnContainer {
                  position: fixed;
                  bottom: 0px;
                  left: 0;
                  right: 0;
                  padding: 10px 10px;
                  background: ${WHITE_COLOR};
                  overflow-x: hidden;
                  box-shadow: 0px 0 10px rgba(0, 0, 0, 0.2);
                }

                .products-message {
                  font-size: 13px;
                }

                .product-count {
                  //font-weight: 600;
                }

                .applyBtn {
                  background: ${THEME_COLOR};
                  color: #2F2F2F;
                  border: none;
                  padding: 10px;
                  width: 100%;
                }

                .filterHeading {
                  margin: 0;
                  color: ${NORMAL_BLACK};
                }

                .tabContent {
                  width: 74%;
                  background: ${WHITE_COLOR};
                  padding: 15px 10px;
                }

                .filter-selection-control {
                  padding: 0;
                }

                .filter-selection-control :global(.cbLabel) {
                  font-size: 15px;
                }

                .onScreenColor {
                  height: 18px;
                  width: 22px;
                  border-radius: 2px;
                  margin-right: 20px;
                  margin-top: -2px;
                  // border: 2px solid ${GREY_VARIANT_4}
                }

                .price-filter .container {
                  margin-bottom: 20px;
                }
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    cartProducts: state.cartProducts,
  };
};

export default connect(mapStateToProps)(
  withStyles(styles)(GetOrderMobileFilter)
);
