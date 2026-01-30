import React, { Component } from "react";
import { Cart_Heart, DEFAULT_COUNTRY, FAVED_PRODUCT } from "../../lib/config";
import { getMyIP } from "../../lib/platform/user-platform-data";
import { getCookie } from "../../lib/session";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
import { addToFavorite, removeFromFavorite } from "../../services/products";

class FavouriteCart extends Component {
    state = { isFavouriteLocal: false }
    handleFavorite = async (event, product) => {
        event.preventDefault();
        event.stopPropagation();
        let myIp = await getMyIP();
        if (isUserLoggedIn()) {
            let favoritePayload = {
                userid: getCookie("uid"),
                productid: product._id,
                ipaddress: myIp,
                latitude: getCookie("lat") ? parseFloat(getCookie("lat")) : "",
                longitude: getCookie("long") ? parseFloat(getCookie("long")) : "",
                cityid: getCookie("ucity"),
                countryid: getCookie("country") || DEFAULT_COUNTRY,
            };

            if (this.state.isFavouriteLocal) {
                removeFromFavorite(favoritePayload)
                    .then((data) => {
                        this.setState({
                            isFavouriteLocal: false,
                        });
                    })
                    .catch((err) => { });
            } else {
                addToFavorite(favoritePayload)
                    .then((data) => {
                        this.setState({
                            isFavouriteLocal: true,
                        });
                    })
                    .catch((err) => { });
            }
        } else {
            this.props.handleAuthOpen();
        }
    };
    render() {
        const { product } = this.props;
        return (
            <div
                className="ml-2"
                style={{ cursor: "pointer" }}
                onClick={(event) => this.handleFavorite(event, product)}
            >
                {this.state.isFavouriteLocal ? (
                    <img src={FAVED_PRODUCT} style={{ width: "1.185vw" }} alt=""/>
                ) : (
                    <img src={Cart_Heart} style={{ width: "1.185vw" }} alt=""/>
                )}
            </div>
        )
    }
}
export default FavouriteCart;