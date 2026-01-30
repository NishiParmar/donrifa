import React from "react";
import Wrapper from "../../hoc/wrapper";
import { CAT_ID } from "../../lib/config";
import { getCookie } from "../../lib/session";
import moment from "moment";
class NoProduct extends React.Component {
  componentDidMount() {
    this.changeSearchData();
  }

  //Api call for serching items in diffrent stores
  changeSearchData = async () => {
    let data = {
      lat: getCookie("lat"),
      long: getCookie("long"),
      search: this.props.searchQuery,
      zoneId: getCookie("Zoneid"),
      timezone: moment().utcOffset(),
      storeId: getCookie("storeid"),
    };
    let header = {
      storeCategoryId: getCookie(CAT_ID),
    };

    const cityService = await import("../../services/servicecity");
    cityService.getExternalSearchData(data, header).then((res) => {
        this.setState(
          {
            storeData: res.data.data.storeData,
            productData:
              res && res.data && res.data.data && res.data.data.productsData,
          }
          
        );
      })
      .catch((err) => {
        this.setState({
          storeData: [],
          productData: [],
        });
        
      });
  };

  render() {
    const { dataTitle } = this.props;
    return (
      <Wrapper>
        <div className="col-12 pt-4">
          <div className="row m-0">
            <div className="col text-center">
              <p className="mb-0 font-weight-bold ">
                {dataTitle ? dataTitle : "Please try searching for something else ! "}
              </p>
              {/* <p className="mb-0">
                {getCookie("storeName")} doesn't have this product
              </p> */}
            </div>
          </div>
        </div>
      </Wrapper>
    );
  }
}

export default NoProduct;
