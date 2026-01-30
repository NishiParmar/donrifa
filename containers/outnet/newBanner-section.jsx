import React, { useState, useEffect } from "react";
import Wrapper from "../../hoc/wrapper";
import Image from "next/image";
import { handleEcomClick } from "../../components/redirect/redirect";
import _JSXStyle from "styled-jsx/style";
import { leftSlide, new_test_banner, rightSlide, THEME_COLOR } from "../../lib/config";
import { blurDataURLCreator, fetchKeyAndGenLink } from "../../lib/cloudfrontImage";
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import { TOP_BRANDS_SECTION } from "../../lib/home-config-data";
import Right_banner from "./Right-banner";


const NEW_Banner_section = (props) => {
  const { entity, isMobile, seqId, title, type, isPriority = false, description, onSlideCount = 1, dotsVisibility = true, _id, width, height, banner_image } = props;
  const [headerHeight, setHeaderHeight] = useState(0);
  const ImageContainerRef = React.useRef(null);
  const scrolledPositionRef = React.useRef(0);

  useEffect(() => {
    handleSelectDots(scrolledPositionRef.current);
    setTimeout(() => {
      const divHeight =
        document.querySelector(".ecomsticky-navbar")?.offsetHeight;
      setHeaderHeight(divHeight);
    }, 1000);

    if (isMobile) return;
    if (!TOP_BRANDS_SECTION.includes(_id)) {
      const intervalId = setInterval(handleAutoScroll, 5000);

      return () => {
        clearInterval(intervalId);
      }
    }
  }, []);

  const autoScrollHandle = () => {
    const scrolledPosition = Math.round(ImageContainerRef?.current.scrollLeft / ImageContainerRef?.current.clientWidth);
    scrolledPositionRef.current = scrolledPosition;
    handleSelectDots(scrolledPosition);
  };

  useEffect(() => {
    if (!isMobile || !banner_image?.length || !ImageContainerRef?.current) return;
    ImageContainerRef?.current.addEventListener("scroll", autoScrollHandle);

    return () => {
      ImageContainerRef?.current?.removeEventListener("scroll", autoScrollHandle);
    }
  }, [banner_image]);

  const handleAutoScroll = () => {
    if (!banner_image.length || !ImageContainerRef?.current) return;
    const ImageContainer = ImageContainerRef?.current;
    if ((scrolledPositionRef.current + 1) < banner_image.length) {
      slideScrollTo(scrolledPositionRef.current + 1);
      ImageContainer.style.transform = `translateX(-${(scrolledPositionRef.current + 1) * 100 / onSlideCount}%)`;
      scrolledPositionRef.current += 1;
    } else {
      ImageContainer.style.transform = `translateX(0%)`;
      slideScrollTo(0);
      scrolledPositionRef.current = 0;
    }
    handleSelectDots(scrolledPositionRef.current);

  }

  // let WebSettings = {
  //   slidesToShow: 1,
  //   autoplay: true,  
  //   dots: true,
  //   lazyLoad: true,
  //   initialSlide: 1,
  //   infinite: true,
  //   speed: 500,
  // };

  // let mobileSettings = {
  //   slidesToShow: 1,
  //   dots: true,
  //   lazyLoad: true,
  //   initialSlide: 0,
  //   infinite: true,
  //   autoplay: false,
  //   speed: 500,
  //   slidesToScroll: 1,
  //   adaptiveHeight: true,
  //   arrows: false,
  // };


  // const handleScrollLeft = () => {
  //   if (!scrolledPositionRef.current || !entity.length) return;
  //   const ImageContainer = ImageContainerRef?.current;
  //   if (ImageContainer) ImageContainer.style.transform = `translateX(-${(scrolledPositionRef.current - 1) * 100 / onSlideCount}%)`;
  //   scrolledPositionRef.current -= 1;
  //   handleSelectDots(scrolledPositionRef.current);
  // }

  // const handleScrollRight = () => {
  //   if (!entity.length || (scrolledPositionRef.current + onSlideCount) >= entity?.length) return;
  //   const ImageContainer = ImageContainerRef?.current;
  //   if (ImageContainer) ImageContainer.style.transform = `translateX(-${(scrolledPositionRef.current + 1) * 100 / onSlideCount}%)`;
  //   scrolledPositionRef.current += 1;
  //   handleSelectDots(scrolledPositionRef.current);
  // }

  const slideScrollTo = (index) => {
    const ImageContainer = ImageContainerRef?.current;
    if (isMobile) {
      const clientWidth = ImageContainer.clientWidth;
      ImageContainer.scrollLeft = (+index) * clientWidth;
    } else {
      if (ImageContainer) ImageContainer.style.transform = `translateX(-${(index) * 100 / onSlideCount}%)`;
    }
  }

  const handleDotsClick = (index) => {
    slideScrollTo(index);
    scrolledPositionRef.current = index;
    handleSelectDots(scrolledPositionRef.current);
  }

  const handleSelectDots = (dotNumber) => {

    if (dotsVisibility) {
      const dotsArray = document.querySelectorAll('button.sliderDots');
      if (!dotsArray.length) return;
      for (let dots = 0; dots < dotsArray.length; dots++) {
        const element = dotsArray[dots];
        element.classList.remove("activeDots");
      }
      dotsArray[dotNumber].classList.add("activeDots");
    }
  }
  // console.log("banner_image", banner_image);
  return (
    <Wrapper>
      <Wrapper>
        {(
          <div
            className={`col-12 overflow-hidden px-0 paddingTopClass position-relative ${isMobile
              ? `${seqId == 3 ? "ecom_bannersspacing" : "px-0 ecom_bannersmobile"}`
              : "ecom_bannerspacing slick_bannerArrow px-0 trendingNowArrows"
              }`}
          >
            {/* {!isMobile && <img src={leftSlide} onClick={handleScrollLeft} className={`left_navigation_arrow position-absolute`} />}
              {!isMobile && <img src={rightSlide} onClick={handleScrollRight} className={`right_navigation_arrow position-absolute`} />} */}
            <div className={`w-100 d-flex slider__box__container ${isMobile ? 'overflow-hidden' : ''}`} ref={ImageContainerRef} style={{ aspectRatio: props.isMobile ? '' : '1170/331' }}>
              {/* <CustomSlider settings={isMobile ? mobileSettings : WebSettings}> */}
              {banner_image && type == 2 &&
                banner_image.map((item, key) => (
                  <span
                    className="bannerLink w-100 h-100"
                    style={{ aspectRatio: props.isMobile ? '' : '1170/331' }}
                    key={"banner-desk-" + key}
                    target="_blank"
                    onClick={() => handleEcomClick(item)}
                  >
                    <span className="ecom_banner h-100 position-relative d-inline-block" style={{
                      height: title == "Banner" && props.isMobile
                        ? ""
                        : title == "Amazing Deals" && props.isMobile
                          ? 200
                          : "", width: isMobile ? "100vw" : "100%", aspectRatio: props.isMobile ? `${width / height}` : ""
                    }}>

                      <Image
                        src={
                          isMobile ? item.image_mobile : item.image_web
                        }
                        alt={item.alt || "Banner Image"}
                        layout="fill"
                        priority={isPriority}
                        unoptimized
                      />
                      {/* <Image
                        src={
                          item.images && item.images[0]
                            ? isMobile ? fetchKeyAndGenLink({
                              URL: item.images[0].extraLarge ||
                                item.images[0].large ||
                                item.images[0].medium, height: 500, quality: 80
                            }) : fetchKeyAndGenLink({
                              URL: item.images[0].extraLarge ||
                                item.images[0].large ||
                                item.images[0].medium, quality: 50, width: 1600
                            })
                            : ""
                        }
                        alt={item.alt || "Banner Image"}
                        layout="fill"
                        // placeholder="blur"
                        // blurDataURL={blurDataURLCreator({
                        //   width: 1000, height: title == "Banner" && props.isMobile
                        //     ? 251
                        //     : title == "Amazing Deals" && props.isMobile
                        //       ? 200
                        //       : 450
                        // })}
                        priority={isPriority}
                        unoptimized
                      /> */}
                    </span>
                  </span>
                ))}
              {/* </CustomSlider> */}
            </div>
            {dotsVisibility && (
              <div className="dotsContainer pt-2 justify-content-center display-flex">
                {banner_image && type == 2 &&
                  banner_image.map((data, index) => (
                    <button className="sliderDots" key={index} onClick={() => handleDotsClick(index)} />
                  ))}
              </div>
            )}
          </div>
        )}
      </Wrapper>
      <>

      </>

      <style jsx>{`
          .dotsContainer button.sliderDots:before {
            color: #B68150;
            content: "○";
            font-size: 22px;

          }

          @supports (-webkit-hyphens:none)
          {
            .dotsContainer button.sliderDots:before {
              color: #B68150;
              content: "○";
              font-size: 14px;
            }
          }

          .dotsContainer button.sliderDots{
            width: 20px;
            height: 20px;
            cursor: pointer;
            font-size: 0;
            line-height: 0;
            display: block;
            padding: 5px;
            color: transparent;
            border: 0;
            outline: none;
            background: transparent;
          }

          .activeDots:before {
            color: ${THEME_COLOR} !important;
            content: "●"!important;
            font-size: 22px !important;
          }
          
          @supports (-webkit-hyphens:none)
          {
            .activeDots:before {
              color: ${THEME_COLOR} !important;
              content: "●"!important;
              font-size: 24px !important;
            }
          }

          .slider__box__container {
            transition: all 0.3s linear;
            scroll-snap-type: x mandatory;
            scroll-behavior: smooth;
          }
          .slider__box__container::-webkit-scrollbar { 
            display: none;
          }
          .bannerLink {
            scroll-snap-align: start;
            cursor: pointer;
          }
          .left_navigation_arrow, .right_navigation_arrow {
            z-index: 9;
            background: #fff;
            border-radius: 50%;
            top: 50%;
            transform: translateY(-50%);
            cursor: pointer;
          }
          .left_navigation_arrow {
            left: 15px;
          }
          .right_navigation_arrow {
            right: 15px;
          }

          .trendingNowArrows > :global(div > .slick-prev) {
            background: #fff;
            border-radius: 50%;
            height: 54px;
            width: 54px;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
            left: 12px;
          }

          .trendingNowArrows > :global(div > .slick-next) {
            background: #fff;
            border-radius: 50%;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
            height: 54px;
            width: 54px;
            right: 14px;
          }

          .trendingNowArrows > :global(div > .slick-prev:before) {
            color: #000 !important;
            border-bottom: 3px solid;
            border-left: 3px solid;
            transform: rotate(45deg);
            left: 22px;
            width: 15px;
            height: 15px;
            position: absolute;
            top: 21px;
            content: "" !important;
            opacity: inherit !important;
          }

          .trendingNowArrows > :global(div > .slick-next:before) {
            color: #000 !important;
            border-bottom: 3px solid;
            border-left: 3px solid;
            transform: rotate(-135deg);
            right: 23px;
            width: 15px;
            height: 15px;
            position: absolute;
            top: 20px;
            content: "" !important;
            opacity: inherit !important;
          }

          :global(.slick-dots li button:before){
            color: ${THEME_COLOR}!important;
            content: '○'!important;
            font-size: 22px;
          }
          :global(.slick-dots li.slick-active button:before){
            color: ${THEME_COLOR}!important;
            content: '●'!important;
            font-size: 22px;
          }
          :global(.slick-dots li){
            margin: 0px!important;
          }
          .paddingTopClass {
            margin-top: ${title === "Amazing Deals" ? "20px" : "0px"};
            margin-bottom: ${title === "Amazing Deals" ? "20px" : "0.7003vw"};
            margin: auto;
          }

          :global(.ecom_bannersmobile) {
            padding-top: ${props.isMobile ? "0px !important" : "40px !important"};
            // padding-bottom: 30px!important;
          }

          :global(.ecom_bannersspacing) {
            padding-top: 35px;
          }

          @media only screen and (min-width: 600px) and (max-width: 1000px) {
            :global(.ecom_bannerspacing) {
              border-top: 1px solid #ddd;
              padding-top: 15px;
            }
          }

        `}</style>

    </Wrapper>
  );
};

export default NEW_Banner_section;