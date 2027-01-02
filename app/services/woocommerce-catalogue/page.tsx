import SpecialtyPage, { specialtyMetadata } from "@/components/SpecialtyPage";

export const metadata = specialtyMetadata("catalogue");

export default function CataloguePage() {
  return <SpecialtyPage
    topic="catalogue"
    name="WooCommerce catalogues for B2B suppliers"
    intro="Sell at different rates for each order? We build WordPress catalogues where buyers filter products, check specifications and ask for a quote by WhatsApp or email. You can keep prices private and skip checkout."
    example="See how a Dubai supplier uses WooCommerce to show furniture fittings, fasteners and building materials. The email enquiry starts with the product name."
    stepsTitle="From a product list to a quote request"
    steps={[
      ["Plan the range", "Start with one real order. A buyer may ask for a stainless steel washer by diameter, while a furniture maker may shop by hinge type. We use those buying decisions to plan categories, search and filters."],
      ["Build a sample page", "We turn a spreadsheet row into a product page with photos, a part number, dimensions and relevant finishes. You check the units and naming before we apply that layout across the range."],
      ["Prepare the enquiry", "We agree what your sales team needs to quote. A buyer can start with an item name and add the size, quantity and delivery location. We test the enquiry on phones and desktops before handover."],
    ]}
    questions={[
      ["Can I use WooCommerce without a cart or checkout?", "Yes. For a quote-only catalogue, we remove purchase actions and keep the product pages, categories and filters. Buyers can contact sales directly from the product they are viewing."],
      ["Can you work from an Excel file or PDF?", "A spreadsheet with one row per product and matching photo filenames is ideal. If you have a PDF, send a representative section so we can estimate the work needed to extract and check the specifications."],
      ["What if we also sell standard products online?", "Separate items with fixed prices from those that need a quote. We can scope a mixed store and map which items go to checkout."],
      ["What happens to our existing product links?", "Before a redesign, we match old product URLs to the new catalogue. We keep existing links where possible and plan redirects when an address changes, including links printed on packaging or shared in WhatsApp chats."],
      ["What affects the cost?", "The number of product families, variants, languages, filters and the condition of your product data matter. A clean list of 500 similar parts may take less preparation than 50 products with different tables."],
    ]}
    brief="Send a few sample products, your approximate catalogue size, a current website or PDF link and the details you need in each enquiry. Tell us whether prices should be visible."
    action="Request a catalogue quote"
  />;
}
