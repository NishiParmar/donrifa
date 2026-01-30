import { editCart } from "../../services/cart";
import {
  getCartAction,
  addToCartAction,
  alreadyCartCreated,
  cartLoading,
  productOutStock,
  productStock,
  addCartProductId,
  itemAddedtoCart,
} from "../../redux/actions/cart/cart";
import { getAllProductsFromCart } from "../../lib/product/product";
import { getCookie } from "../session";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";

// const store = createStore();

export const addToCart = (event, product) => {
  event.stopPropagation();
};

const updateCart = (
  product,
  operationType,
  newQuantity,
  callback,
  productInCart,
  walletTickets,
  resolve,   // 👈 ADD
  reject 
) => {
  callback(cartLoading(true));
  callback(addCartProductId(product.parentProductId));
  callback(itemAddedtoCart(false));

  let finalQty =
    operationType == 0
      ? newQuantity
      : operationType == 1
        ? newQuantity + 1
        : newQuantity - 1;

  let finalAction =
    finalQty == 0 ? 3 : operationType == 1 || operationType == 2 ? 2 : 1;
  let createCartPayload = {
    
    centralProductId: product.parentProductId,
    productId: product.childProductId,
    unitId: product.unitId,
    storeId:
      product.supplier && product.supplier.id ? product.supplier.id : product?.storeId,
    ticketId: product?.ticketId && !walletTickets ? product?.ticketId : '',
    campaignId:product?.campaignId,
    countryId:product?.countryId,
    addToCartOnId:product?.addToCartOnId,
    newQuantity: finalQty,
    action: productInCart > -1 ? finalAction : 1,
    offers: product.offers || {},
    cartType: 2,  
    walletTickets:walletTickets ? walletTickets : "",
    deliveryAddress: {
      latitude: (getCookie("lat") && getCookie("lat") !== 'null' && getCookie("lat") !== 'undefined') ? getCookie("lat") : "0",
      longitude: (getCookie("long") && getCookie("long") !== 'null' && getCookie("long") !== 'undefined') ? getCookie("long") : "0",
    },
  };

  editCart(createCartPayload)
    .then((data) => {
      if (data?.name == "error") {
        // callback(productOutStock(data?.message));
        callback({ 
          type: SHOW_SNACKBAR, 
          data: {
              vertical: "bottom",
              horizontal: "left",
              message: data?.message,
              variant: "error",
              timeout: 3000,
              open: true,
            }
        });
        callback(productStock(true));
        callback(getCartAction());
        callback(itemAddedtoCart(false));
        reject?.(data);
      } else {
        callback(getCartAction());
        callback(itemAddedtoCart(true));
        // callback(productOutStock("Product Added Sucessfully"));
        callback({ 
          type: SHOW_SNACKBAR, 
          data: {
              vertical: "bottom",
              horizontal: "left",
              message: "Product Added Sucessfully",
              variant: "success",
              timeout: 3000,
              open: true,
            }
        });
        resolve?.(data);
      }

      setTimeout(() => {
        callback(cartLoading(false));
      }, 1500);
    })
    .catch((err) => {
      callback(alreadyCartCreated("demo"));
      callback(itemAddedtoCart(false));
       reject?.(err);   
    });
};

const patchCartQty = (product, newQuantity, callback, productInCart) => {
  callback(cartLoading(true));
  callback(addCartProductId(product.parentProductId));
  callback(itemAddedtoCart(false));

  let createCartPayload = {
    centralProductId: product.parentProductId || product.centralProductId,
    productId:
      product._id || product.childProductId || product.centralProductId,
    storeId: product.storeId
      ? product.storeId
      : product.supplier && product.supplier.id
        ? product.supplier.id
        : "0",
    // storeId: "0",
    // storeId: getCookie("storeid") ? getCookie("storeid") : "0",
    newQuantity: newQuantity,
    action: newQuantity == 0 ? 3 : 2,
    offers: product.offers || {},
    cartType: 2,
    deliveryAddress: {
      latitude: (getCookie("lat") && getCookie("lat") !== 'null' && getCookie("lat") !== 'undefined') ? getCookie("lat") : "0",
      longitude: (getCookie("long") && getCookie("long") !== 'null' && getCookie("long") !== 'undefined') ? getCookie("long") : "0",
    },
  };

  product.unitId && product.unitId.length > 0
    ? (createCartPayload["unitId"] = product.unitId)
    : "";

  editCart(createCartPayload)
    .then((data) => {
      if (data?.name == "error") {
        // callback(productOutStock(data?.message));
        callback({ 
          type: SHOW_SNACKBAR, 
          data: {
              vertical: "bottom",
              horizontal: "left",
              message: data?.message,
              variant: "error",
              timeout: 3000,
              open: true,
            }
        });
        callback(productStock(true));
        callback(getCartAction());
        callback(itemAddedtoCart(false));
      } else {
        callback(getCartAction());
        callback(itemAddedtoCart(true));
        // callback(productOutStock("Product Added Sucessfully"));
      }

      setTimeout(() => {
        callback(cartLoading(false));
      }, 1500);
    })
    .catch((err) => {
      callback(alreadyCartCreated("demo"));
      callback(itemAddedtoCart(false));
    });
};

