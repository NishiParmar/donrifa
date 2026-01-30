import _JSXStyle from "styled-jsx/style";
import React, { useState } from 'react'
import Wrapper from '../../hoc/wrapper'
import CircularProgressButton from "../../components/loader/progress-loader";
import SwitchToggle from "../../components/switch";

const termcondition = (props) => {
    const { handleTermCondition, isClosebtn } = props;
    const [termCondition, setTermCondition] = useState(false);

    const handleRepeatToggle = () => {
        setTermCondition(!termCondition);
    };

    return (
        <Wrapper>
            <div className='mainPadding'>
                <div className="col-12 sectionPadding">
                    <div className="termConditionTitle">Terms & Condtions</div>
                    <div className="py-4 termConditionDisc">
                    <h5><span>MARKETPLACE SELLER AGREEMENT</span></h5>
<p><strong>&nbsp;</strong></p>
<p><strong>INTRODUCTION</strong></p>
<p><strong>&nbsp;</strong></p>
<p><strong>&nbsp;</strong></p>
<p><span>You acknowledge and agree that by registering for or using the Seller Portal and/or the Marketplace Portal and/or Program owned by </span><strong>Akiba Digital Portal</strong><span>, an entity established under the laws of UAE, you, as a Seller, expressly agree to be bound by the following terms and conditions, as may be updated and amended by Marketplace from time to time at its sole discretion (&ldquo;Agreement&rdquo;). Any amendments to this Agreement shall become effective and binding on the Seller as soon as the amendments have been published the Seller Portal and/or the Www.Emporium.com Site (as applicable). This Agreement contains the terms and conditions that govern the Seller&rsquo;s access to, and use of, the Marketplace Program and is an agreement between the Seller and Akiba Digital Portal.</span></p>
<p><span>&nbsp;</span></p>
<h5>1.&nbsp; <span>INTERPRETATION</span></h5>
<p><strong>&nbsp;</strong></p>
<ul>
<li><span>No provision shall be construed against or interpreted to the disadvantage of any Party by reason of such Party having or being deemed to have structured or drafted such provision. The rule of interpretation that an agreement will be interpreted against the Party responsible for the drafting and any similar rules of interpretation shall not apply to this Agreement and the Parties waive any rights they have to rely on such rules.</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>Terms other than those defined within this Agreement will be given their plain English meaning, and those terms, acronyms, and phrases known in the information and communications technology industry shall be interpreted in accordance with their generally accepted</li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>If any conflict exists between the provisions of this Agreement and any Annexures attached hereto, the provisions of the Annexures shall </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>When any number of days is prescribed in this Agreement, it shall be reckoned to exclude the first and to include the last </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>Any reference in this Agreement to legislation or subordinate legislation is to such legislation or subordinate legislation at the date of signature hereof and as amended and/or re-enacted from time to </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>Words importing the singular shall include the plural, and vice versa, words importing the masculine gender shall include the feminine and neuter genders, and vice versa, and words importing natural persons shall include legal persons, and vice</li>
</ul>

<h5>2.&nbsp; <span>DEFINITIONS</span></h5>
<p><strong>&nbsp;</strong></p>
<ul>
<li>Unless the context indicates otherwise, the words and expressions set out below shall bear the following meanings and cognate expressions shall bear corresponding meanings:</li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>&ldquo;Affiliate&rdquo; means<span> a wholly owned subsidiary of </span><strong>Akiba</strong> <strong>Digital</strong> <strong>Portal</strong>;</li>
</ul>

<ul>
<li>&ldquo;Claim&rdquo; or &ldquo;Claims&rdquo; shall mean any and all foreseeable or unforeseeable and alleged or actual<span> actions, causes of action (whether in tort, agreement or strict liability, and whether in law, equity, statutory or otherwise), claims, demands, lawsuits, legal proceedings, administrative or other proceedings or litigation;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>&ldquo;Confidential Information&rdquo; means all information communicated by a disclosing Party that should reasonably be considered confidential under the circumstances, notwithstanding whether it was identified as such at the time of disclosure, including, without limitation:</span></li>
</ul>
<p></p>
<ul>
<li><span>the terms of this Agreement (including all Annexures and policies referenced herein or attached hereto);</span></li>
</ul>

<ul>
<li><span>all trade secrets;</span></li>
</ul>

<ul>
<li><span>existing or contemplated services, designs, technology, processes, technical data, engineering, techniques, methodologies and concepts and any information related thereto;</span></li>
</ul>

<ul>
<li><span>Transaction Information, all Payment Card Data and all Tax Codes of </span></li>
</ul>

<ul>
<li>&ldquo;Content&rdquo; shall mean all information, content and images, including without limitation, <span>the product information, (i) provided or made available by Seller or its affiliates to Marketplace or its Affiliates or Service Providers for use in connection with the Marketplace Program and (ii) otherwise made available by Seller or its affiliates to customers on the Www.Emporium.com Site (e.g., through Seller&rsquo;s hosting of such information, content or images);</span></li>
</ul>

<ul>
<li>&ldquo;Customer&rdquo; <span>means a customer purchasing products through the Emporium.com Site;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>&ldquo;Effective Date&rdquo; means the date of acceptance of this Agreement;</li>
</ul>

<ul>
<li><span>&ldquo;Excluded Offers&rdquo; means private promotions offered only to all or a subset of Seller&rsquo;s existing customers by e-mail or regular mail, and Public Promotions that a seller has indicated in writing that it cannot support, and an equivalent offer or promotion cannot be </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>&ldquo;Intellectual Property Right&rdquo; means any patent, copyright, trademark, service mark, trade dress (including any proprietary &ldquo;look and feel&rdquo;), trade name, logo, moral right, trade secret and any other intellectual property right arising under any Law and all ancillary and related rights, including all rights of registration and renewal and causes of action for violation, misappropriation or infringement of any of the foregoing;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>&ldquo;Law&rdquo; shall mean any law, ordinance, rule, regulation, order, license, permit, judgment, decision or other requirement, now or hereafter in effect, of any governmental authority of competent jurisdiction, including without limitation the Consumer Protection Act in UAE and relevant UAE Regulatory of Compulsory Specifications requirements;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>&ldquo;Losses&rdquo; shall mean any and all damages (including, without limitation, direct, consequential, economic, exemplary, future, incidental, indirect, noneconomic, past, special and punitive), sanctions, settlement payments, disbursements, judgments, liability, losses (including lost income or profit), costs or expenses of any nature whatsoever, whether accrued, absolute, contingent or otherwise, including, without limitation, attorneys&rsquo; fees and costs (whether or not suit is brought);</span></li>
</ul>

<ul>
<li>&ldquo;Marketplace&rdquo; means Marketplace owned and hosted <span>by </span>Akiba Digital Portal <span>and traded under the name &ldquo;<a href="http://www.Emporium.com/">Emporium.com</a>&rdquo;.</span></li>
</ul>

<ul>
<li><span>&ldquo;Seller&rdquo; means </span><strong>XXXXXXXXXX </strong><span>trade license number </span><strong>XXXXXXX </strong><span>a private company duly registered in accordance with the Laws of UAE, and shall include its Affiliates;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>&ldquo;Marketplace Peace of Mind Policy&rdquo; means Akiba Digital Portal&rsquo;s then current peace of <span>mind policy which sets out Marketplace&rsquo;s standard customer satisfaction and returns policy which is available on the <a href="http://www.Emporium.com/">Emporium.com </a>Site, and as may be updated and amended from time to time at the sole discretion of Marketplace.</span></li>
</ul>

<ul>
<li><span>&ldquo;Marketplace Site&rdquo; means Emporium.com or any other domain name determined by the Marketplace at its sole discretion and informed to the Seller in writing and applicable applications;</span></li>
</ul>
<p></p>
<ul>
<li><span>&ldquo;Marketplace Program&rdquo; means the Marketplace program owned and developed by Akiba Digital Portal ;</span></li>
</ul>

<ul>
<li>&ldquo;Marketplace Policy&rdquo; means the Marketplace&rsquo;s privacy policy that governs Seller&rsquo;s use of Customer <span>information obtained in connection with the Marketplace Program, and as may be published on the Emporium.com and/or Seller Portal from time to time;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>&ldquo;On-Time Shipping Standard&rdquo; means the time specified for each order to be processed <span>and delivered;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>&ldquo;Orders&rdquo; means orders placed by a customer through the Emporium.com for the purchase of products;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>&ldquo;Party&rdquo; or &ldquo;Parties&rdquo; means, individually, Marketplace or the Seller as the context requires and, together, Marketplace or the Seller;</span></li>
</ul>

<ul>
<li>&ldquo;Payment Card&rdquo; shall mean a debit or credit type<span> card used for financial transactions;</span></li>
</ul>

<ul>
<li><span>&ldquo;Payment Card Data&rdquo; means any information located on a Payment Card, such as, but not limited to, debit or credit card number, expiration date, pin number, cardholder name, or cardholder address;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>&ldquo;Penalties&rdquo; means the charges applied on the Seller on account of the delays, wrong orders in accordance with Annexure C.</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>&ldquo;PII&rdquo; means any information that can be used to identify an individual and/or information that constitutes personal identifiable </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>&ldquo;Products&rdquo; means the products that the Seller desires to sell <span>on the Www.Emporium.com Site, and approved by Marketplace, and as reflected on the Seller Portal;</span></li>
</ul>

<ul>
<li>&ldquo;Product Information&rdquo; means the product information that Marketplace requires;</li>
</ul>

<ul>
<li>&ldquo;Public Promotions&rdquo; means any public promotions generally available to all users of the Seller<span> Site;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>&ldquo;Referral Fee&rdquo; means the commission that Marketplace will retain from each sale of the Seller&rsquo;s Products made through the Marketplace Site;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>&ldquo;Referral Fee Percentage&rdquo; means the commission, calculated as a percentage of Sales Proceeds <span>including VAT; Referral Fee Percentages vary depending on the assigned product category;</span></li>
</ul>

<ul>
<li><span>&ldquo;VAT&rdquo; Transaction between Buyer &amp; Seller will be routed through Marketplace where the transaction value will be inclusive of the VAT. It&rsquo;s the responsibility of seller to make sure transaction value is inclusive of Commission invoice will be issued inclusive of VAT upon each transaction and this will be deducted from the Gross sales collection;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>&ldquo;Sales Proceeds&rdquo; means the gross sales proceeds from the sale of the Products, including VAT <span>and excluding shipping;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>&ldquo;Seller&rdquo; means third party vendors, distributors, wholesalers, retailers and any other incorporated company wanting to sell approved product through the Www. Emporium.com site, and who have registered on the Seller Portal and have agreed to the terms of this Agreement;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>&ldquo;Seller Customer Information&rdquo; shall mean customer information in Seller&rsquo;s possession that was not received from Marketplace as Transaction Information or in any other manner and was not obtained</span></li>
</ul>
<p></p>
<p><span>or received by Seller in connection with this Agreement or Seller&rsquo;s rights and obligations under this Agreement;</span></p>
<p><span>&nbsp;</span></p>
<ul>
<li><span>&ldquo;Seller Portal&rdquo; shall mean the web based tool or other web services or interfaces, provided by Marketplace and/or a Service Provider that Seller can use to manage its settings, Content and other information related to the Marketplace Program, and including all associated</span></li>
</ul>


<p><span>Product listing requirements;</span></p>
<p><span>&nbsp;</span></p>
<ul>
<li>&ldquo;Seller Marks&rdquo; means Seller&rsquo;s name, trademarks, service marks and logos;</li>
</ul>

<ul>
<li>&ldquo;Seller Share&rdquo; shall mean the Sale Proceeds collected from the sale of the Sellers Products <span>less the Referral Fee earned by Marketplace for such Products;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>&ldquo;Seller Site&rdquo; means any website, other than the Emporium.com <span>Site, where a seller displays any information related to the Seller or its products;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>&ldquo;Service Provider&rdquo; means a third party that provides management software and services for the Marketplace Program;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>&ldquo;Service Level Agreement&rdquo; means the service level agreement or SLA, that Sellers <span>will be required to adhere to in order to provide the required service levels to and on behalf of Marketplace;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>&ldquo;Transaction Information&rdquo; means the Customer&rsquo;s Order information, including but not limited to<span> the Customer&rsquo;s name, email address, shipping </span></li>
</ul>

<h5>3.&nbsp; <span>THIRD PARTY SERVICE PROVIDERS</span></h5>
<p><strong>&nbsp;</strong></p>
<ul>
<li><span>Seller acknowledges and agrees that:</span></li>
</ul>

<ul>
<li><span>Marketplace may contract a Service Provider to provide management software and services for the Marketplace Program; and</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>Seller may provide Content to Marketplace using the software and/or services of a Service </span></li>
</ul>

<h5>4.&nbsp; <span>LICENSE OF SELLER&rsquo;S CONTENT</span></h5>
<p><strong>&nbsp;</strong></p>
<p>License for Content.</p>

<ul>
<li><span>Seller hereby grants Marketplace, its Affiliates, and marketing partners, a non-exclusive, royalty- free, perpetual, irrevocable right and license to publish, use, reproduce, distribute, transmit, display, modify, create derivative works of and otherwise commercially exploit all Content (excluding the Seller Marks) in connection with the sale of products through the Www.Emporium.com Site and for the listing, advertising, marketing and promotion of such products or the Marketplace Program, including without limitation, through the Www.Emporium.com Site, third party websites, e-mail, social media or any other Seller agrees that Marketplace may permit users of the Www.Emporium.com Site to share and post Content on their own social media outlets. License for Marks.</span></li>
</ul>

<ul>
<li><span>Seller hereby grants Marketplace and its Affiliates and marketing partners a</span></li>
</ul>
<p><span>non-exclusive, royalty-free, non-transferable license to publish, use, reproduce, distribute, transmit and display Seller&rsquo;s Marks during the term in connection with the Marketplace Program.</span></p>
<p></p>
<h5>5.&nbsp; <span>PRODUCT INFORMATION AND OTHER CONTENT</span></h5>
<p><strong>&nbsp;</strong></p>
<p><span>Information for Products</span></p>

<ul>
<li><span>Seller will use the Seller Portal to list all the required Content, Pricing and Available Inventory per unique product. The Seller shall adhere to the minimum requirements as set out on Marketplace Seller In addition the Seller will:</span></li>
</ul>


<ul>
<li><span>use commercially reasonable efforts to ensure the Seller Portal always has an accurate error-free available inventory count per product listed on the Seller </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>at least every hour update the Seller Portal with an error-free updated inventory feed for only those Products where inventory levels have changed since the last inventory feed provided for such Product;</span></li>
</ul>

<ul>
<li><span>provide Marketplace through the Seller Portal with a daily inventory feed for all Products;</span></li>
</ul>

<ul>
<li><span>provide Marketplace with all Content requested by Marketplace, including without limitation, the Product information as set forth in the Seller Portal;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>only provide Content for Products that fit into the categories or parameters as set forth in the Seller </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>The Seller will be held solely responsible for the accuracy of its Pricing, available Inventory and all Content for Products and will be obliged to honor any order placed by a Customer through the <a href="http://www/"></a> <a href="http://www.Emporium.com.com/">www.Emporium.com.com </a>Site as a result of the Content provided.</span></li>
</ul>

<p><span>Excluded Products.</span></p>

<ul>
<li><span>If Seller is restricted from selling certain Products on the <a href="http://www.Emporium.com/">Emporium.com </a>Site due to supplier brand restrictions or if Seller is not an authorized reseller for any Product, Seller will withhold such Products from the assortment it provides Marketplace. Provided that if Seller removes a Product from the Www.Emporium.com Site due to brand restrictions or because Seller is not an authorized reseller it will promptly notify Marketplace in writing of such removal. Upon Marketplace&rsquo;s request, Seller will provide Marketplace with a list of all Products withheld from the Marketplace Program (including why such Product is being withheld).</span></li>
</ul>

<p><span>Changes to Content.</span></p>

<ul>
<li><span>Marketplace will make commercially reasonable efforts to post updated Content provided by Seller on a daily basis through its standard transmission process; provided that Seller acknowledges that Marketplace will impose freezes on Content updates from time to time in connection with releases on the Www.Emporium.com </span></li>
</ul>

<h5>6.&nbsp; PRODUCT AUTHENTICITY AND SAFETY</h5>
<p><strong>&nbsp;</strong></p>
<p>Authenticity/Authorization.</p>

<ul>
<li><span>Seller will receive all Products sold through the Marketplace Program directly from the brand owner or from an authorized supplier of the brand owner, and Seller must be an authorized reseller of the Seller will maintain adequate processes and procedures for conducting diligence to ensure that Products are authentic, authorized for sale, and not stolen, counterfeit, illegal or misbranded. Upon Marketplace&rsquo;s request, Seller will promptly provide Marketplace with:</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>certificates of authenticity (or similar documentation) for Products; and</span></li>
</ul>

<ul>
<li><span>documentation (e.g. email verifications from the brand owner or supplier) showing that Seller is</span></li>
</ul>
<p></p>
<p><span>permitted to sell specific brands or Products through the Www.Emporium.com Site and within UAE and in respective jurisdictions.</span></p>

<p>Safety, Testing <span>and Certification.</span></p>

<ul>
<li><span>Seller will comply with, and ensure that all Products comply with, all product safety, testing and certification requirements under applicable Law, and all other </span></li>
</ul>

<h5>7.&nbsp; FEES AND PAYMENTS</h5>
<p><strong>&nbsp;</strong></p>
<p>Referral Fees.</p>

<ul>
<li><span>Marketplace will earn a Referral Fee equal to a percentage of Sales Proceeds from each sale of Seller&rsquo;s Products through the Www.Emporium.com Site. The Referral Fee Percentages for Seller&rsquo;s Products are specific to each Marketplace category and are listed in the Seller Portal and in accordance with the Annexure The Referral Fee Percentages are subject to change at any time, without prior notice to the Seller, and shall be effective as soon as the changes are reflected on the Seller Portal.</span></li>
</ul>

<p><span>Payment.</span></p>
<p><span>&nbsp;</span></p>
<ul>
<li><span>An Order is deemed complete only once:</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>The Product has been delivered with a proof of delivery; and</span></li>
</ul>

<ul>
<li><span>The returns and/or cancellation period stipulated in the Marketplace&rsquo;s Peace of Mind Policy has expired (&ldquo;Deemed Completion&rdquo;).</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>Marketplace will make payment of the Seller Share for Orders within 45 days from the date of Deemed Completion criteria. If these dates do not fall on business days, payment will be made on the next business day after such a </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>At Marketplace&rsquo;s option, all payments to Seller&rsquo;s bank account will be made by mean of electronic funds transfer or similar method. If Marketplace concludes that Seller&rsquo;s actions and/or performance in connection with this Agreement may result in customer disputes, chargebacks or other claims, then Marketplace may, in its sole discretion, delay initiating any remittances and withhold any payments (hereinafter shall be referred to as &ldquo;Suspension&rdquo;) to be made or that are otherwise due to Seller under this Agreement for the shorter of:</span></li>
</ul>

<ul>
<li><span>a period of ninety (90) days following the initial date of suspension; or</span></li>
</ul>

<ul>
<li><span>completion of any investigation(s) regarding Seller&rsquo;s actions and/or performance in connection with this </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>The Seller expressly acknowledges and accepts that payment of the Seller Share by Marketplace shall at all times be subject to Marketplace having received the corresponding Sales Proceeds from the Customer. Marketplace shall have no liability to the Seller, and the Seller shall have no claim against Marketplace, for any failure by Marketplace to make payment of the Seller Share in circumstances where the Marketplace has not received the corresponding Sales Proceeds from the </span></li>
</ul>

<h5>8.&nbsp; <span>PURCHASE/ORDER PROCESSING, FULFILLMENT AND SHIPPING</span></h5>
<p><strong>&nbsp;</strong></p>
<p><span>Orders Status Update</span></p>

<ul>
<li><span>Customers purchasing Products through the Www.Emporium.com Site will place Orders using the Www.Emporium.com Site checkout and payment gateway. Marketplace will collect all proceeds from such Marketplace will make available on the Seller Portal all the</span></li>
</ul>
<p></p>
<p><span>Transaction Information pertaining to the Sellers.</span></p>

<ul>
<li>Sellers need to manage all Orders via the Seller <span> The Seller Portal requires sellers to update the Order status for the duration of the Order and delivery process.</span></li>
</ul>

<ul>
<li>Sellers will only receive Orders that have been paid for in full and accepted by the</li>
</ul>

<ul>
<li>The Seller is obligated to update the Order status to &ldquo;Accepted&rdquo; (which means a confirmation by<span> the Seller that it has stock), via the Seller Portal within 2 (two) hours of receiving an Order during business </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>The Seller is <span>obligated to update the Order status to &ldquo;Ready for Collection&rdquo; (which means the Order is picked, packed and ready for collection by the courier), via the Seller Portal within 2 (two) hours of receiving an Order, during business </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>The Seller is obligated to update <span>the Order status to &ldquo;Out with Courier&rdquo; (which means the Seller has handed the packed Order to the courier for delivery), via the Seller Portal within 1 (one) hour of handing the Order over, during business </span></li>
</ul>
<p><span>&nbsp;</span></p>
<p><span>Risk of Fraud, Loss, and Cancellation</span></p>

<ul>
<li><span>Emporium.com Marketplace will bear the risk of credit card fraud occurring in connection with any Order.</span></li>
</ul>

<ul>
<li>The Seller shall bear the full risk in and to any valid cancellation of an Order by a Customer, and expressly acknowledges that Customer&rsquo;s may have additional rights against the Seller as a result of the <span>terms and conditions contained on the Emporium.com Site (if any).</span></li>
</ul>

<p>Fulfillment of Orders</p>

<ul>
<li><span>Once Marketplace has transmitted an Order to Seller, Seller will, at its own expense, be solely responsible for, and bear all liability for, processing and updating all relevant statuses on the Seller Portal, including the accurate picking and packing of all applicable orders, including without limitation, any ad hoc customer service requests from </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>If Seller cannot fulfill the entire quantity of a purchase order line in an Order, then the Seller will (prior to acceptance) reject that purchase order line through the Seller Portal, and thereafter fulfill all other lines in the Order and promptly notify Marketplace of such If the Order consists of one purchase order line and the Seller cannot fulfill the entire quantity for, then the Seller will be expected to reject or cancel the entire Order and promptly notify Marketplace via email or the Seller Portal and will provide any additional information that may be required by Marketplace.</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>All packaging material needs to comply with the minimum packaging standards as set out in the Exhibit D of this Agreement. Under no circumstances should packaged Orders contain any Seller marketing or other materials that are not included as standard with regard to the specific Product being </span></li>
</ul>

<ul>
<li><span>Timing of Order transmission:</span></li>
</ul>

<ul>
<li><span>The Www.Emporium.com Site will accept credit card payment from The Seller acknowledges that not all payment methods are processed by the relevant merchant bank within the same day in which they were received, and as such the Seller may only receive notification of an Order after the date of the Order.</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>The Seller accepts that it shall be obliged to honour all Orders based on the price and availability available on the Seller Portal as of the date of Order, notwithstanding that the Seller may have only</span></li>
</ul>
<p></p>
<p><span>been notified of the Order after the actual date of Order.</span></p>

<ul>
<li><span>Marketplace will use all reasonable and commercially viable means to endeavor to keep such delays to a </span></li>
</ul>

<ul>
<li><span>Preferred Shipping Method (Recommended)</span></li>
</ul>

<ul>
<li><span>Marketplace undertakes to complete the shipping leg of an Order on the Sellers Marketplace will make use of approved couriers to collect and distribute all Seller Orders.</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>Seller is obligated to use the &ldquo;shipping&rdquo; function prescribed in the Seller Portal <span>and complete the picking, packing in order for the &ldquo;Ready for Collection&rdquo; status to be </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>Sellers are obligated to make available all facilities as are necessary in order for Marketplace approved couriers to collect packaged Orders from a collection point as designated on the Seller&rsquo;s Portal. The Seller accepts that it shall be liable for any delays and/or Losses that may be suffered by Marketplace as a result of the Sellers failure in this </span></li>
</ul>

<ul>
<li>Shipping Terms</li>
</ul>

<ul>
<li><span>Seller will ship each Product within the On-Time Shipping Standard after receipt of the Transaction Information from </span></li>
</ul>

<ul>
<li><span>Seller will be fully liable for any fines, costs or expenses incurred by Marketplace or by a third party resulting from any failure to satisfy the On-Time Ship Standard for any The Seller will indemnify and hold harmless Marketplace and its Affiliates and their officers, directors, employees and agents for any losses, liabilities, fines, costs or expenses (including costs on an attorney and own client basis) resulting from such failure. Seller will be solely liable for all costs related to any duplicate or inaccurate shipments based upon Seller&rsquo;s acts or omissions.</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>Marketplace will provide Seller with information on the status of Orders through the Seller Portal. Seller will be solely responsible for reviewing and monitoring such information. Within 24 (twenty-four) hours of receipt of the information, the Seller shall provide Marketplace with written notice of any discrepancies between the information provided and Seller&rsquo;s fulfillment of any Seller is solely responsible for monitoring and responding to information provided by Marketplace pursuant to this Agreement.</span></li>
</ul>


<h5>9.&nbsp; CANCELLATIONS, RETURNS AND REFUNDS</h5>
<p><strong>&nbsp;</strong></p>
<p><strong>&nbsp;</strong></p>
<p>Responsibilities</p>

<ul>
<li><span>Marketplace shall process all Customer requests for cancellations, returns, refunds and/or customer service price adjustments. Seller will stop and/or cancel any Order if requested by Marketplace; provided that if Seller has transferred Products to a courier, Seller will immediately notify Marketplace and use commercially reasonable efforts to stop and or cancel the </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>The Seller expressly acknowledges and agrees that it shall at all times be bound by, and agrees to adhere to, the terms and conditions of the Marketplace&rsquo;s Peace of Mind Policy as may be updated and amended from time to time at the sole discretion of </span></li>
</ul>

<p><span>Refunds and Returns</span></p>

<ul>
<li><span>Marketplace retains the right to accept or reject all refund, return, and exchange requests by Marketplace will process all refunds, returns, and exchanges immediately upon</span></li>
</ul>
<p></p>
<p><span>confirmation from the Seller, which confirmation shall be provided by the Seller within 2 (two) hours from receipt of a request from Marketplace, failing which the Seller will be deemed to have provided its confirmation.</span></p>
<p><span>&nbsp;</span></p>
<ul>
<li>Refunds, <span>returns, and exchanges will be determined via the Marketplace Refund &amp; Return Policy in accordance with Exhibit E. Seller will be responsible for all exchanges and replacements, where </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>A Customer may return or cancel any Order for a Product sold through the Www.Emporium.com Site at any time within, and in accordance with, the Marketplace&rsquo;s Peace of Mind Policy. The Seller is obligated to accept any return or cancellation that meets the return policy as stipulated in the Marketplace&rsquo;s Peace of Mind Policy or on the Www.Emporium.com Site. Marketplace will use all reasonable and commercially viable means to endeavor to keep such returns and cancellations to a </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>Seller will be responsible for all applicable reverse logistics costs incurred in ensuring that the Product collected from the Customer and returned back to the </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>A Customer can solely return the Products sold by the Seller via Marketplace within stipulated timeframe as outlined on the Marketplace. In no circumstances, the Customer is permitted to return, and Seller is not permitted to accept such returned Products directly at the physical location. In the event of non-compliance to the clause 7, the transaction will be considered as completed and Marketplace shall withhold all the value pertaining to the transaction.</span></li>
</ul>

<ul>
<li><span>The ultimate decision on whether or not to refund a Customer will always lie with Marketplace.</span></li>
</ul>

<ul>
<li><span>Sellers are obligated to facilitate all warranty claims made within 60 days of purchase date by the Customer, or within the warranty period provided by the applicable Original Equipment Manufacturer and attached to the </span></li>
</ul>


<h6>10.&nbsp; PARITY WITH SELLER SALES CHANNELS</h6>
<p><strong>&nbsp;</strong></p>
<p><span>Parity</span></p>

<ul>
<li><span>Seller will maintain parity between the Products it offers through the Seller Site and the Products offered on the Emporium.com Site by ensuring that at all times:</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>except for in connection with Excluded Offers, the selling price and every other term of offer and/or sale of the Products (including associated shipping and handling charges and options, any &ldquo;low price&rdquo; guarantee, rebate or discount, any free or discounted products or other benefit available as a result of purchasing one or more other products, and terms of applicable return and refund policies is at least as favorable to users of the Www.Emporium.com Site as the most favorable terms upon which that Product is offered and/or sold via the Seller Site;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>customer service for the Products is at least as responsive and available and offers at least the same level of support as the most favorable customer service offered in connection with the Seller Site; and</span></li>
</ul>

<ul>
<li><span>the Content provided by Seller to Marketplace for the Emporium.com Site:</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>is of least the same level of quality as the highest quality information displayed or used on the Seller Site; and</span></li>
</ul>

<ul>
<li><span>provides users of the Emporium.com Site with at least as much product information, images and other content as the information provided on the Seller Site.</span></li>
</ul>
<p></p>
<ul>
<li>If Seller becomes aware of any non-compliance with 10.1 above, Seller will promptly notify Marketplace and compensate adversely affected Customers by approving appropriaterefunds to such</li>
</ul>

<p>Special Offers and Promotions</p>

<ul>
<li><span>Seller will notify Marketplace by email at <a href="mailto:support@Emporium.xx">support@Emporium.xx</a> (or through the Seller Portal) of all special offers and promotions (i.e., where Seller discounts an item or items by a certain amount for a certain period of time) offered on the Seller Site. Seller will make special offers and promotions available to Marketplace Customers in connection with the Marketplace Program and will use commercially reasonable efforts to allow Marketplace to support any such special offer or promotion through the Seller If Seller makes any Public Promotions generally available to all users of the Seller Site and Marketplace cannot support such Public Promotion, then Seller will provide an equivalent offer or promotion to Marketplace Customers to the extent possible. For example, if Seller lists a promotion code on the Seller Site that can be used by any customer for 10% off specific Products or all Products sold on the Seller Site and Marketplace cannot support the promotion code, Seller will reduce the price of such Product or all Products, as applicable, through the Seller Portal by 10% for the duration of the special offer or promotion on the Seller Site. Seller will work in good faith with Marketplace to maximize the number of Seller offers and promotions (including equivalent offers and promotions) made available to Marketplace Customers.</span></li>
</ul>

<ul>
<li><span>Marketplace may choose, in its sole discretion, not to permit certain special offers or promotions offered by Seller on the Www.Emporium.com Site (e.g., where Marketplace cannot support the special offer or promotion) and may request that Seller filter out any such special offers or Notwithstanding the foregoing, Seller will not be required to make Excluded Offers available to Marketplace Customers, provided that, if Marketplace is able to support any Excluded Offer at any time during the Term and desires to do so, it will notify Seller and after receipt of such notification, Seller will make such special offer or promotion available to Marketplace in connection with the Marketplace Program.</span></li>
</ul>


<h5>11.&nbsp; RECALLS AND DEFECTS</h5>
<p><strong>&nbsp;</strong></p>
<ul>
<li><span>Seller is solely responsible for any non-conformity or defect in, or any public or private recall of Seller&rsquo;s Products. Marketplace will have no responsibility or liability for any recalls of Products sold through the Www.Emporium.com Site. If Products are subject to a recall, Seller is responsible for all matters, costs and expenses associated with such recall, including without limitation, notices and refunds to Customers, contact and reporting of the recall to any governmental agency having jurisdiction over the affected Products, and compliance with all applicable Law with respect to such recall. Seller will promptly remove any recalled Products from the Www.Emporium.com Site by unpublishing or retiring the Product through the Seller Portal. Seller will notify Marketplace by e-mail at <a href="mailto:support@Emporium.xx">support@Emporium.xx</a> of all Product recalls within 24 hours of becoming aware of the Seller will promptly provide Marketplace with all information reasonably requested in connection with the recall of any Product.</span></li>
</ul>


<h5>12.&nbsp; <span>CONTACT WITH CUSTOMERS AND CUSTOMER SERVICE ESCALATION</span></h5>
<p><strong>&nbsp;</strong></p>
<p><span>Customer Service</span></p>

<ul>
<li><span>Marketplace will be responsible for providing support for Customers via Platform Digital Channels;</span></li>
</ul>

<ul>
<li><span>Seller will always represent itself as a separate entity from Marketplace when providing customer service for its Products sold through the Emporium.com Site.</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>For the sake of clarity, the Seller shall not be entitled to contact the Customer directly under any</span></li>
</ul>
<p></p>
<p><span>circumstances without having first obtained Marketplace&rsquo;s prior written consent.</span></p>

<ul>
<li><span>Neither Party will disparage the other party or its affiliates or its or their products or services when performing obligations under this </span></li>
</ul>


<h5>13.&nbsp; SELLER SYSTEMS AND SERVICE LEVELS</h5>
<p><strong>&nbsp;</strong></p>
<ul>
<li><span>Seller shall be solely responsible for the adequate maintenance and uptime of all Seller systems that are necessary for the Seller to fulfil Orders and meet its obligations of this </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>The Seller shall notify Marketplace within 2 (two) hours, of any down-time or related system issues, <span>that may or will have an impact on the Sellers ability to fulfil Orders or otherwise meet its obligations on terms of this </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>The Seller will comply with any service levels prescribed by the Marketplace from time to time, in connection with Seller&rsquo;s systems that, directly or indirectly, impacts the Marketplace systems or the Marketplace Program; and</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>The Seller shall at all times comply with the Order and Customer Service Level Agreement, attached hereto as Annexure </span></li>
</ul>

<ul>
<li><span>The Seller shall liaise with the Marketplace in order to ensure that Seller&rsquo;s listed products on the Marketplace Site fulfils the attribute related requirement of the Marketplace and all the required details of the products are available on the Marketplace Site in accordance with the Marketplace&rsquo;s policies and standards within fourteen (14) days from the date of signing of the Agreement by the </span></li>
</ul>

<h5>14.&nbsp; REPORTING AND AUDITS</h5>
<p><strong>&nbsp;</strong></p>
<p>Reporting</p>

<ul>
<li><span>Seller will, within a reasonable period of time, not to exceed thirty (30) days, following request from Marketplace, make commercially reasonable efforts to provide Marketplace with any reports, information or other documentation relating to Seller&rsquo;s compliance with this Agreement and applicable Law reasonably requested by Marketplace; provided, however, that in the event Marketplace requests that Seller provide Marketplace with copies of reports that Seller was required to file with any regulatory agency, Seller will provide such reports within seven (7) days of Marketplace's written </span></li>
</ul>

<p><span>Audit Rights</span></p>

<ul>
<li><span>Seller will keep accurate and complete books, records and accounts related to Marketplace Program transactions and this Agreement, and will allow Marketplace, or its duly authorized representative, the right, upon not less than five (5) business days prior written notice, during the Term of this Agreement and for two (2) years after its termination or expiration, to conduct, during regular business hours, full and independent audits and investigations of all information, books, records and accounts reasonably required by Marketplace to confirm Seller&rsquo;s compliance with the terms of this Agreement and applicable Certifications</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>Upon Marketplace&rsquo;s request, Seller will provide Marketplace with written certification from an authorized signatory of Seller stating that Seller has complied with any of Seller&rsquo;s obligations under this Agreement, including, for example and without limitation, compliance with SLAs, consumer product safety laws, authenticity of Products, or restrictions on use of Transaction </span></li>
</ul>
<p></p>
<h5>15.&nbsp; <span>REPRESENTATIONS AND WARRANTIES</span></h5>
<p><strong>&nbsp;</strong></p>
<ul>
<li><span>Each Party hereby represents and warrants to the other Party the following:</span></li>
</ul>


<p><span>Authority</span></p>

<ul>
<li><span>The Party is a duly organized, validly existing and in good standing under the laws of the state where such Party was organized and the Party has full power and authority to execute and deliver this Agreement and to perform its obligations hereunder without any further ratification or approval. This Agreement constitutes the legal, valid and binding obligations of the </span></li>
</ul>

<p>No Conflicts</p>

<ul>
<li><span>Neither the execution and delivery of this Agreement by the Party nor the consummation of the transactions contemplated hereby will violate or conflict with any obligation, contract or license of s u c h Party which could reasonably be expected to interfere with the consummation of the transactions contemplated </span></li>
</ul>

<ul>
<li><span>Seller hereby represents and warrants to Marketplace the following:</span></li>
</ul>


<p><span>Power and Authority</span></p>

<ul>
<li><span>Seller has the right, power and authority to grant the rights and licenses hereunder free and clear of any claims, liens and encumbrances and to sell the Compliance with Laws</span></li>
</ul>

<ul>
<li><span>Seller and all of its employees, subcontractors, agents and suppliers will comply with all applicable Law, as may be amended from time to time, in performing any of its obligations or exercising any of its rights under or related to this Agreement. All Products (including all packaging) and Content will comply with applicable Law. The production, manufacturing, offer, sale, shipping and delivery of all Products will comply with all applicable Law. Products will not be produced or manufactured by child labor or convict or forced Principal Place of Business</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>Seller&rsquo;s principal place of business is in UAE and Seller will not conduct any operations relating to this Agreement from outside </span></li>
</ul>

<p>Content</p>
<p><span>&nbsp;</span></p>
<ul>
<li><span>All Content will be truthful and Content will not:</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>be misleading or deceptive</li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>be defamatory, libelous, threatening or harassing;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>infringe upon or violate any Intellectual Property Rights or other right of any third party;</span></li>
</ul>

<ul>
<li><span>promote or depict gratuitous violence, the use of alcohol, tobacco or illegal substances or adult-oriented content; or</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>reflect unfavorably on Marketplace, its Affiliates, or the Emporium.com Site or be the type of content that could otherwise reasonably adversely impact or damage the reputation or public image of Marketplace or its Affiliates. Seller will not use the Content to redirect Marketplace Customers to any other sales channels.</span></li>
</ul>
<p></p>
<p><span>Products</span></p>

<ul>
<li><span>Seller will only offer Products for sale on the Www.Emporium.com Site that may be sold and shipped throughout worldwide. Seller will not offer for sale any Products through the Www.Emporium.com Site that Marketplace indicates as prohibited, including without limitation, the Prohibited Products attached hereto as Annexure A. The list of Prohibited Products may be updated by Marketplace from time to time and Marketplace will notify Seller of such updates by email and/or through the Seller Personnel</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>All Seller personnel will be properly registered, documented, licensed and/or certified in accordance with applicable</li>
</ul>

<p>Ongoing Warranties</p>

<ul>
<li><span>Except as otherwise expressly provided herein, the representations and warranties made in this Agreement are continuous in nature and will be deemed to have been given by Seller at the execution of this Agreement and each stage of performance of this </span></li>
</ul>


<h5>16.&nbsp; CONTROL <span>OF Www.Emporium.com SITE</span></h5>
<p><strong>&nbsp;</strong></p>
<ul>
<li><span>The Marketplace has the sole right to determine the content, appearance, design, functionality and all other aspects of the Www.Emporium.com Site, including, without limitation, all content provided in connection with the sale of Products sold by Seller through the Www.Emporium.com Site. Marketplace intends to use one set of content for each item sold through the Www.Emporium.com Site. Marketplace may suspend any Product listing or display of Content or refuse to list any Products in its sole discretion and Marketplace may require Seller to exclude any Products from the Www.Emporium.com Site. If Marketplace requests that Seller remove Products from the Www.Emporium.com Site, Seller will make commercially reasonable efforts to r e m o v e those Products by unpublishing or retiring such Products through the Seller Portal within two (2) hours of such request so such Products no longer appear for sale on the Emporium.com Site and Seller will not include such removed Products on the Www.Emporium.com Site at any time unless the inclusion of such Products is specifically authorized by Marketplace in writing. Marketplace will have sole control of any marketing of:</span></li>
</ul>

<ul>
<li><span>any products on the Emporium.com Site, including without limitation, Seller&rsquo;s Products; and</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>the Marketplace </span></li>
</ul>


<h5>17.&nbsp; <span>OWNERSHIP AND USE OF TRANSACTION INFORMATION</span></h5>
<p><strong>&nbsp;</strong></p>
<ul>
<li>Marketplace <span>will own all Transaction Information. Seller may only use Transaction Information to further a transaction related to this Agreement, in accordance with the terms of the Agreement, the Marketplace Privacy Policy and applicable Seller will not:</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>disclose or convey any Transaction Information to any third party (except as necessary for Seller to perform its obligations under the Agreement);</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>use any Transaction Information to conduct customer surveys or for any marketing or promotional purposes;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>contact a Customer that has ordered a Product that has not yet been delivered with the intent to collect any amounts in connection therewith or to influence such Customer to make an alternative or additional purchase; or</span></li>
</ul>
<p></p>
<ul>
<li>target communications of any kind on the basis of the intended recipient being a M a r k e t p l a c e</li>
</ul>
<h5>18.&nbsp; <span>RATINGS AND REVIEWS</span></h5>
<p><strong>&nbsp;</strong></p>
<ul>
<li><span>Marketplace may use mechanisms that rate or review, or allow shoppers to rate or review, Seller&rsquo;s Products and Seller&rsquo;s performance as a seller and Marketplace may make these ratings publicly Marketplace will have no liability to Seller for the content or accuracy of any ratings or reviews. Seller will have no ownership interest in or license to use any rating or reviews posted on the Www.Emporium.com Site.</span></li>
</ul>


<h5>19.&nbsp; SUGGESTIONS AND FEEDBACK</h5>
<p><strong>&nbsp;</strong></p>
<ul>
<li><span>If Seller or any of Seller&rsquo;s Affiliates or agents elect to provide or make available suggestions, comments, ideas, improvements, or other feedback or materials to Marketplace in connection with or related to any Www.Emporium.com Site or The Marketplace Program (including any related technology), Marketplace will be free to use, disclose, reproduce, modify, license, transfer and otherwise distribute, and exploit any of the foregoing information or materials in any manner. In order to protect Marketplace&rsquo;s systems and customers, or to ensure the integrity and operation of Marketplace&rsquo;s business and systems, Marketplace may access and disclose any information Marketplace considers necessary or appropriate, including but not limited to user contact details, IP addresses and traffic information, usage history, and posted </span></li>
</ul>


<h5>20.&nbsp; <span>CONFIDENTIAL INFORMATION AND INFORMATION SECURITY</span></h5>
<p><strong>&nbsp;</strong></p>
<p>Obligations</p>

<ul>
<li><span>Both Parties acknowledge that either Party may receive (the &ldquo;Receiving Party&rdquo;) Confidential Information from the other Party (the &ldquo;Disclosing Party&rdquo;) during the term of this Agreement, and such Confidential Information will be deemed to have been received in confidence and will be used only for purposes of this The Receiving Party will:</span></li>
</ul>

<ul>
<li><span>use the Disclosing Party&rsquo;s Confidential Information only to perform its obligations and exercise rights under this Agreement; and</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>disclose the Disclosing Party&rsquo;s Confidential Information only to the Receiving Party&rsquo;s personnel, contractors and affiliates that:</span>
<ul>
<li><span>have a need to know the information to assist the Receiving Party with fulfilling obligations under this Agreement; and</span></li>
</ul>
</li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>have agreed to keep the information confidential in accordance with the terms set forth </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>The Receiving Party will treat the Confidential Information as it does its own valuable and sensitive information of a similar nature and, in any event, with not less than a reasonable degree of The obligation of confidentiality will continue for three (3) years from the expiration or termination of this Agreement; provided, however, the Receiving Party will continue to keep confidential:</span></li>
</ul>

<ul>
<li><span>any PII at all times and as required by this Agreement and any applicable Law;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>any trade secrets of the Disclosing Party; and</li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>the terms of this </span></li>
</ul>

<ul>
<li>Seller agrees that Marketplace may share Seller&rsquo;s Confidential <span>Information with its Affiliates for internal use Exceptions</span></li>
</ul>
<p></p>
<ul>
<li><span>The obligations of either Party under this Section will not apply to information that the Receiving Party can demonstrate:</span></li>
</ul>

<ul>
<li><span>was in its possession at the time of disclosure and without restriction as to confidentiality;</span></li>
</ul>

<ul>
<li><span>at the time of disclosure is generally available to the public or after disclosure becomes generally available to the public through no breach of agreement or other wrongful act or failure to act by the Receiving Party; provided, however, PII remains subject to confidentiality obligations regardless of its availability to the public or availability through unauthorized disclosure;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>has been received from a third party without restriction on disclosure and without breach of agreement or other wrongful act by such third party or the Receiving Party; or</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>is independently developed by the Receiving Party without access to or use of the Confidential Information of the Disclosing</li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>In the event the Receiving Party is required by Law, stock exchange requirement or legal process to disclose any of the Confidential Information, the Receiving Party agrees to:</span></li>
</ul>

<ul>
<li><span>give the Disclosing Party, to the extent possible, advance notice prior to disclosure; and</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>limit the disclosure to minimum amount that is legally required to be</li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>The Confidentiality Obligations outlined hereinabove shall survive post termination and/or expiration of this Agreement for the period of three (3) </span></li>
</ul>


<h5>21.&nbsp; <span>TERM TERMINATION AND SUSPENSION</span></h5>
<p><strong>&nbsp;</strong></p>
<p><span>Term</span></p>

<ul>
<li><span>This Agreement will apply to the Seller from the moment of registration on or use of the Seller Portal and/or the Marketplace Program and shall continue to apply for so long as the Seller remains part of the Marketplace Program.</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>Seller acknowledges and agrees that Marketplace may amend and/or replace this Agreement at any time in its sole discretion, and by logging onto the Seller Portal, the Seller shall automatically be bound by the latest </span></li>
</ul>

<p><span>Termination for Convenience</span></p>

<ul>
<li>Either Party may terminate this Agreement for any reason by giving 1-month prior written notice to the other</li>
</ul>

<p><span>Post-Termination Obligations</span></p>

<ul>
<li><span>Seller will continue to have obligations under this Agreement after termination of the Agreement, including without limitation, the obligation to:</span></li>
</ul>

<ul>
<li><span>Fulfil all Orders that have been accepted but not yet delivered;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>provide customer service to Customers who purchased Products on the Www.Emporium.com Site;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>pay any invoices delivered by Marketplace in connection with the Agreement;</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>notify Marketplace and Customers of any recalls of its Products;</span></li>
</ul>

<ul>
<li><span>immediately notify Marketplace of any security breach that allows a third party to view or access</span></li>
</ul>
<p></p>
<p><span>or otherwise compromises any Transaction Information.</span></p>

<ul>
<li><span>Marketplace will pay Seller the Seller Share attributable to Orders placed by Customers prior to the termination of the Agreement in accordance with the payment terms set forth in this Agreement. Survival</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>The provisions of this Agreement which by their nature are intended to survive termination of the Agreement will survive its </span></li>
</ul>



<h5>22.&nbsp; INDEMNIFICATION</h5>
<p><strong>&nbsp;</strong></p>
<ul>
<li><span>Seller will defend, indemnify and hold harmless Marketplace and its Affiliates and each of their respective stockholders, successors, assigns, officers, directors, employees, agents, representatives (each an &ldquo;Indemnitee&rdquo;) from and against any and all Losses arising out of or related to any third party Claims asserted against, imposed upon or incurred by an Indemnitee due to, arising out of or relating to:</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>an actual or alleged breach by Seller of this Agreement;</span></li>
</ul>

<ul>
<li><span>the Seller Site and other sales channels, the Content or the Products (including, without limitation, the offer, sale, refund, or return of Products) or any violation of Law with respect to the foregoing (including but not limited to the Consumer Compliance and Protection Act), or any actual or alleged infringement of any Intellectual Property Right by any of the foregoing, or personal injury, death or property damage related thereto or arising therefrom; and</span></li>
</ul>

<ul>
<li><span>any and all income, sales, use, ad valorem, and other taxes, surcharges, fees, assessments or charges of any kind whatever, together with any interest, penalties and other additions with respect thereto, imposed by any federal, state, local or foreign government in any way related to the sale of the Products on the Www.Emporium.com Site, specifically excluding, however, any such taxes related to Marketplace&rsquo;s net </span></li>
</ul>

<p><span>Procedure for Indemnification</span></p>

<ul>
<li><span>Upon receipt of notice, from whatever source, of Claims against Marketplace for which Seller is obligated to indemnify Marketplace, Seller immediately will take necessary and appropriate action to protect Marketplace&rsquo;s interests with regard to the Claims. Marketplace will notify Seller of the assertion, filing or service of any Claims of which Marketplace has knowledge, as soon as is reasonably Seller will use counsel reasonably satisfactory to Marketplace to defend each Claim.</span></li>
</ul>

<p><span>Conflict</span></p>

<ul>
<li><span>Notwithstanding the foregoing, however, if Marketplace reasonably determines that there may be a conflict between its position and that of Seller in connection with the defense of a Claim or that there may be legal defenses available to Marketplace different from or in addition to those available to Seller, then, at Seller&rsquo;s expense, counsel for Marketplace will be entitled to conduct a defense to the extent Marketplace reasonably determines necessary to protect the interest of Marketplace. If Marketplace, in its sole discretion, determines that the counsel provided by Seller to defend Marketplace is unacceptable or that a conflict of interest exists between Marketplace and counsel, Marketplace may request that Seller replace the counsel. If Seller fails to timely replace counsel, Marketplace may replace the counsel and, as part of Seller&rsquo;s indemnification obligation to Marketplace, Seller will pay to the new counsel, or reimburse Marketplace, any and all fees and expenses as to the new counsel, including any and all expenses or costs to change </span></li>
</ul>
<p></p>
<p><span>Settlement</span></p>

<p><span>22.4 Seller, in the defense of any Claim, will not, except with the prior written consent of Marketplace, consent to entry of any judgment or enter into any settlement with respect to such Claim.</span></p>


<h5>23.&nbsp; WARRANTY DISCLAIMER</h5>
<p><strong>&nbsp;</strong></p>
<ul>
<li><span>NEITHER MARKETPLACE, NOR ITS AFFILIATES, OFFICERS, DIRECTORS, LICENSORS, SUPPLIERS, EMPLOYEES OR AGENTS MAKE ANY REPRESENTATIONS OR WARRANTIES, EXPRESS OR IMPLIED, THAT THE <a href="http://WWW.EMPORIUM.COM/">EMPORIUM.COM </a>SITE, THE MARKETPLACE PROGRAM, ANY SELLER PORTAL, SERVICES PROVIDED BY MARKETPLACE OR ANY SERVICE PROVIDER, OR SOFTWARE USED TO PROVIDE THE SERVICES WILL BE UNINTERRUPTED, TIMELY, SECURE, VIRUS-FREE OR ERROR-FREE, AND SELLER AGREES THAT MARKETPLACE WILL NOT BE LIABLE FOR THE CONSEQUENCES OF ANY INTERRUPTIONS OR ERRORS, INCLUDING WITHOUT LIMITATION, SYSTEM OR SOFTWARE FAILURES OR OTHER INTERRUPTIONS THAT MAY AFFECT THE RECEIPT, PROCESSING, ACCEPTANCE, COMPLETION OR SETTLEMENT OF ANY TRANSACTIONS. NEITHER MARKETPLACE NOR ITS AFFILIATES, OFFICERS, DIRECTORS, LICENSORS, SUPPLIERS, EMPLOYEES OR AGENTS MAKE ANY REPRESENTATIONS OR WARRANTIES, EXPRESS OR IMPLIED, TO SELLER WITH RESPECT TO THE SALE OF SELLER&rsquo;S PRODUCTS THROUGH THE <a href="http://WWW.EMPORIUM.COM/">WWW.EMPORIUM.COM </a>SITE PURSUANT TO THIS AGREEMENT, AND ALL SUCH SERVICES PROVIDED BY MARKETPLACE ARE PROVIDED ON AN &ldquo;AS-IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; BASIS.</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>MARKETPLACE AND ITS AFFILIATES, EMPLOYEES, DIRECTORS, OFFICERS, AGENTS, LICENSORS AND SUPPLIERS EXPRESSLY DISCLAIM ALL WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, STATUTORY OR OTHERWISE, INCLUDING, WITHOUT LIMITATION, THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE AND NON-INFRINGEMENT OF PROPRIETARY RIGHTS AND THOSE IMPLIED WARRANTIES ARISING OUT OF COURSE OF PERFORMANCE, COURSE OF DEALING OR USAGE OF </span></li>
</ul>


<h5>24.&nbsp; LIMITATION OF LIABILITY</h5>
<p><strong>&nbsp;</strong></p>
<p>No Consequential Damages</p>

<ul>
<li><span>IN NO EVENT SHALL MARKETPLACE BE LIABLE TO SELLER OR ANY THIRD PARTY UNDER ANY THEORY OF TORT, CONTRACT, STRICT LIABILITY OR OTHER LEGAL OR EQUITABLE THEORY FOR:</span></li>
</ul>

<ul>
<li><span>LOST PROFITS, LOST REVENUE, LOSS OF BUSINESS OR LOSS OF DATA;</span></li>
</ul>

<ul>
<li><span>EXEMPLARY, PUNITIVE, SPECIAL, INCIDENTAL, INDIRECT OR CONSEQUENTIAL DAMAGES OR THE LIKE; OR</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>FOR COST OF COVER, RECOVERY OR RECOUPMENT OF ANY INVESTMENT, EACH OF WHICH IS HEREBY EXCLUDED BY AGREEMENT OF THE PARTIES REGARDLESS OF WHETHER SUCH DAMAGES WERE FORESEEABLE OR WHETHER MARKETPLACE HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH </span></li>
</ul>

<p><span>Monetary Cap</span></p>

<ul>
<li><span>IN NO EVENT SHALL MARKETPLACE&rsquo;S AGGREGATE LIABILITY TO SELLER OR ANY THIRD PARTY FOR ANY CLAIMS, LOSSES, INJURIES, SUITS, DEMANDS, JUDGMENTS, LIABILITIES, COSTS, EXPENSES OR DAMAGES FOR ANY CAUSE WHATSOEVER, AND REGARDLESS OF THE FORM OF ACTION OR LEGAL THEORY, EXCEED THE TOTAL REFERRAL FEES PAID BY SELLER TO MARKETPLACE PURSUANT TO THIS AGREEMENT DURING THE ONE MONTH PERIOD PRECEDING THE EVENT GIVING RISE TO SUCH THE LIMITATIONS</span></li>
</ul>
<p></p>
<p><span>OF LIABILITY REFLECT THE ALLOCATION OF RISK BETWEEN THE PARTIES. THE LIMITATIONS SPECIFIED IN THIS SECTION WILL SURVIVE AND APPLY EVEN IF ANY LIMITED REMEDY SPECIFIED IN THIS AGREEMENT IS FOUND TO HAVE FAILED OF ITS ESSENTIAL PURPOSE.</span></p>

<h5>25.&nbsp; NON-OBLIGATORY INSURANCE REQUIREMENTS, RISK AND WAIVER OF LIABILITY</h5>
<p><strong>&nbsp;</strong></p>
<ul>
<li><strong> </strong><strong>Market Place&rsquo;s Limitation of Liability</strong><span>:</span></li>
</ul>
<p><span>&nbsp;</span></p>
<p><span>Notwithstanding anything contrary contained in this agreement, in any event market place and its affiliates shall not be liable (whether in contract, warranty, tort (including, but not limited to, negligence), product liability or other theory), to the seller or any other person or entity including customer and/or logistics partner for any indirect, incidental, special, consequential, punitive or exemplary damages (including any injury, loss, damage, delays in deliveries due to any theft, break in, accident, fire, natural disasters, acts of god, acts of government riots, events arising from invasion, war or sabotage or any other reason, damages for loss of revenues, loss profit or anticipated profits, loss of goodwill, loss of business or data) arising out of or in relation this agreement.</span></p>
<p><span>Market Place shall under no circumstances be liable or responsible for any loss, injury or damage to the Seller, or any other party whomsoever, arising on account of any transaction under this Agreement or as a result of the Products being in any way damaged, defective, in unfit condition, infringing/ violating any laws</span></p>
<p><span>/ regulations /intellectual property rights of any third party. Seller agrees and acknowledges that Seller shall be solely liable for any claims, damages, allegation arising out of the Products offered for sale through Market Place (including but not limited to quality, quantity, price, merchantability, use for a particular purpose, or any other related claim) and shall hold the Market Place harmless and indemnified against all such claims and damages.</span></p>
<p><span>Further the Market Place shall not be liable for any claims, damages arising out of any negligence, misconduct or misrepresentation by the Seller, Logistic partner or any of its representatives.</span></p>
<p><span>Seller hereby agrees, confirms and acknowledges that the Product is owned by the Seller and that the Market Place is merely a facilitator for sale of the Product/s, hence the Market Place is not responsible/ liable for the Product, its design, its function and condition manufacturing and selling and financial obligations, warranties, guarantees whatsoever. The market Place reserves its right to state appropriate Disclaimers on its website/ online store.</span></p>
<p><span>&nbsp;</span></p>
<h5>25.2&nbsp; <span>Indemnification</span></h5>
<p><strong>&nbsp;</strong></p>
<p><span>Seller shall promptly on demand indemnify, defend and hold harmless the Market Place, its Affiliates and End Customer and their respective officers, directors, proprietors, partners, managers, members, trustees, shareholders, employees and agents (&ldquo;Indemnified Parties&rdquo;) for and against all claims, liabilities, costs and expenses (including reasonable attorney&rsquo;s fees) incurred or to be incurred by the Indemnified Parties that arise out of, in any way relate to, or result from any breach by the Seller of any of the provisions of this Agreement, or breach of any laws by the Seller, or negligence, fraud or willful misconduct of the Seller or its Affiliates and their respective officers, directors, shareholders, employees, contractors, sub-contractors, agents and personnel. For the avoidance of doubt, it is further clarified that the right to indemnification in connection with any of the aforesaid claims of cause of action is independent and in addition to other rights and remedies of the Indemnified Person that may be available at law or in equity. Market Place shall have a lien on the Products and on the consideration received from the End Customer for the sale of Products on the Platform until Seller has fully discharged its obligations and liabilities to Indemnified Parties in accordance with this Agreement. In the event Seller is unable to indemnify the Indemnified Parties within a reasonable period of time, Market Place shall be entitled to sell or otherwise dispose of the Products and set off the proceeds out of such sale and disposing off against Indemnified Parties&rsquo; indemnification claims and/or if permitted under law or by virtue of any order of any court of law.</span></p>
<p><span>&nbsp;</span></p>
<ul>
<li><strong> </strong><strong>Title and risk of Loss - </strong><span>Any claims of Buyers (customer) relative to loss or damage during shipping or delivery And or for defective products the party at fault either the Seller or the Logistic Partners shall be duly responsible to rectify, resolve and or provide a complete refund to the customer as applicable without any responsibility for Market </span></li>
</ul>

<ul>
<li><strong> </strong><strong><u>Non-Obligatory Insurance Requirements: -</u></strong></li>
</ul>
<p><strong>&nbsp;</strong></p>
<p><span>The Seller acknowledges that it shall retain all risks to the Products until the Products have been delivered with a proof of delivery signed by the Customer. Ownership in and to the Products shall pass to the Customer when the Products have been delivered with a proof of delivery signed by the Customer.</span></p>
<p></p>
<p><span>The Seller may in its sole discretion take appropriate insurances to safeguard itself from any loss, breakage, theft or damage of the Products till such time the Products are actually delivered to the end Customer. It is recommended that Seller maintains, at Seller&rsquo;s expense, &ldquo;Commercial General Liability&rdquo; insurance for a minimum limit of AED 5,000,000 per occurrence and unlimited in the aggregate covering liabilities caused by or occurring in conjunction with the operation of their business, including damage to third party property, Products liability where applicable and bodily injury, If the seller is engaged in transporting the goods worldwide, then the territorial limits should read as &ldquo;Worldwide&rdquo;.</span></p>

<p><span>It is recommended that Seller also maintains, at Seller&rsquo;s expense, an &ldquo;Marine Open Cover&rdquo; insurance for all shipments overseas and domestic against ICC (A) and Inland Transit All Risks with a declaration facility and with multi modal transport, including courier. Once an order is placed the seller shall notify their respective insurer of the shipment to ensure that the items are covered up to the full value. Seller is responsible for payment of any and all deductibles and self-insured retentions in the obligatory insurances.</span></p>

<p><span>In the event that the Seller determines the Enhanced Liability insurance via the Logistic Partners or courier company, the Seller, at its own discretion, may purchase the Enhanced Liability insurance policy from the Logistic Partners for shipments which are above AED 365/- under Shipment Insurance which will indemnify the Seller in instances of loss or damages to shipments, packages and/or items shipped and carried by the Logistic Partners from the time property/cargo handed over to the Logistic Partners and placed in custody of the Logistic Partners until delivered to the consignee at the destination, whereas, the Logistic Partners&rsquo; enhanced liability shall be limited to the maximum compensation limit which shall not exceed an amount of AED 10,000/- for an additional premium charge at AED 10 minimum or 1% of the total declared invoice value of the shipment (whichever is greater)&rdquo; which the Seller shall pay in an addition to the shipment&rsquo;s service fee. The standard and enhanced insurance Liability is not available for precious stones, precious metals, jewellery, money, antiques, and prohibited dangerous goods and items. The Seller can get further details of this enhanced liability insurance from the Logistic Partner or courier company.</span></p>
<p><span>&nbsp;</span></p>
<h5>26.&nbsp; CHOICE OF LAW, JURISDICTION AND VENUE</h5>
<p><strong>&nbsp;</strong></p>
<ul>
<li>The Parties mutually acknowledge and agree that this Agreement will be construed and enforced in accordance with the Laws of the UAE and without regard to any conflict of law The Parties agree that in any dispute arising from or related to this Agreement, shall be subject to the exclusive jurisdiction of the Dubai Courts. The Parties mutually acknowledge and agree that they will not raise in connection therewith, and hereby waive, any defenses based upon venue, inconvenience of forum or lack of personal jurisdiction in any action or suit brought in accordance with the foregoing. The Parties acknowledge that they have read and understand this Section and agree voluntarily to its terms.</li>
</ul>

<h5>27.&nbsp; GENERAL</h5>
<p><strong>&nbsp;</strong></p>
<ul>
<li><span> Seller may not assign (including, without limitation, by way of merger, consolidation or sale of all or substantially all of Seller&rsquo;s stock or assets) this Agreement, or any of its respective rights or obligations hereunder, without the prior written consent of Marketplace. Subject to the foregoing, this Agreement will be binding upon, and will inure to the benefit of, the Parties and their respective successors and permitted assigns. Any assignment or assumption without Marketplace&rsquo;s prior written consent will be null and void.</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>Integrated Agreement. This Agreement, including all Annexures and policies referenced herein, constitutes the complete integrated agreement between the Parties concerning the subject matter All prior and contemporaneous agreements, understandings, negotiations or representations, whether oral or in writing, relating to the subject matter of this Agreement are superseded in their entirety.</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span> Marketplace may amend the terms of this Agreement (including without limitation, any Annexures hereto) from time to time and will either post such amendments to the Seller Portal (&ldquo;Amendment Notice&rdquo;). If Seller objects to any amendment to the terms of this Agreement (including any Annexure hereto), Seller should terminate this Agreement IF SELLER CONTINUES TO PARTICIPATE IN THE MARKETPLACE PROGRAM AFTER THE EFFECTIVE DATE OF ANY AMENDMENT, SELLER WILL BE DEEMED TO HAVE AGREED TO AND ACCEPTED ANY MODIFICATIONS SET FORTH IN</span></li>
</ul>
<p></p>
<p><span>THE AMENDMENT.</span></p>

<ul>
<li><span> No waiver of any of the provisions of this Agreement will constitute a continuing waiver unless otherwise expressly so provided in writing. The failure of either Party to enforce at any time any of the provisions of this Agreement, will in no way be construed to be a present or future waiver of such provisions.</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span> If any provision of this Agreement is found by a court to be invalid, void or unenforceable, the Parties agree that the remaining provisions of this Agreement will not be affected thereby, and that this Agreement will in any event otherwise remain valid and enforceable.</span></li>
</ul>


<ul>
<li><span>Independent Marketplace and Seller are acting hereunder as independent contractors. Seller will not be considered or deemed to be an agent, employee, joint venture or partner of Marketplace. Seller&rsquo;s personnel will not be considered employees of Marketplace, will not be entitled to any benefits that Marketplace grants its employees and will have no authority to act or purport to act on Marketplace&rsquo;s behalf. If any federal, state or local government agency, any court or any other applicable entity determines that any such personnel of Seller is an employee of Marketplace for any purpose, Seller will indemnify, defend and hold harmless Marketplace, its Affiliates, officers, directors, employees and agents from all liabilities, costs and expenses (including, but not limited to, reasonable attorneys&rsquo; fees) associated with such determination. Seller will remain primarily liable for Seller&rsquo;s obligations performed by any third party and for any act or omission of any such third party.</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span> Except as specifically provided herein, neither Party will use the name, logo, trademarks or trade names of the other Party or otherwise, directly or indirectly, refer to the other party in publicity releases, promotional material, customer lists, advertising, marketing or business generating efforts, whether written or oral, without obtaining such Party&rsquo;s prior written consent. Notwithstanding the foregoing, Marketplace will have the right to refer to Seller as a participant in the Marketplace Program in marketing and promoting the Marketplace Program.</span></li>
</ul>

<ul>
<li><span> Seller confirms to use their marketing assets to promote and direct traffic to the Marketplace.</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li>Each Party acknowledges and agrees that the rights granted to the <span>other Party in this Agreement are nonexclusive and that without limiting the generality of the foregoing, nothing in this Agreement will be deemed or construed to prohibit either Party from participating in similar business arrangements as those described herein.</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>Force Majeure. Notwithstanding the other provisions of this Agreement, if either Party is in good faith prevented from performing its obligations under this Agreement because of an unexpected extraordinary event beyond the control of the Party concerned, including without limitation, war (declared or undeclared), acts of god, terrorism, earthquake, accident, explosion, fire or flood, such Party will promptly notify the other Party, and while so affected, the affected Party will be relieved from performing its obligations provided that, the Party affected will take all reasonable steps to promptly remedy the cause of such delay or failure if it is in its power to do </span></li>
</ul>
<p><span>&nbsp;</span></p>
<ul>
<li><span>Seller Portal Seller is solely responsible for maintaining the security of its password for any Seller Portal and for all action taken in connection with its account. If Seller has knowledge or suspects that its password has been compromised, Seller will immediately notify Marketplace and fully cooperate with Marketplace in investigating and preventing any further breach to Marketplace&rsquo;s systems. Marketplace shall not be liable to the Seller for any Losses it may suffer as a result of the Seller Portal being unavailable for any </span></li>
</ul>
<p></p>
<h5>ANNEXUREA</h5>
<p><strong>&nbsp;</strong></p>
<p>LIST OF PROHIBITED PRODUCTS</p>
<p><span>&nbsp;</span></p>
<p>&ldquo;Prohibited Products&rdquo; means:</p>
<p><span>&nbsp;</span></p>
<ol>
<li><span>cigars, cigarettes, or other tobacco products;</span></li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="2">
<li><span>guns intended to provide lethal force (and related gun parts, kits and ammunition); mace, black powder and other explosives; disguised, undetectable or switchblade knives; martial arts weapons; or BB guns, stun guns, paintball guns, or airsoft guns;</span></li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="3">
<li><span>any drug, vitamin, herbal product or similar substance which requires a doctor&rsquo;s or other health care provider&rsquo;s prescription as a prerequisite for purchase;</span></li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="4">
<li><span>used, remanufactured, reconditioned or refurbished products;</span></li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="5">
<li><span>stolen, counterfeit, misbranded or illegal products;</span></li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="6">
<li><span>products that have been recalled;</span></li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="7">
<li><span>products that violate applicable Law;</span></li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="8">
<li><span>products that violate or infringe upon any Intellectual Property Right or other third party right;</span></li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="9">
<li><span>products that contain material that is obscene, pornographic or offensive;</span></li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="10">
<li><span>products containing viruses, Trojan horse, spyware or malicious code;</span></li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="11">
<li>&lsquo;Sex and sensuality&rsquo; <span>products;</span></li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="12">
<li><span>loose gemstone products;</span></li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="13">
<li><span>any product for which Seller is not an &ldquo;authorized reseller&rdquo; (as designated by the product&rsquo;s manufacturer or distributor), or does not provide to Customers the manufacturer&rsquo;s standard warranty therefor;</span></li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="14">
<li>products containing human growth hormone;</li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="15">
<li>any age restricted products;</li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="16">
<li><span>baby bottles that are not BPA-free;</span></li>
</ol>

<ol start="17">
<li><span>prepaid access products (whether issued in the form of a card, electronic PIN or other device) that provide access to funds (or the value of funds) that have been paid in advance and can be retrieved in the future, including without limitation, gift cards, prepaid phones, or prepaid minutes;</span></li>
</ol>

<ol start="18">
<li><span>caskets or funeral urns;</span></li>
</ol>

<ol start="19">
<li><span>specific products or brand names that may not be sold on the Www.Emporium.com Site as are indicated by Marketplace to Seller separately in writing (which in this case may include email or through any Seller Portal); and</span></li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="20">
<li><span>any other types of products that in accordance with UAE laws not appropriate for sale on the Emporium.com Site as indicated by Marketplace to Seller separately in writing; provided that a Prohibited Product will cease to be a Prohibited Product when Marketplace informs Seller of such change</span></li>
</ol>
<p></p>
<h5><span>ANNEXURE B</span></h5>
<p><strong>&nbsp;</strong></p>
<p><span>ORDER AND CUSTOMER SERVICE LEVEL AGREEMENT</span></p>

<p><span>Marketplace is committed to customer service. Sellers participating in the Marketplace Program will endeavor to meet the following service levels and Delivery Process:</span></p>
<p><span>&nbsp;</span></p>
<p>The Logistics Partner <span>shall schedule shipments for delivery on the agreed delivery date.</span></p>
<ol>
<li><span>In instances where the delivery address is not complete, the receivers shall be contacted (contact numbers mentioned on the airway bill) via phone calls, SMS and WhatsApp</span></li>
</ol>

<ol start="2">
<li><span>All successful contacts shall be scheduled for next day delivery unless the receiver has requested for a delivery on a specific </span></li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="3">
<li><span>All undeliverable, not reachable or no response shipments of Day1 shall go through the calling process on Day </span></li>
</ol>

<ol start="4">
<li><span>Undelivered shipments from Day 1 shall have a second delivery attempt made on Day 2</span></li>
</ol>

<ol start="5">
<li><span>The Logistics Partner shall complete the delivery process within 3 working days from the date of dispatch including remote areas. International shipments are subjected to customs process and clearance at destination Transit time for the international services offered are indicated in the notes in the commercial section of this document.</span></li>
</ol>

<ol start="6">
<li><span>In case the actual receiver is not available at the address mentioned on the airway bill, then the shipment can be delivered to an alternate contact with no additional cost for the first change of address The Marketplace agrees that in case the receiver requests for a change of delivery location, they shall have no objection to the same.</span></li>
</ol>

<ol start="7">
<li>The Logistics Partner shall capture the receiver&rsquo;s name &amp; signature on the PDA device / airway <span>bill as proof of delivery (POD). The Marketplace as proof of delivery shall accept electronic Delivery details shall be updated in the track &amp; trace system.</span></li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="8">
<li><span>In case the receiver encounters any issues with the product / package, The Logistics Partner may direct the receiver to contact the Marketplace&rsquo;s Contact Center, to obtain an immediate The Logistics Partner shall not initiate the actions of return of the shipment without prior obtaining approval of the Marketplace for International Courier mode, In International Express mode, the shipments are returned by destination after a given period by default as per the Postal regulations.</span></li>
</ol>

<ol start="9">
<li><span>Shipments may be collected from any of The Logistics Partner&rsquo;s delivery centers upon receiving such instructions from the receiver. The Marketplace agrees and shall have no objection to the </span></li>
</ol>
<p><span>&nbsp;</span></p>
<ol start="10">
<li><span>In case the receiver cannot be contacted at the end of 3 (three) attempts, he/she shall be considered as &lsquo;Not reachable&rsquo;. Undelivered and Customer Refused shipments shall be &ldquo;Returned to the sender&rdquo; (RTS) once a week for Domestic. The return leg charge is inclusive of the freight charge quoted for </span></li>
</ol>

<ol start="11">
<li><span>International shipments (Courier and Express) will have its return process facilitate post customs clearance of the shipments from destination International Courier shipments will require an official return request to initiate the return back to origin. International Express shipments will be returned if the shipment remains undelivered or unclaimed and this will only happen post completion of the retention period at destination country.</span></li>
</ol>
<p></p>
<p>SHIPMENT PACKAGING GUIDE</p>



<table>
<tbody>
<tr>
<td width="181"></td>
<td width="597"></td>
<td width="17"></td>
<td width="474"></td>
</tr>
<tr>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
</tbody>
</table>
<p></p>


<p>It remains the responsibility of the Seller to ensure adequate packaging. Different shipment contentsrequire different level of protection. Below are essential guidelines</p>

<ol>
<li><span>Consider the strength and durability of the packaging box</span></li>
<li><span>An appropriate box should be able to securely hold the weight of the content being shipped</span></li>
<li><span>It is best practice to ensure to leave distance between shipment content and all walls of the box</span></li>
<li><span>Items should not touch the outer wall of the </span></li>
<li><span>Ensure there are no gaps or movement that should be filled up with packaging </span></li>
<li>Bubble wrap, airbags, cardboard and foam <span>peanuts/pellets are all commonly used as packaging All have different qualities, and it is important to use them appropriately.</span></li>
<li>Odd-shaped or rounded <span>packaging may need extra </span></li>
<li>When shipping multiple items in a single <span>package, always wrap each item individually and separate with corrugated inserts or other divider materials as appropriate</span></li>
<li>Dividers are helpful to avoid damage caused <span>by individual items making contact during transit, especially when items are </span></li>
<li>Special packaging materials and packing techniques are required <span>for shipping liquids and </span></li>
<li>Ensure liquids are contained in leak-free containers <span>and protected with strong internal material such as Seal in a plastic bag before putting into a strong double wall box.</span></li>
<li>Seal semi-liquids, greasy or strong-smelling substances with adhesive</li>
<li>Wrap in grease-resistant paper <span>before putting into a strong double wall </span></li>
<li><span>Powders and fine grains should be placed in strong plastic bags, securely sealed and then packed in a rigid fiberboard </span></li>
<li>Clearly <span>display shipment label on a single </span></li>
<li>Apply special handling labels <span>for fragile and sensitive goods</span></li>
<li><span>A good seal helps to protect your package during transit. Both the adhesive tapes you choose and how you seal the shipment makes a difference in protecting your shipment contents from being exposed or damaged during Use Polypropylene tape (brown plastic tape) and Vinyl adhesive tape (electrical tape)</span></li>
</ol>
<p></p>
<h5>ANNEXURE C- COMMERCIAL <span>TERMS</span></h5>
<p><strong>&nbsp;</strong></p>
<table>
<tbody>
<tr>
<td colspan="6" width="1259">
<p><strong>Marketplace Fees Structure</strong></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td rowspan="3" width="408">
<p><strong>&nbsp;</strong></p>
<p><strong>Categories</strong></p>
</td>
<td colspan="2" rowspan="2" width="386">
<p><strong>&nbsp;</strong></p>
<p><strong>Commission (%)</strong></p>
</td>
<td colspan="3" width="464">
<p><strong>Additional fees</strong></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td colspan="2" rowspan="2" width="244">
<p><strong>Closing Fee</strong></p>
</td>
<td rowspan="2" width="220">
<p><strong>Cancellation Fee/Penalties</strong></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="176">
<p><strong>1<sup>st</sup></strong> <strong>3 months</strong></p>
</td>
<td width="210">
<p><strong>after 3<sup>rd</sup> month</strong></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Apparel</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>10%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>15%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Automotive</p>
</td>
<td width="176">
<p><span>3%-6%</span></p>
</td>
<td width="210">
<p><span>6%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Baby</p>
</td>
<td width="176">
<p><span>5%</span></p>
</td>
<td width="210">
<p><span>7%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>9%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Beauty</p>
</td>
<td width="176">
<p><span>5%</span></p>
</td>
<td width="210">
<p><span>7%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>9%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Books</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Camera</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>5%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Consumer Electronics</p>
</td>
<td width="176">
<p><span>4%</span></p>
</td>
<td width="210">
<p><span>4%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>5%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Electronics Accessories</p>
</td>
<td width="176">
<p><span>4%</span></p>
</td>
<td width="210">
<p><span>4%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Eyewear</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td colspan="2" width="244">
<p><span>NA</span></p>
</td>
<td width="220">
<p><span>NA</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Furniture</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Gift Cards</p>
</td>
<td width="176">
<p><span>4%</span></p>
</td>
<td width="210">
<p><span>4%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>5%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Grocery</p>
</td>
<td width="176">
<p><span>5%</span></p>
</td>
<td width="210">
<p><span>7%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>9%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Health &amp; Personal Care</p>
</td>
<td width="176">
<p><span>5%</span></p>
</td>
<td width="210">
<p><span>7%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>9%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Home</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Jewelry</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>15%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Kitchen</p>
</td>
<td width="176">
<p><span>5%</span></p>
</td>
<td width="210">
<p><span>7%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Luggage</p>
</td>
<td width="176">
<p><span>9%</span></p>
</td>
<td width="210">
<p><span>12%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>15%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Major appliances</p>
</td>
<td width="176">
<p><span>4%</span></p>
</td>
<td width="210">
<p><span>4%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>5%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Mobile Phones</p>
</td>
<td width="176">
<p><span>4%</span></p>
</td>
<td width="210">
<p><span>4%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>4%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Music</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Music instruments</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>9%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>15%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Office products</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Outdoor</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>PC store</p>
</td>
<td width="176">
<p><span>4%</span></p>
</td>
<td width="210">
<p><span>4%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>5%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Perfumes</p>
</td>
<td width="176">
<p><span>9%</span></p>
</td>
<td width="210">
<p><span>12%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>14%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Personal care Appliances</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>9%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Pet Products</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>9%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Portable Audio</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Shoes</p>
</td>
<td width="176">
<p><span>9%</span></p>
</td>
<td width="210">
<p><span>12%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>15%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Small Appliances</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Sports</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Stamps collectibles</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Tools</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Toys</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Video &amp; DVD</p>
</td>
<td width="176">
<p><span>7%</span></p>
</td>
<td width="210">
<p><span>7%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Video Game Consoles</p>
</td>
<td width="176">
<p><span>4%</span></p>
</td>
<td width="210">
<p><span>4%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>5%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Video Games</p>
</td>
<td width="176">
<p><span>7%</span></p>
</td>
<td width="210">
<p><span>7%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Watches</p>
</td>
<td width="176">
<p><span>9%</span></p>
</td>
<td width="210">
<p><span>12%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>15%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>Wireless</p>
</td>
<td width="176">
<p><span>6%</span></p>
</td>
<td width="210">
<p><span>8%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
<tr>
<td width="408">
<p>All Other Categories</p>
</td>
<td width="176">
<p><span>7%</span></p>
</td>
<td width="210">
<p><span>9%</span></p>
</td>
<td width="127">
<p><span>AED</span></p>
</td>
<td width="117">
<p><span>5.00</span></p>
</td>
<td width="220">
<p><span>10%</span></p>
</td>
<td width="0"></td>
</tr>
</tbody>
</table>
<p></p>
<p><strong>ANNEXURE</strong> <strong>D-</strong> <strong>LOGISTICS TERMS</strong></p>
<p><strong>&nbsp;</strong></p>
<h5><span>SOP and Packaging Terms</span></h5>
<p><strong>&nbsp;</strong></p>
<p><span>Domestic: Reliable, expedited delivery services of documents and parcels to residential and business addresses across the UAE.</span></p>

<p>Prepaid: Next-Day, <span>Same-Day &amp; ODA (Remote areas).</span></p>

<p><span>International Courier: For documents and parcels to over 220 countries in just 2-4 working days International Express: For documents and parcels to over 190 countries in under 8 working days</span></p>
<p><span>&nbsp;</span></p>
<p><span>Max dimensions and weight per piece:</span></p>


<h5><span>Delivery Process Definitions:</span></h5>
<p><strong>End Customer: </strong><span>Refers to an online buyer</span></p>
<p><strong>Sellers: </strong><span>Refers to the Sellers at the designated location as outlined on Www.Emporium.com Marketplace platform.</span></p>
<p><strong>Www.Emporium.com Marketplace: </strong><span>Refers to the web-based platform hosting a marketplace</span></p>
<p><strong>Order: </strong><span>Refers to the confirmed purchase by the online buyer that are listed out on a document that holds items and quantity information</span></p>
<p><strong>Shipment: </strong><span>Refers to all items that constitute to a given order packed within a box or pouch.</span></p>
<p><strong>Transaction Information</strong><span>: Refers to the declaration provided by the Seller for all items sold and used for customs purpose</span></p>

<ol>
<li><span>End Customer processes the order online via the online portal of the </span></li>
<li><span>Notification of the order is released to the Seller and the Logistics Partner via the same online portal of the </span></li>
<li><span>This notification will be released in the form of a Sales </span></li>
<li><span>Each Sales Order will indicate the items that relate to a given If multiple Sellers, the same is indicated on the Sales Order.</span></li>
<li><span>The Logistics Partner will conduct daily rounds in an interval of every 2-3 hours or as per the frequency mutually agreed with the Marketplace.</span></li>
</ol>


<h5><span>Scenario 1</span></h5>
<p><strong>&nbsp;</strong></p>
<p><strong>A single Seller fulfils complete Sales Order</strong></p>
<p><strong>&nbsp;</strong></p>
<ol>
<li><span>The Seller will prepare the order with the items reflected in the Sales </span></li>
<li><span>If all the items on the Sales Order are from the same Seller, the Seller will mark it as complete and the box is sealed </span></li>
<li><span>The Seller notifies the Marketplace via the online portal access that their items are ready and complete and the same notification is shared with the Logistics Partner.</span></li>
<li><span>The Seller will always attach the product invoice for all items dispatched from their end, relating to the Sales </span></li>
<li><span>The Logistics Partner will collect the same and process the final airway bill for dispatch &ndash; Domestic or </span></li>
<li>International shipments will <span>be processed for export, dispatch, and uplift on international connections to destination country.</span></li>
</ol>
<p></p>
<h5><span>Scenario 2</span></h5>
<p><strong>&nbsp;</strong></p>
<p><strong>Multiple Seller to fulfil complete Sales Order</strong></p>
<p><strong>&nbsp;</strong></p>
<ol>
<li><span>Each of the Seller will prepare the respective items that pertain to the same Sales Order from their </span></li>
<li><span>Each Seller will mark their items complete on the Sales Order and their box is sealed </span></li>
<li><span>Each Seller will always attach the product invoice and packing list for all items dispatched from their end, relating to the Sales </span></li>
<li><span>The Logistics Partner will collect the same and hold the shipment from the Seller for 24 hours that is mutually agreeable between the Logistics Partner and the Marketplace that will allow the other Sellers to process their items from the Sales Order in an event that the items are not readily available with </span></li>
<li><span>The Logistics Partner will have the notification shared on incomplete shipments (shipments that are awaiting items fulfilment from other Sellers) on a report that will be uploaded to the Marketplace&rsquo;s online portal for visibility to all.</span></li>
<li><span>The Logistics Partner will await instructions from the Marketplace in a scenario where the mutually agreed time line has exceeded 24 hours, for the processing of an incomplete shipment. The instructions to the Logistics Partner would be to both proceed with the available collected items for a given Sales Order and later on add the items from the other Seller/Sellers to create another shipment and have the order </span></li>
<li><span>The Seller will always attach the product invoice for all items dispatched from their end, relating to the Sales </span></li>
<li><span>The Seller notifies the Marketplace via the online portal access that their items are ready and complete and the same notification is shared with the Logistics Partner.</span></li>
<li><span>The Logistics Partner will collect the same and process the final airway bill for dispatch &ndash; Domestic or </span></li>
<li>International shipments will <span>be processed for export, dispatch, and uplift on international connections to destination country.</span></li>
</ol>

<p><span>The Marketplace shall integrate with the Logistics Partner for shipment creation - airway bill printing or make use of the Emirates Post online tools for shipment creation and tracking shipments.</span></p>
<p><span>&nbsp;</span></p>
<p><span>Integration solutions include:</span></p>
<ul>
<li><span>API (Application Program Interface) Integrations</span></li>
<li><span>EDI (Electronic Data Interchange) Integration (only for enterprise accounts)</span></li>
<li><span>Ecommerce plugins (once the plugin development is completed by the Logistics Partner and plugins are released on respective ecommerce platforms</span></li>
</ul>
<p><span>&nbsp;</span></p>
<ol>
<li><span>The Logistics Partner&rsquo;s courier shall scan the shipments on his Personal Digital Assistant &ldquo;PDA&rdquo; device as proof of </span></li>
<li><span>In case of shipments containing multiple pieces, the Marketplace shall ensure these are packed separately and are marked as 1/3, 2/3, 3/3 etc. along with a copy of the airway bill, pasted on each of the individual </span></li>
<li><span>To avoid damages of shipments during transit and/or delivery, the Marketplace shall ensure that all shipments are well packed, with good and strong packaging material that would ensure all items are The Logistics Partner shall not be responsible for the condition of the contents inside the individual packaging.</span></li>
</ol>


<p><span>The Logistics Partner shall schedule shipments for delivery on the agreed delivery date.</span></p>
<p><span>&nbsp;</span></p>
<ol>
<li><span>In instances where the delivery address is not complete, the receivers shall be contacted (contact numbers mentioned on the airway bill) via phone calls, SMS and WhatsApp</span></li>
<li><span>All successful contacts shall be scheduled for next day delivery unless the receiver has requested for a delivery on a specific </span></li>
</ol>
<p></p>
<ol start="3">
<li><span>All undeliverable, not reachable or no response shipments of Day1 shall go through the calling process on Day </span></li>
<li><span>Undelivered shipments from Day 1 shall have a second delivery attempt made on Day 2</span></li>
<li><span>Logistics Partner shall complete the delivery process within 3 working days from the date of dispatch including remote areas. International shipments are subjected to customs process and clearance at destination countries. Transit time for the international services offered are indicated in the notes in the commercial section of this </span></li>
<li><span>In case the actual receiver is not available at the address mentioned on the airway bill, then the shipment can be delivered to an alternate contact with no additional cost for the first change of address The Marketplace agrees that in case the receiver requests for a change of delivery location, they shall have no objection to the same.</span></li>
<li><span>The Logistics Partner shall capture the receiver&rsquo;s name &amp; signature on the PDA device / airway bill as proof of delivery (POD). The Marketplace as proof of delivery shall accept electronic signatures. Delivery details shall be updated in the track &amp; trace system.</span></li>
<li><span>In case the receiver encounters any issues with the product / package, the Logistics Partner may direct the receiver to contact the Marketplace&rsquo;s Contact Center, to obtain an immediate resolution. The Logistics Partner shall not initiate the actions of return of the shipment without prior obtaining approval of the Marketplace for International Courier mode, In International Express mode, the shipments are returned by destination after a given period by default as per the Postal </span></li>
<li><span>Shipments may be collected from any of the Logistics Partner&rsquo;s delivery centers upon receiving such instructions from the The Marketplace agrees and shall have no objection to the same.</span></li>
<li><span>In case the receiver cannot be contacted at the end of 3 (three) attempts, he/she shall be considered as &lsquo;Not reachable&rsquo;. Undelivered and Customer Refused shipments shall be &ldquo;Returned to the sender&rdquo; (RTS) once a week for Domestic. The return leg charge is inclusive of the freight charge quoted for </span></li>
<li><span>International shipments (Courier and Express) will have its return process facilitate post customs clearance of the shipments from destination International Courier shipments will require an official return request to initiate the return back to origin. International Express shipments will be returned if the shipment remains undelivered or unclaimed and this will only happen post completion of the retention period at destination country.</span></li>
</ol>
<p></p>
<h5><span>ANNEXURE E</span></h5>
<p><strong>&nbsp;</strong></p>
<p><strong>&nbsp;</strong></p>
<p><strong>Cancellations, Returns, and Refunds.</strong></p>
<p><strong>&nbsp;</strong></p>
<p><strong>Marketplace </strong><span>will receive and process Cancellations, Returns, and Refunds of any orders that were shipped to the Customers in accordance with the terms of this Agreement.</span></p>

<p><span>The Seller confirms:</span></p>

<ol>
<li><span>The Marketplace&rsquo;s Refund Policies will apply to Seller&rsquo;s Products. For any of Seller&rsquo;s Products processed through the Marketplace, Seller will promptly accept, calculate, and process cancellations, returns, refunds, and adjustments in accordance with this Agreement as the Marketplace&rsquo;s Refund Policies for the Customers.</span></li>
</ol>

<ol start="2">
<li><span>Without limiting the Seller&rsquo;s obligations, Marketplace may in our sole discretion accept, calculate, and process cancellations, returns, refunds, and adjustments for the benefit of Marketplace will make any payments to customers at its sole discretion.</span></li>
<li><span>Marketplace will promptly notify Seller when the Customer requests for a refund. Seller may appeal if Seller disagrees with Marketplace&rsquo;s finding within thirty (30) days after Marketplace&rsquo;s </span></li>
<li><span>All products that are returned by the Customers, due to incorrect product/services where a refund is required to be initiated, all the chargebacks and relevant charges will be applied to the Seller, including but not limited to, the courier, banking, payment mechanism fee and handling </span></li>
</ol>

<p><span>If Marketplace determine that Seller&rsquo;s actions or performance may result in returns, chargebacks, claims, disputes, violations of the Marketplace&rsquo;s terms or policies, or other risks to the Marketplace or third parties, then Marketplace may in our sole discretion withhold any payments to the Seller for as long as Marketplace determine any related risks to the Marketplace, or third parties persist.</span></p>

<p><span>For any amounts that Marketplace determines that Seller owes to the Marketplace, Marketplace may:</span></p>

<ol>
<li>offset <span>any amounts that are payable by the Seller to the Marketplace (in reimbursement or otherwise) against any payments Marketplace may make to Seller or amounts Marketplace may Marketplace </span></li>
</ol>

<ol>
<li><span>invoice Seller for amounts due to Marketplace, in which case Seller will pay the invoiced amounts upon </span></li>
</ol>

<ol>
<li><span>reverse any credits to Seller&rsquo;s Bank Account (and Seller gives the Marketplace an express permission to do so); or</span></li>
</ol>

<ol>
<li><span>collect payment or reimbursement from Seller by any other lawful means. If Marketplace determine that Seller&rsquo;s account has been used to engage in deceptive, fraudulent, or illegal activity, or to</span></li>
</ol>
<p></p>
<p><span>repeatedly violate Marketplace&rsquo;s Policies, then Marketplace may in their sole discretion permanently withhold any payments to the Seller.</span></p>

<p><span>Except as provided otherwise, all amounts contemplated in this Agreement will be expressed and displayed in the Local Currency, and all payments contemplated by this Agreement will be made in the Local Currency.</span></p>

<p><span>In addition, Marketplace may require that Seller pay other amounts to secure the performance of Seller obligations under this Agreement or to mitigate the risk of returns, chargebacks, claims, disputes, violations of our terms or policies, or other risks to the Marketplace or third parties. These amounts may be refundable or nonrefundable in the manner Marketplace determine, and failure to comply with terms of this Agreement, including any applicable Program Policies, may result in their forfeiture.</span></p>

<p><span>As a security measure, Marketplace may, but are not required to, impose transaction limits on some or all customers and sellers relating to the value of any transaction or disbursement, the cumulative value of all transactions or disbursements during a period of time, or the number of transactions per day or other period of time. Marketplace will not be liable to Seller: (i) if Marketplace do not proceed with a transaction or disbursement that would exceed any limit established by the Marketplace for a security reason, or (ii) if Marketplace permit a customer to withdraw from a transaction because the Marketplace or a Service is unavailable following the commencement of a transaction.</span></p>

<h5><span>Returns and Disposal</span></h5>
<p><strong>&nbsp;</strong></p>
<ol>
<li><strong> </strong><span>The Products which are returned will be sent to Seller&rsquo;s designated shipping However, if</span>
<ul>
<li><span> </span><span>the designated shipping address which Marketplace has for the Seller is outdated or incorrect,</span></li>
<li><span> </span><span>Seller have not provided or, upon Marketplace&rsquo;s request, confirmed a designated shipping address, then the Products will be deemed abandoned and Marketplace may elect to dispose of them as appropriate based on the inventory (e.g., by selling, recycling, donating, or destroying it) and retain any proceeds Marketplace may receive from the </span></li>
</ul>
</li>
</ol>

<ol start="2">
<li><strong> </strong><span>Marketplace may dispose of any Unsuitable Order (and Seller will be deemed to have consented to our action), immediately if Marketplace determine that;</span></li>
</ol>

<ol>
<li><span>the Products creates a safety, health, or liability risk to Marketplace, Marketplace&rsquo;s personnel, or any third </span></li>
</ol>

<ol>
<li><span>Seller have engaged in fraudulent or illegal activity; or</span></li>
</ol>

<ol>
<li><span>Marketplace have cause to terminate Seller&rsquo;s use of Services with immediate effect pursuant to &ldquo;Termination Clause number 21&rdquo; and are exposed to liability towards a third party.</span></li>
</ol>
<p><span>&nbsp;</span></p>
<p><span>Marketplace shall not be liable to the sellers under the following circumstances:</span></p>

<ol>
<li><strong>Mis-shipment or Item Incorrectly Detailed: </strong><span>Item dispatched by the seller is not as per the description on the Marketplace, or in cases where the seller has dispatched the wrong product</span></li>
</ol>
<p></p>
<ol>
<li><strong>Missing Parts: </strong><span>The seller has not fulfilled the order in accordance with the details on the Marketplace (i.e. a missing freebie, accessory or a part )</span></li>
</ol>


<ol>
<li><strong>Fake/Defective/Used/Expired Product Shipped</strong><span>: If fake products, defective products, used products and products post expiry date are dispatched by the seller and returned by the </span></li>
</ol>


<ol>
<li><strong>Seller</strong> <strong>Fraud: </strong><span>If the seller is found violating any of the Marketplace&rsquo;s policies, the seller&rsquo;s claim amount will be put on hold and thereafter, it shall be resolved in accordance with this Agreement</span></li>
</ol>


<ol>
<li><strong>Intact Product: </strong><span>In case the Customer has shipped back the product to the Seller and it is received in perfect condition by the </span></li>
</ol>


<ol>
<li><strong>Manufacturing</strong> <strong>Defects:</strong> <span>If the Product is partially or completely failed to perform the functions which are reasonably required to perform within fifteen (15) days from the date of purchase by the </span></li>
</ol>


<ol>
<li><strong>Additional Circumstances: </strong><span>Sellers hereby agree that under no circumstances shall the Marketplace be liable or responsible for any damage or loss caused to items on account of terrorism, war, invasion or warlike operations, civil war, rebellion, detention by public or government authority, protest or strikes, riots, delay, detention or confiscation by customs or other authorities, war, invasion or warlike operations, damage or loss caused by any process of repairing, renovation, deterioration arising from wear and tear; moth; vermin; insects or mildew or any other gradually operating natural </span></li>
</ol>

<div className="d-flex pb-3">
        <div className="col-6">
            <p><span>Name:<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; </u><br/>
            Date:&nbsp; <u> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;</u>&nbsp;<br/>
            Signatures:<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; </u><br/>
            Company Stamp: <u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; </u></span></p>
        </div>
        <div className="col-6">
            <p><span>Name:<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; </u><br/>
            Date:&nbsp; <u> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;</u>&nbsp;<br/>
            Signatures:<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; </u><br/>
            Company Stamp: <u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; </u></span></p>
        </div>
</div>


                    </div>
                    <div className="d-flex justify-content-between align-items-center">
                        <div className="switchSection d-flex">
                            <SwitchToggle
                                checked={termCondition}
                                onChange={() => handleRepeatToggle()}
                            />
                            <div className="pl-2">i have read and understand terms & conditions</div>
                        </div>
                        <div className="col-3">
                            {isClosebtn ? (
                                <CircularProgressButton
                                buttonText={"Close"}
                                disabled={!termCondition}
                                onClick={handleTermCondition}
                                // loading={loading}
                                btnCss="w-100"
                            />
                            ) : (
                            <CircularProgressButton
                                buttonText={"Continue"}
                                disabled={!termCondition}
                                onClick={handleTermCondition}
                                // loading={loading}
                                btnCss="w-100"
                            />
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <style jsx>{`
            .mainPadding{
            // padding-top:101px;
            }

            .sectionPadding{
                padding:40px 180px;
            }

            .termConditionDisc{
                color:#9399a0;
            }

            .termConditionDisc p{
                margin: 0!important;
            }

            .termConditionTitle{
                font-size: 17px;
                //font-weight: 700;
            }

            :global(.MuiDialog-paperScrollPaper) {
            max-height: calc(100% - 64px)!important;
            }
        `}</style>
        </Wrapper>
    )
}

export default termcondition