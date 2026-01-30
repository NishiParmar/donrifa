import React from 'react'
import StarRateIcon from '@material-ui/icons/Star';
import ArrowRightIcon from '@material-ui/icons/KeyboardArrowRight';
import _JSXStyle from "styled-jsx/style";
import Image from '../../components/image/image';
import Wrapper from '../../hoc/wrapper'
import { Dumm_User_1, NOTES_ICON, RATE_STAR, SIDE_BANNER1, DUMMY_PRODUCT1, DUMMY_PRODUCT2, SIDE_BANNER2, THEME_COLOR, THUM_DOWN, THUM_UP, WHITE_COLOR, PlaceHolder_Review } from '../../lib/config'
import { convertToFloat } from '../../lib/math/convertToFloat';

const reviewImages = [
    {
        img: SIDE_BANNER2
    },
    {
        img: SIDE_BANNER1
    },
    {
        img: SIDE_BANNER2
    },
    {
        img: SIDE_BANNER1
    },
    {
        img: SIDE_BANNER2
    }
];

const dummyProduct = [
    {
        productImg: DUMMY_PRODUCT1
    },
    {
        productImg: DUMMY_PRODUCT2
    },
    {
        productImg: DUMMY_PRODUCT1
    }
];

const Arrow = ({ className, style, onClick }) => (
    <button style={{ ...style, right: 0, backgroundColor: 'transparent' }} onClick={onClick} className={`${className} reactSlick_Arrow`} />
);

const LeftArrow = ({ className, style, onClick }) => (
    <button style={{ ...style, left: '-10px', backgroundColor: 'transparent' }} onClick={onClick} className={`${className} reactSlick_Arrow`} />
);
const Settings = {
    dots: false,
    infinite: false,
    arrows: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <Arrow />,
    prevArrow: <LeftArrow />,
    // responsive: [
    //   {
    //     breakpoint: 1240,
    //     settings: {
    //       slidesToShow: 4,
    //       slidesToScroll: 4,
    //       infinite: false,
    //     },
    //   },
    // ],
    // responsive: [
    //   {
    //     breakpoint: 1000,
    //     settings: {
    //       slidesToShow: 3,
    //       slidesToScroll: 3,
    //       infinite: false,
    //     },
    //   },
    // ],
    // responsive: [
    //   {
    //     breakpoint: 500,
    //     settings: {
    //       slidesToShow: 2,
    //       slidesToScroll: 2,
    //       infinite: false,
    //     },
    //   },
    // ],
};

