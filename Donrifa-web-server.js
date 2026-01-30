const express = require("express");
const next = require("next");
var cors = require("cors");
var path = require("path");
var bodyParser = require('body-parser');
// var cookieParser = require('cookie-parser');

const LRUCache = require("lru-cache");

const port = 6060;
const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

const compression = require("compression");

process.env["NODE_TLS_REJECT_UNAUTHORIZED"] = "0";

// const { register, unregister } = require('next-offline/runtime')

// This is where we cache our rendered HTML pages
const ssrCache = new LRUCache({
  max:
    100 *
    1024 *
    1024 /* cache size will be 100 MB using `return n.length` as length() function */,
  length: function (n, key) {
    return n.length;
  },
  maxAge: 1000 * 60 * 60 * 24 * 30,
});

app.prepare().then(() => {
  const server = express();
  server.use(compression());

  server.use(express.static("retail_mall"));
  server.use(bodyParser.json())
  server.use(bodyParser.urlencoded())
  // server.use(cookieParser());

  server.get("/static/*", (req, res) => {
    res.setHeader('Cache-Control', 'public,max-age=31536000');
    res.sendFile(path.join(__dirname, req.originalUrl));
  })

  server.get("/service-worker.js", (req, res) => {
    // Don't cache service worker is a best practice (otherwise clients wont get emergency bug fix)
    res.set(
      "Cache-Control",
      "no-store, no-cache, must-revalidate, proxy-revalidate"
    );
    res.set("Content-Type", "application/javascript");
    res.sendFile(path.join(__dirname, "service-worker.js"));
  });

  server.get("/sitemap.xml", (req, res) => {
    // Don't cache service worker is a best practice (otherwise clients wont get emergency bug fix)
    res.set(
      "Cache-Control",
      "no-store, no-cache, must-revalidate, proxy-revalidate"
    );
    res.set("Content-Type", "application/javascript");
    res.sendFile(path.join(__dirname, "sitemap.xml"));
  });

  server.get("/facebook/product.csv", (req, res) => {
    // Don't cache service worker is a best practice (otherwise clients wont get emergency bug fix)
    res.set(
      "Cache-Control",
      "no-store, no-cache, must-revalidate, proxy-revalidate"
    );

    res.sendFile(path.join(__dirname, "/public/facebook/product.csv"));
  });

  server.get("/", (req, res) => {
    // console.log("REGISER", register)
    // register();
    const actualPage = "/";
    const queryParams = { title: req.params.name };
    //app.render(req, res, actualPage, queryParams);;
    renderAndCache(req, res, actualPage, queryParams);
  });
  server.get("/firebase-messaging-sw.js", async (req, res) => {
    // Don't cache service worker is a best practice (otherwise clients wont get emergency bug fix)
    res.set(
      "Cache-Control",
      "no-store, no-cache, must-revalidate, proxy-revalidate"
    );
    res.set("Content-Type", "application/javascript");

    return res.send(`
            
                importScripts("https://www.gstatic.com/firebasejs/7.6.2/firebase-app.js");
                importScripts("https://www.gstatic.com/firebasejs/7.6.2/firebase-messaging.js");


                // Your web app's Firebase configuration
                var firebaseConfig = {
                  apiKey: "AIzaSyCGtiFT-veQzR65_2A0giE65pzQ11QqYSo",
                  authDomain: "shoppd-c7fd0.firebaseapp.com",
                  databaseURL: "https://shoppd-c7fd0.firebaseio.com",
                  projectId: "shoppd-c7fd0",
                  storageBucket: "shoppd-c7fd0.appspot.com",
                  messagingSenderId: "747970721945",
                  appId: "1:747970721945:web:e71d9b7e93687ddc14e008",
                  measurementId: "G-KXS6R5X33B"
                };
                // Initialize Firebase
                firebase.initializeApp(firebaseConfig);

                //Retrieve Firebase Messaging object.
                const messaging = firebase.messaging();
            
            `);
  });

  server.get("/about", (req, res) => {
    const actualPage = "/about";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });


  // PDP Page
  server.get("/product/:name", (req, res) => {
    const actualPage = "/product";
    const queryParams = {
      pid: req.query.pid,
      cpid: req.query.cpid,
      referralId: req.query.referralId,
    };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // Seller Page
  server.get("/seller", (req, res) => {
    const actualPage = "/seller";
    const queryParams = { pid: req.query.pid, cpid: req.query.cpid };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // BRAND Page
  server.get("/brands/:name", (req, res) => {
    const actualPage = "/brands";
    const queryParams = { pid: req.query.pid };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  server.get("/brand-list", (req, res) => {
    const actualPage = "/brand-list";
    const queryParams = { pid: req.query.pid };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  server.get("/store", (req, res) => {
    const actualPage = "/store";
    const queryParams = {};
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  server.get("/subcategory-list/categories/:category/:name/:id", (req, res) => {
    const actualPage = "/subcategory-list";
    const queryParams = {};
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // category list
  server.get("/category-list/:categoryName", (req, res) => {
    const actualPage = "/category-list";
    const queryParams = { cid: req.query.cid };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // Static Pages list
  server.get("/customer-service/static/pages/:section", (req, res) => {
    const actualPage = "/customer-service";
    const queryParams = {};
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // categories path
  server.get("/product-list/categories/:category", (req, res) => {
    const actualPage = "/product-list";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // categories path
  server.get("/store/categories/:category/:subCategory", (req, res) => {
    const actualPage = "/store";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });
  // categories path
  server.get("/store/categories/:category", (req, res) => {
    const actualPage = "/store";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // categories path
  server.get("/product-list/categories/:category/:subCategory", (req, res) => {
    const actualPage = "/product-list";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });
  
  // categories path
  
  server.get(
    "/product-list/categories/:category/id/:categoryId",
    (req, res) => {
      const actualPage = "/product-list";
      const queryParams = { ...req.params };
      //app.render(req, res, actualPage, queryParams);
      renderAndCache(req, res, actualPage, queryParams);
    }
  );

  server.get(
    "/product-list/categories/:category/:subCategory/:subSubCategory",
    (req, res) => {
      const actualPage = "/product-list";
      const queryParams = { ...req.params };
      //app.render(req, res, actualPage, queryParams);
      renderAndCache(req, res, actualPage, queryParams);
    }
  );

  server.get(
    "/product-list/categories/:category/:subCategory/id/:categoryId/:subCategoryId",
    (req, res) => {
      const actualPage = "/product-list";
      const queryParams = { ...req.params };
      //app.render(req, res, actualPage, queryParams);
      renderAndCache(req, res, actualPage, queryParams);
    }
  );
  server.get(
    "/product-list/categories/:category/:subCategory/:subSubCategory/id/:categoryId/:subCategoryId/:subSubCategoryId",
    (req, res) => {
      const actualPage = "/product-list";
      const queryParams = { ...req.params };
      //app.render(req, res, actualPage, queryParams);
      renderAndCache(req, res, actualPage, queryParams);
    }
  );
  server.get("/product-list/stores/:category/:storeId", (req, res) => {
    const actualPage = "/product-list";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });
  // categories path
  server.get("/product-list/categoriesAtt/:category", (req, res) => {
    const actualPage = "/product-list";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // categories path
  server.get(
    "/product-list/categoriesAtt/:category/:subCategory",
    (req, res) => {
      const actualPage = "/product-list";
      const queryParams = { ...req.params };
      //app.render(req, res, actualPage, queryParams);
      renderAndCache(req, res, actualPage, queryParams);
    }
  );
  
  // server.get("/verificationCardCvv", (req, res) => {
  //   const actualPage = "/verificationCardCvv";
  //   const queryParams = { ...req.params };
  //   //app.render(req, res, actualPage, queryParams);
  //   renderAndCache(req, res, actualPage, queryParams);
  // });

  server.post('/redirect/authentication', async(req, res) => {

    const actualPage = "/verificationCardCvv";
    const queryParams = { routeKey: req.body.result };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  })

  // categories path
  server.get(
    "/store/categoriesAtt/:category/:subCategory/:subSubCategory",
    (req, res) => {
      const actualPage = "/store";
      const queryParams = { ...req.params };
      //app.render(req, res, actualPage, queryParams);
      renderAndCache(req, res, actualPage, queryParams);
    }
  );

  // categories path
  server.get("/store/categoriesAtt/:category", (req, res) => {
    const actualPage = "/store";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // categories path
  server.get("/store/categoriesAtt/:category/:subCategory", (req, res) => {
    const actualPage = "/store";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // categories path
  server.get("/store/:id/:name", (req, res) => {
    const actualPage = "/store";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // categories path
  server.get(
    "/product-list/categoriesAtt/:category/:subCategory/:subSubCategory",
    (req, res) => {
      const actualPage = "/product-list";
      const queryParams = { ...req.params };
      //app.render(req, res, actualPage, queryParams);
      renderAndCache(req, res, actualPage, queryParams);
    }
  );
  // brands path
  server.get("/product-list/brands/:brandName", (req, res) => {
    const actualPage = "/product-list";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  server.get("/product-list/brands/:categoryName/:brandName", (req, res) => {
    const actualPage = "/product-list";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });
  server.get("/product-list/brands/:categoryName/id/:brandName", (req, res) => {
    const actualPage = "/product-list";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });
  // attributes path
  server.get("/product-list/attr/:attrName", (req, res) => {
    const actualPage = "/product-list";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  server.get("/product-list/attr/:categoryName/:attrName", (req, res) => {
    const actualPage = "/product-list";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });
  server.get("/store/attr/:attrName", (req, res) => {
    const actualPage = "/store";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  server.get("/store/attr/:categoryName/:attrName", (req, res) => {
    const actualPage = "/store";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // Store product list path
  server.get("/product-list/stores/:storesName/:storesId", (req, res) => {
    const actualPage = "/product-list";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  server.get(
    "/product-list/stores/:categoryName/:storesName/:storesId",
    (req, res) => {
      const actualPage = "/product-list";
      const queryParams = { ...req.params };
      //app.render(req, res, actualPage, queryParams);
      renderAndCache(req, res, actualPage, queryParams);
    }
  );

  // offers path
  server.get("/product-list/offers/:brandName", (req, res) => {
    const actualPage = "/product-list";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // search path
  server.get("/product-list/search/:searchQuery", (req, res) => {
    const actualPage = "/product-list";
    const queryParams = { ent: req.query.ent };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  server.get("/product-list/search/:categoryName/:searchQuery", (req, res) => {
    const actualPage = "/product-list";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });
  server.get("/product-list/search/:category/:categoryName/:searchQuery", (req, res) => {
    const actualPage = "/product-list";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });
  server.get("/product-cannabis/search/:searchQuery", (req, res) => {
    const actualPage = "/product-cannabis";
    const queryParams = { ent: req.query.ent };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // Just in path
  server.get("/product-list/justIn/:category", (req, res) => {
    const actualPage = "/product-list";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // Just in path
  server.get("/product-list/justIn/:category/:subCategory", (req, res) => {
    const actualPage = "/product-list";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // Just in path
  server.get(
    "/product-list/justIn/:category/:subCategory/:subSubCategory",
    (req, res) => {
      const actualPage = "/product-list";
      const queryParams = { ...req.params };
      //app.render(req, res, actualPage, queryParams);
      renderAndCache(req, res, actualPage, queryParams);
    }
  );

  server.get(
    "/product-cannabis/search/:categoryName/:searchQuery",
    (req, res) => {
      const actualPage = "/product-cannabis";
      const queryParams = { ...req.params };
      //app.render(req, res, actualPage, queryParams);
      renderAndCache(req, res, actualPage, queryParams);
    }
  );
  // Best Deals
  server.get("/product-list/best-deals", (req, res) => {
    const actualPage = "/product-list";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // Recent Views
  server.get("/product-list/recent_views", (req, res) => {
    const actualPage = "/recent_views";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // profile path
  server.get("/profile/:section", (req, res) => {
    const actualPage = "/profile";
    const queryParams = {};
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // profile order detail path
  server.get("/profile/orders/:section", (req, res) => {
    const actualPage = "/profile";
    const queryParams = {};
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // cart path
  server.get("/cart", (req, res) => {
    const actualPage = "/cart";
    const queryParams = {};
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // cancel - order
  server.get("/cancel-order", (req, res) => {
    const actualPage = "/cancel-order";
    const queryParams = { moid: req.query.moid, poid: req.query.poid };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // size chart
  server.get("/size-chart", (req, res) => {
    const actualPage = "/size-chart";
    const queryParams = { cpid: req.query.cpid };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // best deals
  server.get("/best-deals", (req, res) => {
    const actualPage = "/best-deals";
    const queryParams = {};
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // Stories Page
  server.get("/blog-details/:id", (req, res) => {
    const actualPage = "/blog-details";
    const queryParams = { bid: req.query.bid };
    // app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // pedija restaurantPage
  // server.get("/city", (req, res) => {
  //   const actualPage = "/dine-in";
  //   const queryParams = {};
  //   renderAndCache(req, res, actualPage, queryParams);
  // });

  server.get("/stores/:city/:catname/:address", (req, res) => {
    const actualPage = "/groceryHomePage";
    const queryParams = { ...req.query, ...req.params };
    renderAndCache(req, res, actualPage, queryParams);
  });

  server.get("/stores/:name", (req, res) => {
    const actualPage = "/groceries";
    const queryParams = { ...req.query, ...req.params };
    renderAndCache(req, res, actualPage, queryParams);
  });

  // Popular Views
  server.get("/popular-list", (req, res) => {
    const actualPage = "/popular-list";
    const queryParams = {};
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // Popular Views
  server.get("/recent-product", (req, res) => {
    const actualPage = "/recent-product";
    const queryParams = {};
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // Food PDP Page
  server.get("/food/:city/:catname/:id", (req, res) => {
    const actualPage = "/order-dish";
    const queryParams = { ...req.query, ...req.params };
    renderAndCache(req, res, actualPage, queryParams);
  });

  // Food Restro Page
  server.get("/food/:city/:catname", (req, res) => {
    const actualPage = "/dine-in";
    const queryParams = { ...req.query, ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // Service Page
  server.get("/service/:city", (req, res) => {
    const actualPage = "/service";
    const queryParams = { ...req.query, ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // cannabis pdp  Page
  server.get("/product-cannabis/:storename", (req, res) => {
    const actualPage = "/product-cannabis";
    const queryParams = { ...req.query, ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // Symptoms Page Pharma
  server.get("/symptoms/:name", (req, res) => {
    const actualPage = "/symptoms";
    const queryParams = { ...req.query, ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // Blog page
  server.get("/blogs", (req, res) => {
    const actualPage = "/blogs";
    const queryParams = {};
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // Cannabis Category path
  server.get("/product-cannabis/categories/:category", (req, res) => {
    const actualPage = "/product-cannabis";
    const queryParams = { ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  // Cannabis Category SubCategories path
  server.get(
    "/product-cannabis/categories/:category/:subCategory",
    (req, res) => {
      const actualPage = "/product-cannabis";
      const queryParams = { ...req.params };
      //app.render(req, res, actualPage, queryParams);
      renderAndCache(req, res, actualPage, queryParams);
    }
  );

  // Cannabis Category SubCategories SubCategories path
  server.get(
    "/product-cannabis/categories/:category/:subCategory/:subSubCategory",
    (req, res) => {
      const actualPage = "/product-cannabis";
      const queryParams = { ...req.params };
      //app.render(req, res, actualPage, queryParams);
      renderAndCache(req, res, actualPage, queryParams);
    }
  );

  // Blog Innder page
  server.get("/blogs/:name", (req, res) => {
    const actualPage = "/blogs";
    const queryParams = { ...req.query, ...req.params };
    //app.render(req, res, actualPage, queryParams);
    renderAndCache(req, res, actualPage, queryParams);
  });

  server.get("*", (req, res) => {
    // checkCookies(req, res, (err, result) => {
    //   if (result) {
    return handle(req, res);
    //   }
    // });
  });

  server.listen(port, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://localhost:${port}`);
  });
});

/*
 * NB: make sure to modify this to take into account anything that should trigger
 * an immediate page change (e.g a locale stored in req.session)
 */
function getCacheKey(req) {
  return `${req.path}`;
}

async function renderAndCache(
  req,
  res,
  actualPage,
  queryParams,
  disableCache = true
) {
  const key = getCacheKey(req);

  // If we have a page in the cache, let's serve it
  if (ssrCache.has(key)) {
    //console.log(`serving from cache ${key}`);
    res.setHeader("x-cache", "HIT");
    res.send(ssrCache.get(key));
    return ssrCache.get(key);
  }

  try {
    //console.log(`key ${key} not found, rendering`);
    // If not let's render the page into HTML

    const html = await app.renderToHTML(req, res, actualPage, queryParams);

    // Something is wrong with the request, let's skip the cache
    if (res.statusCode !== 200 || disableCache) {
      res.send(html);
      return html;
    }

    // Let's cache this page
    ssrCache.set(key, html);

    res.setHeader("x-cache", "MISS");
    res.send(html);
    return html;
  } catch (err) {
    app.renderError(err, req, res, req.path, req.query);
  }
}
