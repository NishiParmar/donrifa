import React from "react";
import _JSXStyle from "styled-jsx/style";
import Tab from "@material-ui/core/Tab";

// import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";
import { FilterLabels } from "../../../fixtures/filters/filters";
import { THEME_COLOR, WHITE_COLOR, CROSS } from "../../../lib/config";
import { getTabData } from "../../../lib/tabData";

// Re-usable components
import Image from "../../../components/image/image";

class MobileFilters extends React.Component {
  render() {
    let filterData = FilterLabels.map((filter, filterIndex) => ({
      label: filter,
      value: filterIndex + 1
    }));

    const { filterList } = this.props;

    return (
      // <Context.Consumer>
      //   {context => {
      //     const { locale, rendered } = context;
      //     return (
            <Wrapper>
              {filterList &&
                filterList.map((filter, filterIndex) => (
                  <Tab label={filter.name} {...getTabData(filterIndex)} />
                ))}
              <style jsx>{``}</style>
            </Wrapper>
          // );
      //   }}
      // </Context.Consumer>
    );
  }
}

export default MobileFilters;
