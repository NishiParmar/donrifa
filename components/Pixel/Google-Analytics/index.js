
export const analytics_removeFromCart = (productData) => {
    const  { gtag } = window;
    if(productData){      
      if(gtag){
        gtag("event", "remove_from_cart", {
          currency: productData?.currencyCode,
          value: productData?.accounting?.unitPrice,
          items: [
            {
              item_id: productData?._id,
              item_name:  productData?.name,
              affiliation: productData?.storeName,
              currency: productData?.currencyCode,
              discount: productData?.offerDiscount,
              item_brand: productData?.brandName,
              price: productData?.accounting?.unitPrice,
            }
          ]
        });
      }
    }
  }

  export const analytics_viewPromotion = (PromotionCoupon) => {
    const  { gtag } = window;
    if(PromotionCoupon){      
      if(gtag){
        gtag("event", "view_promotion", {
          promotion_id: PromotionCoupon?.promo_id,
          promotion_name: PromotionCoupon?.title,
          // items: [
          //   {
          //     item_id: "SKU_12345",
          //     item_name: "Stan and Friends Tee",
          //     affiliation: "Google Merchandise Store",
          //     coupon: "SUMMER_FUN",
          //     currency: "USD",
          //     discount: 2.22,
          //     index: 0,
          //     item_brand: "Google",
          //     item_category: "Apparel",
          //     item_category2: "Adult",
          //     item_category3: "Shirts",
          //     item_category4: "Crew",
          //     item_category5: "Short sleeve",
          //     item_list_id: "related_products",
          //     item_list_name: "Related Products",
          //     item_variant: "green",
          //     location_id: "ChIJIQBpAG2ahYAR_6128GcTUEo",
          //     price: 9.99,
          //     quantity: 1
          //   }
          // ]
        });
      }
    }
  }
  export const analytics_beginCheckout = (cartData) => {
    const  { fbq, gtag } = window;
    if(cartData){      
      if(gtag){
        gtag("event", "begin_checkout", {
          currency: cartData?.currencyCode,
          coupon: cartData?.offerDetails?.offerTitle,
          items: cartData?.map((item, index) => {return {
            item_id: item?._id,
            item_name: item?.name,
            currency: item?.currencyCode,
            index: index,
            item_brand: item?.brandName,
            item_list_id: item?.storeId,
            item_list_name: item?.storeName,
            price: item?.accounting?.unitPrice,
            quantity: item?.quantity?.value
          }})
        });
      }

      if(fbq){
        fbq('track', 'InitiateCheckout');
      }
    }
  }
  export const analytics_addToCart = (data) => {
    const  { fbq, gtag } = window;
    if(data){      
      if(gtag){
        gtag("event", "add_to_cart", {
          currency: data?.currency,
          value: data?.price,
          items: [
            {
              item_id: data?.childProductId,
              item_name: data?.productName,
              currency: data?.currency,
              discount: data?.finalPriceList?.discountPrice,
              item_brand: data?.brandName,
              price: data?.price,
            }
          ]
        });
      }
      
      if(fbq){
        fbq('track', 'AddToCart');
      }
    }
  }
  export const analytics_viewItem = (product) => {
    const  { gtag } = window;
      if(gtag){
        gtag("event", "view_item", {
          currency: product?.currency,
          value: product?.finalPriceList?.finalPrice,
          items: [
            {
              item_id: product?.childProductId,
              item_name: product?.productName,
              currency: product?.currency,
              discount: product?.finalPriceList?.discountPrice,
              item_brand: product?.brandName,
              price: product?.finalPriceList?.finalPrice,
              quantity: 1
            }
          ]
        });        
      }
    }
    export const analytics_viewItemList = (productList, prodListCount) => {
        const  { gtag } = window;
          if(gtag){
            gtag("event", "view_item_list", {
              item_list_id: productList?.[0]?.brandId,
              item_list_name: productList?.[0]?.brandName,
              items: [
                {
                  item_id: productList?.[0]?.childProductId,
                  item_name: productList?.[0]?.productName,
                  affiliation: productList?.[0]?.brandName,
                  currency: productList?.[0]?.currency,
                  discount: productList?.[0]?.discountPrice,
                  item_list_id: productList?.[0]?.brandId,
                  item_list_name: productList?.[0]?.brandName,
                  price: productList?.[0]?.price,
                  quantity: prodListCount && prodListCount
                }
              ]
            });        
          }
        }
        export const analytics_purchaseEvent = (cartData, products) => {
            const { fbq, gtag } = window;
            if(cartData && products){      
              if(gtag){
                gtag("event", "purchase", {
                  value: cartData?.accounting?.finalTotal,
                  tax: cartData?.accounting?.taxAmount,
                  shipping: cartData?.accounting?.deliveryFee,
                  currency: cartData?.currencyCode,
                  coupon: cartData?.coupon,
                  items: products.map((item, index) => {            
                      return {
                        item_id: item?._id,
                       item_name: item?.name,
                       coupon: item?.offerDetails?.offerTitle,
                       currency: item?.currencyCode,
                       item_brand: item?.brandName,
                       item_list_id: item?.storeId,
                       item_list_name: item?.storeName,
                       item_variant: item?.color,
                       price: item?.accounting?.finalTotal,
                     }
                  })
              });
              }
        
              let productFbqPayload = cartData &&
                cartData.sellers &&
                cartData.sellers.length > 0 &&
                cartData.sellers.length > 0 ? cartData.sellers.map((sellers) => sellers.products.map((items) => (
                {
                    id: items._id,
                    quantity: items?.quantity?.value,
                    // item_id: items?.sku,
                    // item_name: items.name,
                    // price: items?.accounting?.subTotal,
                    // brand: items.brandName,
                    // position: index + 1,
                    // storeName: items.storeName,
                    // storeId: items.storeId,
                }))).flat(Infinity) : "";
        
              // facebook analytics
              if(fbq){
                fbq('track', 'Purchase',
                  // begin parameter object data
                  {
                    value: cartData.accounting.finalTotal,
                    currency: cartData.currencyCode,
                    contents: productFbqPayload,
                    content_type: 'product'
                  }
                  // end parameter object data
                );
              }
            }
          }

          export const analytics_selectContent = (promoCodeData) => {
            const  { gtag } = window;
            if(promoCodeData){
              if(gtag){
                gtag('event', 'select_content', {
                  promotions: [
                    {
                      id: promoCodeData.promo_id,
                      name: promoCodeData.promo_code,
                    }
                  ]
                });
                
              }
            }
        
            // const { dataLayer } = window;
            // if(dataLayer){  
            //     const eventToPush = {
            //       ecommerce: {
            //         promoView:{
            //           promotions: [
            //             {
            //               id: promoCodeData.promo_id,
            //               name: promoCodeData.promo_code,
            //             }
            //           ]
            //         }
            //       }
            //     };
            //     dataLayer.push(eventToPush);       
            // }
          }

          // For GTA 
          export const handleDataLayer = (transactionId = "", myCart) => {
            const  { fbq, gtag } = window;
            //FBQ Facebook
        
            // const { myCart } = this.props;
            if(myCart){
              let productPayload = myCart &&
                myCart.sellers &&
                myCart.sellers.length > 0 &&
                myCart.sellers.length > 0 ? myCart.sellers.map((sellers) => sellers.products.map((items) => (
                  {
                    item_id: items?.sku,
                    item_name: items.name,
                    price: items?.accounting?.subTotal,
                    quantity: items?.quantity?.value,
                    // index: items._id,
                    // brand: items.brandName,
                    // position: index + 1,
                    // storeName: items.storeName,
                    // storeId: items.storeId,
                }))).flat(Infinity) : "";
        
              let productFbqPayload = myCart &&
                myCart.sellers &&
                myCart.sellers.length > 0 &&
                myCart.sellers.length > 0 ? myCart.sellers.map((sellers) => sellers.products.map((items) => (
                  {
                    id: items._id,
                    quantity: items?.quantity?.value,
                    // item_id: items?.sku,
                    // item_name: items.name,
                    // price: items?.accounting?.subTotal,
                    // brand: items.brandName,
                    // position: index + 1,
                    // storeName: items.storeName,
                    // storeId: items.storeId,
                }))).flat(Infinity) : "";
        
              // facebook analytics
              if(fbq){
                fbq('track', 'Purchase',
                  // begin parameter object data
                  {
                    value: myCart.accounting.finalTotal,
                    currency: myCart.currencyCode,
                    contents: productFbqPayload,
                    content_type: 'product'
                  }
                  // end parameter object data
                );
              }
        
              //GTAG Google analytics 
              if(gtag){
                gtag('event', 'purchase', {
                  transaction_id: transactionId,
                  affiliation: "",
                  value: myCart?.accounting?.finalTotal,
                  currency: myCart?.currencyCode,
                  tax: myCart?.accounting?.taxAmount,
                  shipping: convertToFloat(
                    myCart.accounting
                      ? myCart.accounting.deliveryFee
                      : "0.00",
                    2
                  ),
                  items: productPayload,
                });
              }
            }
        
            //GMT google analytics
        
            // if(dataLayer){
            //   const { myCart } = this.props;
            //   let impressions = myCart &&
            //     myCart.sellers &&
            //     myCart.sellers.length > 0 &&
            //     myCart.sellers[0].products.length > 0 ? myCart.sellers[0].products.map((items, index) => {
            //       return (
            //         {
            //           name: items.name,
            //           id: items._id,
            //           price: items?.accounting?.subTotal,
            //           // brand: items.brandName,
            //           // position: index + 1,
            //           quantity: items.quantity.value,
            //           sku: "sku"
            //           // storeName: items.storeName,
            //           // storeId: items.storeId,
            //         }
            //       )
          
            //     }) : "";
            //   const eventToPush =  {
            //     event: "Shopping_Completion",
            //     ecommerce: {
            //       purchase: {
            //         actionField: {
            //           id: transactionId
            //         },
            //         products: impressions
            //       }
            //     }
            //   };
            //   dataLayer.push(eventToPush);
            // }
          }