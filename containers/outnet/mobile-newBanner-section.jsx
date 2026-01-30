import React, { useState, useEffect, useRef } from "react";
import Wrapper from "../../hoc/wrapper";
import Image from "next/image";
import { handleEcomClick } from "../../components/redirect/redirect";
import { leftSlide, rightSlide, THEME_COLOR } from "../../lib/config";
import { TOP_BRANDS_SECTION } from "../../lib/home-config-data";

const Mobile_Banner_section = (props) => {
  const {
    entity,
    isMobile,
    seqId,
    title,
    type,
    isPriority = false,
    onSlideCount = 1,
    dotsVisibility = true,
    _id,
    banner_image = [],
  } = props;

  const [headerHeight, setHeaderHeight] = useState(0);
  const ImageContainerRef = useRef(null);
  const scrolledPositionRef = useRef(0);

  useEffect(() => {
    handleSelectDots(scrolledPositionRef.current);

    setTimeout(() => {
      const divHeight =
        document.querySelector(".ecomsticky-navbar")?.offsetHeight;
      setHeaderHeight(divHeight || 0);
    }, 1000);

    if (isMobile) return;

    if (!TOP_BRANDS_SECTION.includes(_id)) {
      const intervalId = setInterval(handleAutoScroll, 5000);
      return () => clearInterval(intervalId);
    }
  }, []);

  const autoScrollHandle = () => {
    const scrolledPosition = Math.round(
      ImageContainerRef?.current.scrollLeft / ImageContainerRef?.current.clientWidth
    );
    scrolledPositionRef.current = scrolledPosition;
    handleSelectDots(scrolledPosition);
  };

  useEffect(() => {
    if (!isMobile || !banner_image?.length || !ImageContainerRef?.current) return;

    ImageContainerRef.current.addEventListener("scroll", autoScrollHandle);
    return () => {
      ImageContainerRef.current?.removeEventListener("scroll", autoScrollHandle);
    };
  }, [banner_image]);

  const handleAutoScroll = () => {
    if (!banner_image.length || !ImageContainerRef?.current) return;
    const ImageContainer = ImageContainerRef.current;

    if (scrolledPositionRef.current + 1 < banner_image.length) {
      slideScrollTo(scrolledPositionRef.current + 1);
      ImageContainer.style.transform = `translateX(-${(scrolledPositionRef.current + 1) * 100 / onSlideCount
        }%)`;
      scrolledPositionRef.current += 1;
    } else {
      ImageContainer.style.transform = `translateX(0%)`;
      slideScrollTo(0);
      scrolledPositionRef.current = 0;
    }

    handleSelectDots(scrolledPositionRef.current);
  };

  const slideScrollTo = (index) => {
    const ImageContainer = ImageContainerRef?.current;
    if (isMobile) {
      const clientWidth = ImageContainer.clientWidth;
      ImageContainer.scrollLeft = +index * clientWidth;
    } else {
      ImageContainer.style.transform = `translateX(-${index * 100 / onSlideCount
        }%)`;
    }
  };

  const handleDotsClick = (index) => {
    slideScrollTo(index);
    scrolledPositionRef.current = index;
    handleSelectDots(scrolledPositionRef.current);
  };

  const handleSelectDots = (dotNumber) => {
    if (dotsVisibility) {
      const dotsArray = document.querySelectorAll("button.sliderDots");
      if (!dotsArray.length) return;
      dotsArray.forEach((el) => el.classList.remove("activeDots"));
      dotsArray[dotNumber]?.classList.add("activeDots");
    }
  };

  return (
    <Wrapper>
      <div
        className={`col-12 overflow-hidden px-0 paddingTopClass position-relative ${isMobile
          ? `${seqId === 3 ? "ecom_bannersspacing" : "px-0 ecom_bannersmobile"}`
          : "ecom_bannerspacing slick_bannerArrow px-0 trendingNowArrows"
          }`}
        style={{ backgroundColor: "#F6CD46" }}
      >
        <div
          className={`w-100 d-flex slider__box__container ${isMobile ? "overflow-hidden" : ""
            }`}
          ref={ImageContainerRef}
          style={{ aspectRatio: props.isMobile ? "" : "1170/331" }}
        >
          {banner_image &&
            type === 2 &&
            banner_image.map((item, key) => (
              <span
                className="bannerLink w-100 h-100"
                key={"banner-desk-" + key}
                onClick={() => handleEcomClick(item)}
              >
                <span
                  className="ecom_banner position-relative d-inline-block"
                  style={{
                    width: "100vw",
                    height: isMobile ? "250px" : "auto",
                  }}
                >
                  <Image
                    src={
                      isMobile && item.image_mobile
                        ? item.image_mobile
                        : item.image_web
                    }
                    alt={item.alt || "Banner Image"}
                    layout="fill"
                    priority={isPriority}
                    unoptimized
                  />
                </span>
              </span>
            ))}
        </div>

        {dotsVisibility && (
          <div className="dotsContainer pt-2 justify-content-center display-flex">
            {banner_image &&
              type === 2 &&
              banner_image.map((_, index) => (
                <button
                  className="sliderDots"
                  key={index}
                  onClick={() => handleDotsClick(index)}
                />
              ))}
          </div>
        )}
      </div>

      <style jsx>{`
  /* Dots container styling */
  .dotsContainer {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
    padding: 6px 12px;
    width: fit-content;
    margin: 5px auto 0 auto; /* centers the dot container */
  }

  /* Inactive dot */
  .dotsContainer button.sliderDots {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 1px solid #000; /* black border */
    background: transparent; /* hollow circle */
    cursor: pointer;
    transition: all 0.3s ease;
  }

  /* Active dot */
  .dotsContainer button.sliderDots.activeDots {
    background: #000; /* solid black */
    border-color: #000;
    transform: scale(1.2); /* slight enlargement */
  }

  /* Remove pseudo-content-based old dots */
  .dotsContainer button.sliderDots:before {
    content: none !important;
  }

  /* Banner scroll container styling */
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
`}</style>

    </Wrapper>
  );
};

export default Mobile_Banner_section;