import React from "react";
import _JSXStyle from "styled-jsx/style";

class UsefulLinks extends React.Component {
  state = {};
  render() {
    return (
      <>
        <ul className="nav commUL" id="adsUL">
          <li className="nav-item">
            <h6 className="links">Quick Links</h6>
          </li>
          <li className="nav-item">
            <h6 className="links">Company</h6>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="/about">
              About Us
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">
              Join As a Store
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="/blogs">
              Blog
            </a>
          </li>
          <li className="nav-item">
            <a
              className="nav-link"
              href="/customer-service/static/pages/Privacy-Policy"
            >
              Privacy Policy
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="/contact">
              Contact Us
            </a>
          </li>
          <li className="nav-item">
            <a
              className="nav-link"
              href="/customer-service/static/pages/Terms-Conditions"
            >
              Terms and Conditions
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="/sitemap.xml">
              SiteMap
            </a>
          </li>
        </ul>
        <style jsx>
          {`
            #adsUL li {
              flex-basis: 50%;
              font-size: 13px;
            }
            .commUL li a {
              padding: 0;
              color: #000000;
              margin-bottom: 10px;
              text-transform: capitalize;
              opacity: 0.8;
            }
            .links {
              font-family: "pedija-bold", sans-serif !important;
              //font-weight: 700;
              font-size: 13px;
            }
          `}
        </style>
      </>
    );
  }
}

export default UsefulLinks;
