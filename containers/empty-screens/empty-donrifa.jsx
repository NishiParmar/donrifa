import React from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import {FONT_FAMILY, WHITE_COLOR,} from "../../lib/config";

const EmptyDonrifa = (props) => {
  let {image,MainMsg,message} = props;

  return (
    <Wrapper>
        <div className="Empty_screen">
            <div className="row m-0">
                <div className="col-12 pt-5">
                    <img src={image} className="Empty_img" alt="empty-image"/>

                    <div className="Empty_heading">
                        <p className="m-0 Empty_heading">{MainMsg || ""}</p>
                         <p className="m-0 Empty_subheading">{message || ""}</p>
                    </div>
                </div>
            </div>
        </div>
      <style jsx>
        {`
        .Empty_screen {
           background:${WHITE_COLOR};
        }
        .Empty_img {
            width: 100%;
            max-width: 100%;
            max-height: 80%;
            object-fit: contain;
        }
        .Empty_heading {
            font-size: 22px;
            font-family: ${FONT_FAMILY};
            text-align: center;
            text-transform: uppercase;
        }
        .Empty_subheading  {
            font-size: 15px;
            font-family: ${FONT_FAMILY};
            text-align: center; 
            text-transform: capitalize;
            color: var(--font-color-grey);
        }
          
        `}
      </style>
    </Wrapper>
  );
};



export default EmptyDonrifa;
