import { CircularProgress } from '@material-ui/core';
import _JSXStyle from "styled-jsx/style";
import PropTypes from 'prop-types'
import React, { Component } from 'react'
import StarRatings from 'react-star-ratings';
import Button from '../../components/button/button';
import Image from '../../components/image/image';
import { STORE_PROFILE, THEME_COLOR, WHITE_COLOR } from '../../lib/config';
import { attachListener, removeListener } from '../../lib/eventManagement';
import { convertToFloat } from '../../lib/math/convertToFloat';
import { RESIZE, SCROLL } from '../../listeners/listener';
import Wrapper from '../../hoc/wrapper';
import { getCookie } from '../../lib/session';

class Productstickyheader extends Component {
    state = {
        ProductAddCart: false,
    };

    componentDidMount() {
        // attach event listeners
        // attachListener(window, RESIZE, this.handleResize);
        attachListener(window, SCROLL, this.handleScroll);
    }

    // remove resources in this life cycle
    componentWillUnmount = () => {
        removeListener(window, SCROLL, this.handleScroll);
    };

    handleScroll = () => {
        if (window.scrollY > 200) {
            this.setState({ ProductAddCart: true });
        } else {
            this.setState({ ProductAddCart: false });
        }
    };

  render() {
    const { storeData, handleFavStore, favriteUser, flag, text } = this.props; 
    return (
      <Wrapper>
        {storeData && this.state.ProductAddCart ? (
            <div className="ProductAddCart">
                <div className="p-3 pt-4">
                    <div className='container'>
                        <div className="d-flex">
                        <div className="col-auto p-0">
                            <div className="">
                            <Image
                                src={
                                    storeData.logoImages.logoImageweb ||
                                    STORE_PROFILE
                                }
                                className="storeProfileReveal"
                                priority
                            />
                            </div>
                        </div>
                        <div className="col">
                            <div className=" d-flex flex-column justify-content-between ">
                            <div className="text-uppercase storeTitle">
                                {storeData.storeName.en}
                            </div>
                                <div className="d-flex align-items-center pt-2">
                                    <div>
                                        <StarRatings
                                            rating={storeData?.avgRating || 0}
                                            starDimension="15px"
                                            starSpacing="3"
                                            starRatedColor="#ffcd2f"
                                        />
                                    </div>
                                    <div className="pl-2">
                                        {convertToFloat(storeData.avgRating, 1) ||
                                            "0.0"}{" "}
                                        |{" "}
                                        {storeData && storeData.favouriteUsers
                                            ? storeData.favouriteUsers.length
                                            : 0}{" "}
                                        followers
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-2 d-flex p-0 align-items-center">
                            <div className="col pr-0 pl-2 d-flex justify-content-right" >
                                <Button
                                    variant="contained"
                                    className="Follow_Btn cursor custom__btn w-100"
                                    // onClick={props.onClick}
                                    type="button"
                                    onClick={() =>
                                    handleFavStore(
                                        storeData,
                                        favriteUser
                                    )
                                    }
                                >
                                    {flag ? <CircularProgress size={20} className="buttonProgress" />
                                        : text 
                                    }
                                </Button>
                            </div>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
        ) : ""}
        <style jsx>{`
          
          
          .ProductAddCart {
            position: fixed;
            // top:  ${getCookie("catId") ? `141px` : `100px`};
            top:  ${getCookie("catId") ? `100px` : `100px`};
            padding: 0px 10px;
            width: 100%;
            z-index: 9;
            background: ${WHITE_COLOR};
            // box-shadow: 1px 1px 12px 1px rgba(0, 0, 0, 0.2);
            box-shadow: 0px 3px 0px -1px rgba(0, 0, 0, 0.1);
            transition: all 0.6s ease 0s;
          }
          :global(.storeProfileReveal){
            width: 70px;
            height: 70px;
            border-radius: 14px;
           
          }
          .storeTitle {
            font-size: 18px;
            //font-weight: 700;
          }
          :global(.Follow_Btn) {
            background: #ffffff;
            color: ${THEME_COLOR};
            border: 2px solid ${THEME_COLOR};
            width: ${this.props.isMobileViewServer ? "100px" : "150px"}  !important;
          }
          :global(.custom__btn) {
            padding: 5px 15px;
            border-radius: 30px;
          }
          .buttonProgress {
            color: THEME_COLOR;
            position: absolute;
            top: 50%;
            left: 50%;
            marginTop: -12;
            marginLeft: -12;
          }
        `}</style>
      </Wrapper>
    )
  }
}

export default Productstickyheader