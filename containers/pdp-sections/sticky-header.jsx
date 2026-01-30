import React from "react";
import Reveal from "react-reveal/Reveal";
import { withStyles } from "@material-ui/core/styles";
import Button from "@material-ui/core/Button";
import MenuItem from "@material-ui/core/MenuItem";
import FormControl from "@material-ui/core/FormControl";
import Select from "@material-ui/core/Select";

// Redux Compoents
import { connect } from "react-redux";

// Re-uasble Components
import Image from "../../components/image/image";

import { convertToFloat } from "../../lib/math/convertToFloat";
import { THEME_COLOR } from "../../lib/config";

const styles = (theme) => ({
  breadCrumbsRoot: {
    justifyContent: "center",
    flexWrap: "wrap",
  },
  selectEmpty: {
    marginTop: 0,
  },
  root: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    width: 70,
    "&:focus": {
      outline: "none",
    },
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid",
    textAlign: "center",
    boxShadow: "none !important",
  },
  buttoncart: {
    margin: "0",
    padding: "7px 20px",
    background: THEME_COLOR,
    boxShadow: "none !important",
  },
  leftIcon: {
    marginRight: theme.spacing.unit,
  },
});

const StickyHeader = (props) => {
  const { ProductAddCart, ProductData, currencySymbol, classes } = props;

  return (
    <Reveal effect="fadeInUp">
      {ProductAddCart ? (
        <div className="col-12 ProductAddCart ass">
          <div className="row align-items-center">
            <div className="col-6">
              <div className="row align-items-center">
                <div className="col-3 text-center">
                  <Image
                    src={
                      ProductData && ProductData.images
                        ? ProductData.images[0].image
                        : ""
                    }
                    width="70px"
                    height="65px"
                    priority
                  />
                </div>
                <div className="col-9">
                  <p className="m-0">
                    <strong>
                      {ProductData && ProductData ? ProductData.brandName : ""}
                    </strong>
                  </p>
                  <p className="m-0">
                    {ProductData && ProductData ? ProductData.productName : ""}
                  </p>
                </div>
              </div>
            </div>
            <div className="col-6">
              <div className="row align-items-center justify-content-end">
                <div className="col-auto HeaderPrice">
                  <p className="m-0">
                    {" "}
                    {currencySymbol}{" "}
                    {convertToFloat(
                      ProductData && ProductData.finalPriceList
                        ? ProductData.finalPriceList.basePrice
                        : 0.0,
                      2
                    )}
                  </p>
                  <p className="m-0">
                    {" "}
                    {currencySymbol}{" "}
                    {convertToFloat(
                      ProductData && ProductData.finalPriceList
                        ? ProductData.finalPriceList.finalPrice
                        : 0.0,
                      2
                    )}
                  </p>
                </div>
                <div className="p-0 col-auto">
                  <form className={classes.root} autoComplete="off">
                    <FormControl className={classes.formControl}>
                      <Select
                        value={""}
                        // onChange={this.handleChange}
                        displayEmpty
                        name="Product"
                        className={classes.selectEmpty}
                      >
                        <MenuItem value="">2</MenuItem>
                        <MenuItem value={10}>3</MenuItem>
                        <MenuItem value={20}>4</MenuItem>
                        <MenuItem value={30}>5</MenuItem>
                      </Select>
                    </FormControl>
                  </form>
                </div>
                <div className="col-auto">
                  <Button
                    variant="contained"
                    color="secondary"
                    className={classes.buttoncart}
                    // onClick={this.addToCart.bind(this, ProductData)}
                  >
                    <i className={`${classes.leftIcon}  mr-2 fas fa-plus`} />
                    ADD TO CART
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        " "
      )}
    </Reveal>
  );
};

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProps, null)(withStyles(styles)(StickyHeader));
