import React from 'react'
import StarRateIcon from '@material-ui/icons/Star';
import ArrowRightIcon from '@material-ui/icons/KeyboardArrowRight';
import _JSXStyle from "styled-jsx/style";
import Image from '../../../components/image/image';
import Wrapper from '../../../hoc/wrapper'
import RatingBar from "../../rating/bar-rating";
import { Dumm_User_1, NOTES_ICON, RATE_STAR, SIDE_BANNER1, DUMMY_PRODUCT1, DUMMY_PRODUCT2, SIDE_BANNER2, THEME_COLOR, THUM_DOWN, THUM_UP, WHITE_COLOR } from '../../../lib/config'
import { convertToFloat } from '../../../lib/math/convertToFloat';
import CustomSlider from '../../../components/slider/slider';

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
    <button style={{...style, right: 0, backgroundColor: 'transparent'}} onClick={onClick} className={`${className} reactSlick_Arrow`} />
  );

  const LeftArrow = ({ className, style, onClick }) => (
    <button style={{...style, left: '-10px', backgroundColor: 'transparent'}} onClick={onClick} className={`${className} reactSlick_Arrow`} />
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
const pdpReviews = (props) => {
    const { reviewData } = props;
    return (
        <Wrapper>
            <div className='d-flex border-bottom pb-4'>
                <div className='col-auto pr-2 pl-0'>
                    <Image src={RATE_STAR} height="15px" className="" priority/>
                </div>
                <div className='col-4 pl-1'>
                    <div className='font-weight-bold'>Reviews & Ratings (10K)</div>
                    <div className='d-flex'>
                        <div className='col-5 pl-0 pr-2'>
                            <div className='ReviewsTitle pt-1'>Write Review</div>
                            <div className='py-3'>
                                <div className='d-flex align-items-center font24'>
                                    <div className='font-weight-bold'>{convertToFloat(reviewData?.TotalStarRating, 1)}</div>
                                    <span> / 5</span>
                                    <div className='d-flex pl-2'>
                                        <StarRateIcon style={{
                                            fontSize: '30px',
                                            color: THEME_COLOR
                                        }}
                                        />
                                    </div>
                                </div>
                                <div className='text-muted'>41031 verified ratings</div>
                            </div>
                            <div>
                                <div className='font24 font-weight-bold'>85%</div>
                                <div className='text-muted'>Recommended</div>
                            </div>
                        </div>
                        <div className='col-7 pl-2 pr-0'>
                            <RatingBar
                             reviewData={reviewData || 3}
                             fontSize="12px"
                             marginTop="2px"
                             ratinglineWidth="59%"
                            />
                        </div>
                    </div>
                </div>
                <div className='col-8'>
                    <CustomSlider settings={Settings}>
                     {reviewImages.map((reviewImg, index) => (
                         <div className='px-2 reviewImg__sections'>
                             <Image key={index} src={reviewImg.img} width="100%" className="" priority/>
                         </div>
                     ))}
                    </CustomSlider>
                </div>
            </div>
            <div className='pt-4'>
                <div className='font-weight-bold'>Most Useful Reviews</div>
                <div className='d-flex py-3 customerReviews'>
                    <div className='col-2 border-right d-flex align-items-center flex-column justify-content-center'>
                        <div className='d-flex person_rate px-4 py-2 justify-content-center'>
                            <div className='rateBox'>4.0</div>
                            <div className='pl-1'>
                                <StarRateIcon style={{
                                    fontSize: '20px',
                                    color: WHITE_COLOR
                                }}
                                />
                            </div>
                        </div>
                        <div className='text-muted pt-2'>2 days ago</div>
                    </div>
                    <div className='col-8'>
                        <div>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknowntook a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries.</div>
                        <div className='d-flex overflow-auto pt-3'>
                            {/* <CustomSlider settings={productReviewSettings}> */}
                            {dummyProduct.map((data, id) => (
                                <div className='px-2 review_product' key={id}>
                                    <Image src={data.productImg} width="100%" className="" priority/>
                                </div>
                            ))}
                            {/* </CustomSlider> */}
                        </div>
                    </div>
                    <div className='col-2 border-left d-flex align-items-center flex-column justify-content-center'>
                        <div className='personImg'>
                            <Image src={Dumm_User_1} width="100%" className="reviewer" priority/>
                        </div>
                        <div className='font-weight-bold pt-2'>Josephine Joseph</div>
                        <div className='d-flex'>
                            <div className='d-flex pr-1'>
                                <div><Image src={THUM_UP} width="12px" className="" priority/></div>
                                <div>669</div>
                            </div>
                            <div className='d-flex pl-1'>
                                <div><Image src={THUM_DOWN} width="14px" className="" priority/></div>
                                <div>669</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='d-flex py-3 customerReviews'>
                    <div className='col-2 border-right d-flex align-items-center flex-column justify-content-center'>
                        <div className='d-flex person_rate px-4 py-2 justify-content-center'>
                            <div className='rateBox'>4.0</div>
                            <div className='pl-1'>
                                <StarRateIcon style={{
                                    fontSize: '20px',
                                    color: WHITE_COLOR
                                }}
                                />
                            </div>
                        </div>
                        <div className='text-muted pt-2'>2 days ago</div>
                    </div>
                    <div className='col-8'>
                        <div>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknowntook a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries.</div>
                        <div className='d-flex overflow-auto pt-3'>
                            {/* <CustomSlider settings={productReviewSettings}> */}
                            {dummyProduct.map((data, id) => (
                                <div className='px-2 review_product' key={id}>
                                    <Image src={data.productImg} width="100%" className="" priority/>
                                </div>
                            ))}
                            {/* </CustomSlider> */}
                        </div>
                    </div>
                    <div className='col-2 border-left d-flex align-items-center flex-column justify-content-center'>
                        <div className='personImg'>
                            <Image src={Dumm_User_1} width="100%" className="reviewer" priority/>
                        </div>
                        <div className='font-weight-bold pt-2'>Josephine Joseph</div>
                        <div className='d-flex'>
                            <div className='d-flex pr-1'>
                                <div><Image src={THUM_UP} width="12px" className="" priority/></div>
                                <div>669</div>
                            </div>
                            <div className='d-flex pl-1'>
                                <div><Image src={THUM_DOWN} width="14px" className="" priority/></div>
                                <div>669</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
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
                    font-size: 15px;
                    color: #fff;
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

export default pdpReviews