const createCart = (
  product,
  operationType,
  newQuantity,
  callback,
  walletTickets,
  resolve,
  reject
) => {
  callback(cartLoading(true));

  let finalQty = product?.mouData?.mouQty || 1;

  const createCartPayload = {
    centralProductId: product.parentProductId,
    productId: product.childProductId,
    unitId: product.unitId,
    userType: "1",
    storeId:
      product.supplier && product.supplier.id
        ? product.supplier.id
        : product?.storeId,
    ticketId: product?.ticketId && !walletTickets ? product.ticketId : "",
    campaignId: product?.campaignId,
    countryId: product?.countryId,
    addToCartOnId: product?.addToCartOnId || "",
    newQuantity: finalQty,
    cartType: 2,
    offers: product.offers || {},
    city: getCookie("ucity"),
    storeTypeId: 8,
    action: 1,
    walletTickets: walletTickets || "",
    deliveryAddress: {
      latitude:
        getCookie("lat") && getCookie("lat") !== "null"
          ? getCookie("lat")
          : "0",
      longitude:
        getCookie("long") && getCookie("long") !== "null"
          ? getCookie("long")
          : "0",
    },
  };
  callback(
    addToCartAction(createCartPayload, null, {
      onSuccess: (res) => {
        resolve?.(res);
      },
      onError: (err) => {
        reject?.(err);
      },
    })
  );

  setTimeout(() => {
    callback(cartLoading(false));
  }, 1500);
};


const deleteCartQty = (product, newQuantity, callback, productInCart) => {
  callback(cartLoading(true));
  callback(addCartProductId(product.parentProductId));
  callback(itemAddedtoCart(false));

  let createCartPayload = {
    centralProductId: product.parentProductId || product.centralProductId,
    productId:
      product._id || product.childProductId || product.centralProductId,
    storeId: product.storeId
      ? product.storeId
      : product.supplier && product.supplier.id
        ? product.supplier.id
        : "0",
    // storeId: "0",
    // storeId: getCookie("storeid") ? getCookie("storeid") : "0",
    newQuantity: newQuantity,
    countryId:product?.countryId,
   
    action: newQuantity == 0 ? 3 : 2,
    offers: product.offers || {},
    cartType: 2,
    deliveryAddress: {
      latitude: (getCookie("lat") && getCookie("lat") !== 'null' && getCookie("lat") !== 'undefined') ? getCookie("lat") : "0",
      longitude: (getCookie("long") && getCookie("long") !== 'null' && getCookie("long") !== 'undefined') ? getCookie("long") : "0",
    },
  };

  product.unitId && product.unitId.length > 0
    ? (createCartPayload["unitId"] = product.unitId)
    : "";

  editCart(createCartPayload)
    .then((data) => {
      if (data?.name == "error") {
        // callback(productOutStock(data?.message));
        callback({ 
          type: SHOW_SNACKBAR, 
          data: {
              vertical: "bottom",
              horizontal: "left",
              message: data?.message,
              variant: "error",
              timeout: 3000,
              open: true,
            }
        });
        callback(productStock(true));
        callback(getCartAction());
        callback(itemAddedtoCart(false));
      } else {
        callback(getCartAction());
        callback(itemAddedtoCart(true));
        // callback(productOutStock("Product Deleted Sucessfully"));
        callback({ 
          type: SHOW_SNACKBAR, 
          data: {
              vertical: "bottom",
              horizontal: "left",
              message: "Product Deleted Sucessfully",
              variant: "success",
              timeout: 3000,
              open: true,
            }
        });
      }

      setTimeout(() => {
        callback(cartLoading(false));
      }, 1500);
    })
    .catch((err) => {
      callback(alreadyCartCreated("demo"));
      callback(itemAddedtoCart(false));
    });
};

// API actions values -->
// 1- add new product in already created cart
// 2- when user increase/descrease quantity for the product which is already in cart
// 3- to delete the product
// 4- Delete Product from Cart Drawer

export const manageUserCart = (
  event,
  operationType,
  product,
  myCart,
  newQuantity,
  callback,
  pageType,
  walletTickets
) => {
  return new Promise((resolve, reject) => {
    event?.stopPropagation();

    let cartProducts = getAllProductsFromCart(myCart);

    let prodIndex =
      cartProducts && pageType == "PDP"
        ? cartProducts.findIndex(
            (cartProduct) => cartProduct.unitId == product.unitId
          )
        : cartProducts
        ? cartProducts.findIndex(
            (cartProduct) =>
              cartProduct.centralProductId == product.parentProductId
          )
        : 0;
    switch (operationType) {
      case 0:
        // Initial Cart Creation
        if (myCart?.sellers?.length > 0) {
          updateCart(
            product,
            operationType,
            newQuantity,
            callback,
            prodIndex,
            walletTickets,
            resolve, // ✅ now defined
            reject   // ✅ now defined
          );
        } else {
          createCart(
            product,
            operationType,
            1,
            callback,
            walletTickets,
            resolve, // ✅ now defined
            reject   // ✅ now defined
          );
        }
        break;

      case 1:
        updateCart(product, operationType, newQuantity, callback, prodIndex, 0, resolve,reject );
        break;

      case 2:
        updateCart(product, operationType, newQuantity, callback, prodIndex, 0, resolve,reject);
        break;

      case 3:
        patchCartQty(product, newQuantity, callback, prodIndex);
        resolve(); // optional
        break;

      case 4:
        deleteCartQty(product, newQuantity, callback, prodIndex);
        resolve(); // optional
        break;

      default:
        resolve();
    }
  });
};