const productReviewSettings = {
    dots: false,
    infinite: false,
    arrows: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1
};
const productReviews = (props) => {
    const { raviewData, isMobile } = props;
    return (
        <Wrapper>
            {
                isMobile ?
                    raviewData && raviewData.length > 0 ?
                        <div className='pt-4'>
                            {raviewData.map((items) => {
                                return (
                                    <div className='main_conatiner px-3'>
                                        <div className='d-flex justify-content-between align-items-center'>
                                            <div className='start_module'>
                                                <div className='d-flex person_rate px-2 py-1 justify-content-center'>
                                                    <div className='rateBox'>{convertToFloat(items.rating, 1)}</div>
                                                    <div className='pl-1'>
                                                        <StarRateIcon style={{
                                                            fontSize: '20px',
                                                            color: WHITE_COLOR
                                                        }}
                                                        />
                                                    </div>
                                                </div>

                                            </div>
                                            <div className='text-muted pt-2 font14'>
                                                {items.sellerSince}
                                            </div>
                                        </div>
                                        <div className='lite_font font12 pt-2'>
                                            {items.sellerReview}
                                        </div>
                                        <div className='font-weight-bold pt-2 font14'>
                                            {items.userName}
                                        </div>
                                    </div>
                                )
                            })}

                        </div>
                        :
                        <div
                            style={{ minHeight: "335px" }}
                            className="w-100 row flex-column justify-content-center align-items-center"
                        >
                            <img src={PlaceHolder_Review} width="100px" alt=""/>
                            <p className="mt-3" style={{ color: "gray", fontSize: "14px" }}>
                                No Reviews Found
                            </p>
                        </div>
                    :
                    raviewData && raviewData.length > 0 ?
                        <div className='pt-4'>
                            {raviewData.map((items) => {
                                return (
                                    <div className='d-flex py-3 customerReviews'>
                                        <div className='col-2 border-right d-flex align-items-center flex-column justify-content-center'>
                                            <div className='d-flex person_rate px-4 py-2 justify-content-center'>
                                                <div className='rateBox'>{convertToFloat(items.rating, 1)}</div>
                                                <div className='pl-1'>
                                                    <StarRateIcon style={{
                                                        fontSize: '20px',
                                                        color: WHITE_COLOR
                                                    }}
                                                    />
                                                </div>
                                            </div>
                                            <div className='text-muted pt-2 font14'>{items.sellerSince}</div>
                                        </div>
                                        <div className='col-8'>
                                            <div className='lite_font font12'>{items.sellerReview}</div>
                                            {/* <p className='' style={{ fontSize: "13px", fontWeight: "600" }}>{items.dateTime}</p> */}
                                            <div className='d-flex overflow-auto pt-3'>
                                                {/* <CustomSlider settings={productReviewSettings}> */}
                                                {/* {dummyProduct.map((data, id) => (
                                            <div className='px-2 review_product' key={id}>
                                                <Image src={data.productImg} width="100%" className="" />
                                            </div>
                                        ))} */}
                                                {/* </CustomSlider> */}
                                            </div>
                                        </div>
                                        <div className='col-2 border-left d-flex align-items-center flex-column justify-content-center'>
                                            {/* <div className='personImg'>
                                        <Image src={Dumm_User_1} width="100%" className="reviewer" />
                                    </div> */}
                                            <div className='font-weight-bold pt-2 font14'>{items.userName}</div>
                                            {/* <div className='d-flex'>
                                        <div className='d-flex pr-1 align-items-center'>
                                            <div><Image src={THUM_UP} width="12px" className="" /></div>
                                            <div className='font12 pl-1'>669</div>
                                        </div>
                                        <div className='d-flex pl-1 align-items-center'>
                                            <div><Image src={THUM_DOWN} width="14px" className="" /></div>
                                            <div className='font12 pl-1'>669</div>
                                        </div>
                                    </div> */}
                                        </div>
                                    </div>
                                )
                            })}


                        </div>
                        : <div
                            style={{ minHeight: "335px" }}
                            className="w-100 row flex-column justify-content-center align-items-center"
                        >
                            <img src={PlaceHolder_Review} width="100px" alt=""/>
                            <p className="mt-3" style={{ color: "gray", fontSize: "14px" }}>
                                No Reviews Found
                            </p>
                        </div>}
            <style jsx>
                {`
                .person_rate{
                    background: #07BA7D;
                    border-radius: 6px;
                }
                .ReviewsTitle{
                    color: ${THEME_COLOR};
                }
                .font24{
                    font-size: 24px;
                }
                .rateBox{
                    color: #fff;
                }
                .font14{
                    font-size: 14px;#808080
                }
                .font12{
                    font-size: 12px;#808080
                }
                .lite_font{
                    color: #898989;
                }
                .reviewer{
                    border-radius: 50px;
                }
                .customerReviews{
                    border-bottom: 1px solid #C9CBDD;
                }
                .customerReviews:last-child{
                    border-bottom: none !important;
                }
                .review_product{
                     width:85px!important;
                     height:85px!important;
                }
                .personImg{
                    width:90px;
                }
                :global(.personImg img){
                    border-radius: 50px;
                }
                .reviewImg__sections{
                    height: 200px !important;
                    width: 200px !important;
                }
                :global(.reactSlick_Arrow:before){
                    font-size: 25px;
                }
                `}
            </style>
        </Wrapper>
    )
}

export default productReviews
