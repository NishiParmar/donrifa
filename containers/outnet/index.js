// Main React Components
import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import _JSXStyle from "styled-jsx/style";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";


// Imported Components
const Category_section = dynamic(() => import("./category-section"));
const NEW_Banner_section = dynamic(() => import("./newBanner-section"));
const Mobile_Banner_section = dynamic(() => import("./mobile-newBanner-section"));
const ProductSlider = dynamic(() => import("./New-product-slider"));

// Fixtuer Module
import { donrifa_product, donrifa_product1, mobileWidth, new_test_banner, tabletWidth, THEME_COLOR } from "../../lib/config";
import ScrollToTop from "./scroll-to-top";
import { TOP_BRANDS_SECTION } from "../../lib/home-config-data";
import { Testimonialsdata } from "../../services/testimonials";

function renderHomePage(props) {
  const { data, isMobile } = props;
  const [testimonial, setTestimonial] = useState([]);

  useEffect(() => {
    TestimonilaAPI();
  }, [])

  const TestimonilaAPI = () => {
    Testimonialsdata()
      .then((data) => {
        setTestimonial(data?.data?.data)
      })
      .catch((er) => {
        setTestimonial([]);
      })
  }


  const handleGetSlideCount = (section) => {
    if (TOP_BRANDS_SECTION.includes(section?._id)) {
      return 2
    } else {
      return 1
    }
  }

  const handleDotsVisibility = (section) => {
    if (TOP_BRANDS_SECTION.includes(section?._id)) {
      return false
    } else {
      return true
    }
  }


  const DemoData3 = [{
    brandName: "APPlE I PAd AIR",
    buttonText: "",
    desc: "APPlE I PAd AIR",
    images: [{
      altText: "dsdsd",
      extraLarge: donrifa_product,
      large: donrifa_product,
      medium: donrifa_product,
    }],
    price: "$200",
    perc: "20",
    buttonText: "there are 13 hour left",
  }, {
    brandName: "APPlE I PAd AIR",
    buttonText: "",
    desc: "APPlE I PAd AIR",
    images: [{
      altText: "dsdsd",
      extraLarge: donrifa_product1,
      large: donrifa_product1,
      medium: donrifa_product1,
    }],
    price: "$200",
    perc: "44",
    buttonText: "there are 13 hour left",
  }, {
    brandName: "APPlE I PAd AIR",
    buttonText: "",
    desc: "APPlE I PAd AIR",
    images: [{
      altText: "dsdsd",
      extraLarge: donrifa_product,
      large: donrifa_product,
      medium: donrifa_product,
    }],
    price: "$200",
    perc: "80",
    buttonText: "there are 13 hour left",
  }, {
    brandName: "APPlE I PAd AIR",
    buttonText: "",
    desc: "APPlE I PAd AIR",
    images: [{
      altText: "dsdsd",
      extraLarge: donrifa_product1,
      large: donrifa_product1,
      medium: donrifa_product1,
    }],
    price: "$200",
    perc: "60",
    buttonText: "there are 13 hour left",
  }, {
    brandName: "APPlE I PAd AIR",
    buttonText: "",
    desc: "APPlE I PAd AIR",
    images: [{
      altText: "dsdsd",
      extraLarge: donrifa_product,
      large: donrifa_product,
      medium: donrifa_product,
    }],
    price: "$200",
    perc: "60",
    buttonText: "there are 13 hour left",
  }, {
    brandName: "APPlE I PAd AIR",
    buttonText: "",
    desc: "APPlE I PAd AIR",
    images: [{
      altText: "dsdsd",
      extraLarge: donrifa_product1,
      large: donrifa_product1,
      medium: donrifa_product1,
    }],
    price: "$200",
    perc: "60",
    buttonText: "there are 13 hour left",
  }, {
    brandName: "APPlE I PAd AIR",
    buttonText: "",
    desc: "thetetete ysasaskhdkjhasg",
    images: [{
      altText: "dsdsd",
      extraLarge: donrifa_product,
      large: donrifa_product,
      medium: donrifa_product,
    }],
    price: "$200",
    perc: "60",
    buttonText: "there are 13 hour left",
  }]
  const DemoData4 = [{
    smallHeader: "become",
    header: "Winner",
    Dec: ["Every Week Our List Of Winners Continues To Grow. Play Today!"],
    button: false,
    image: new_test_banner,
    button: true,
  }]


  const handleHomepageUI = (section) => {
    const { isMobile } = props;
    switch (section.type) {
      case 1:
        return !isMobile ? <Category_section {...section} isMobile={isMobile} testimonialdata={testimonial} /> : "";

      case 2:
        return !isMobile ? <NEW_Banner_section onSlideCount={handleGetSlideCount(section)} dotsVisibility={handleDotsVisibility(section)} {...section} isMobile={isMobile} tabelview={props.tabelview} isPriority /> : <Mobile_Banner_section onSlideCount={handleGetSlideCount(section)} dotsVisibility={handleDotsVisibility(section)} {...section} isMobile={isMobile} tabelview={props.tabelview} isPriority />;

      case 3:
        return !isMobile ? <ProductSlider {...section} isMobile={isMobile} /> : "";

    }
  };

  return (
    <Wrapper>
      {handleHomepageUI(data)}

      {/* Back to Top Button Module */}

      <ScrollToTop />
      <style jsx>{`
        :global(.brand_text) {
          font-size: 14px;
        }
        
        :global(.ecom_view, .ecom_view:hover) {
          margin: 0;
          -webkit-text-decoration: underline;
          /* text-decoration: underline; */
          cursor: pointer;
          border: 1px solid  ${THEME_COLOR};
          border-radius: 21px;
          padding: 6px 0px;
          display: flex;
          justify-content: center;
          color: ${THEME_COLOR};
        }       

        @media screen and (max-width: ${tabletWidth}) {
          :global(.carousel_sectionmobile) {
            height: 345px;
            background-color:#ffffff;
            // background-color:#f2f4fe;
            display: flex;
            align-items: center;
          }
          .up_arrow {
            position: fixed;
            right: 31px;
            bottom: 95px;
            z-index: 9;
            display: flex;
            align-items: center;
            background: rgb(255,255,255);
            -webkit-border-radius: 50%;
            -moz-border-radius: 50%;
            border-radius: 50%;
            height: 50px;
            width: 50px;
            -webkit-box-shadow: rgb(149 157 165/20%)0px 1px 3px;
            -moz-box-shadow: rgb(149 157 165/20%)0px 1px 3px;
            box-shadow: rgb(149 157 165/20%)0px 1px 3px;
            justify-content: center;
          }
  
          .up_arrow img {
            width: 35%;
            padding: 0;
          }
        }
        
        @media screen and (max-width: ${mobileWidth}) {
          :global(.carousel_sectionmobile) {
            height: 245px;
            background-color:#fffff;
            // background-color:#f2f4fe;
            display: flex;
            align-items: center;
          }
        }

        

        :global(.ecom_header h4) {
          font-size: 22px;
          margin-bottom: 5px;
          text-transform: capitalize;
          //font-weight: 600;
          color: ${THEME_COLOR}
        }

        :global(.ecom_header p) {
          font-size: 14px;
          color: #332E20;
          margin: 0;
        }

        @media only screen and (min-width: 960px) and (max-width: 1024px) {
          :global(.brand_header) {
            font-size: 30px !important;
          }
        }

        @media only screen and (min-width: 600px) and (max-width: 1000px) {
          :global(.brand_header) {
            font-size: 30px !important;
          }
        }

        .border-top{
          border-top: 1px solid #edeef9;
        }
      `}</style>

    </Wrapper>
  );
}

export default React.memo(renderHomePage);
