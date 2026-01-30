import React from "react";
import _JSXStyle from "styled-jsx/style";
// Wrapper Components
import Wrapper from "../../../hoc/wrapper";


// Assets && Color
import {
  FONT_FAMILY,
  WHITE_COLOR,
  THEME_COLOR,
  DEFAULT_CURRENCY,
  COLORS_KEY,
  DEFAULT_CURRENCY_SYMBOL,
  FONT_FAMILY2,
  NORMAL_TICKET,
  NORMAL_TICKET_IMG,
  SELECTED_TICKET_IMG,
  BebasNeue_REGULAR,
} from "../../../lib/config";


class Ticekes extends React.Component {
  state = {
  };

  render() {
    const {  } = this.state;
    const { ProductData, onClose, variants, DefaultTicekt ,changeTicket, locale } = this.props;

    let currency = ProductData
      ? ProductData.currencySymbol
      : DEFAULT_CURRENCY_SYMBOL;
    return (
      <Wrapper>
        <div className="py-4 varient_content">
         <div className="col-12">
            <p className="ProductName">{ProductData?.productName}</p>
         </div>
            {variants?.length > 0 && (
                variants.map((data,index) => (
                <div className="col-12 py-2" key={index} onClick={()=> changeTicket(data)}>
                    <div className={`${DefaultTicekt == data?.ticketId ? "mySelectedTicket" : "myDefaultTicket"}  px-5`}>
                        <div className={`${DefaultTicekt == data?.ticketId ? "Ticektprice" : "price"} py-3 text-center `}>
                            <span>{currency}{" "}{data?.price} {" "}</span> 	&nbsp;&nbsp;
                            <span>({data?.numberOfTicket} {locale?.Tickets})</span>
                        </div>
                    </div>
                </div> 
                ))
            )}
        </div>
      

        <style jsx>{`
         .varient_content {
            height: 547px;
            margin-bottom: 70px !important;
            border-top: 17px solid ${THEME_COLOR};
            overflow-y: auto;
          }
          .ProductName {
            font-family: ${BebasNeue_REGULAR};

            font-size:31px;
          }
          .Ticektprice{
            font-weight: 900;
            font-size:15px;
            color:#000000;
            text-transform:uppercase;
          }
          .myDefaultTicket{
            background: url(${NORMAL_TICKET_IMG}) no-repeat !important;
            cursor: pointer;
            background-size: 100% 100%!important;
          }
          .mySelectedTicket{
            background: url(${SELECTED_TICKET_IMG}) no-repeat !important;
            cursor: pointer;
            background-size: 100% 100%!important;
          }
          .price {
            font-size:15px;
            color:#9599B9;
            text-transform:uppercase;
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default Ticekes;
