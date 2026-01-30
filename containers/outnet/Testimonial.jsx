import React from 'react'
import Image from "next/image";
import Wrapper from "../../hoc/wrapper";
import { blurDataURLCreator } from '../../lib/cloudfrontImage';
import CustomSlider from '../../components/slider/slider';
import { FONT_FAMILY2, FONT_FAMILY_IM, FONT_FAMILY_NEWS, FONT_FAMILY_LIGHT, FONT_FAMILY3_BOLD, comma_icon } from '../../lib/config';

let webSettings = {
  arrows: false,
  dots: false,
  infinite: false,
  speed: 300,
  slidesToShow: 4,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1440,
      settings: {
        slidesToShow: 4.6,
        slidesToScroll: 1,
        dots: false,
        infinite: false,
      },
    },
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 4.5,
        slidesToScroll: 1,
        dots: false,
        infinite: false,
      },
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
        dots: false,
        infinite: false,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        dots: false,
        infinite: false,
      },
    },
    {
      breakpoint: 512,
      settings: {
        slidesToShow: 2.5,
        slidesToScroll: 1,
        dots: false,
        infinite: false,
      },
    },
  ],
};

const Testimonial = (props) => {
  const { testmonailData, title } = props;

  return (
    <Wrapper>
      <div className={"col-12 sale_title_container"}>
        <div className='testmonial_title text-center'>
          <h2>{title}</h2>
        </div>
        <div className='col-12 m-auto pt-4 d-flex'>

          {Array.isArray(testmonailData) && testmonailData.length > 0 &&
            testmonailData?.map((item, index) =>
              <Wrapper key={index}>
                <div className='col-4 text-center'>
                  <h5 className='quote'>{item?.caseStudyDescription}</h5>
                  <div className='testmonailSection'>
                    <Image
                      width={50}
                      height={50}
                      src={comma_icon}
                      priority
                    />
                  </div>
                  <div className='quote_img'>
                    <Image
                      unoptimized
                      src={item?.customerPhoto?.webUrl
                      }
                      width={150}
                      height={150}
                      placeholder="blur"
                      blurDataURL={blurDataURLCreator({ width: 150, height: 150 })}
                      className='image_tag'
                      priority
                    />
                  </div>
                  <h6 className='profile_name pt-2'>-{item?.customerName}</h6>
                </div>
              </Wrapper>
            )
          }
        </div>

      </div>

      <style jsx>{`
            .testmonial_title h2{
                font-family: ${FONT_FAMILY3_BOLD} !important;
                font-size: 32px;
                color: #717171;
            }
            :global(.testmonailSection){
              top: -26px;
              z-index: -9;
              position: absolute;
              left: 50%;
              transform: translateX(-50%) translateY(0%);
            }
            .quote {
                color:#717171;
                font-family:${FONT_FAMILY_IM};
                font-size:16px;
            }
            .profile_name {
                color:#717171;
                font-family:${FONT_FAMILY_NEWS};
                font-size:14px;
            }

            :global(.image_tag) {
                border-radius:50%;
            }
               
            
            `}</style>
    </Wrapper>
  );
}

export default Testimonial