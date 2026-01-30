import { APP_NAME } from "../config";

export const handleEmailShare = (ProductData) => {

    if (navigator.share) {
        navigator
          .share({
            title: ProductData.productName || APP_NAME,
            text: `Hey check this product out on ${APP_NAME}!`,
            url: window.location.href,
          })
          .then(() => {
          });
      } else {
      }

}


export const handleFBShare = () => {

    let fbShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${window.location.href}&quote=I loved this product on ${APP_NAME}!&description=An awesome creation by corp.`;
    window.open(
        fbShareUrl,
         '_blank' // <- This is what makes it open in a new window.
    );
}