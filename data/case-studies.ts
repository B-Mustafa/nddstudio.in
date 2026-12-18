// Keep long-form copy on the server. The gallery only needs the project summaries.
export const stories = {
  smbbmt: [
    ["Buying by specification", "SMB Building Materials Trading LLC supplies furniture fittings, fasteners and building materials from Deira, Dubai. A buyer sourcing hardware for a fit-out might need a particular finish, size and quantity. Before asking the sales team for a price, they need to identify the right part."],
    ["From a category to a part", "We organised the WordPress catalogue around the product families that SMB supplies. Product cards lead to individual WooCommerce pages. For example, a buyer looking for a slatwall hook can open the SAIF chrome hook, check its photograph and read the specification table. A downloadable catalogue gives buyers another way to review the range."],
    ["A quote request on the product page", "The next step is a conversation with SMB. We put WhatsApp and email options alongside the product details. The email draft includes the product name and prompts the buyer to add the SKU and quantity. That gives the sales team a specific item to quote and lets buyers use the channel they prefer."],
  ],
  "al-aiman-sanitary": [
    ["The brief", "Al Aiman Sanitary sells bathroom fixtures and plumbing supplies in Godhra. Someone choosing a washbasin wants to see its shape and finish. Someone sourcing fittings may already know the category they need. Our work spans product reels and the website that will house the range."],
    ["Products on screen", "We create short reels around the products. A fitting that looks small in a catalogue can take up the full frame on a phone. In the website design, the basin and tap appear together, giving visitors a sense of how the two pieces work as a pair."],
    ["Website in progress", "The catalogue is being organised around sanitaryware, taps and pipe fittings. The design gives visitors a route to browse the range and another to request a quote. The image here shows the website while it is in development. The reels work is ongoing."],
  ],
  "godhra-jamaat": [
    ["A recurring task", "Members need to check the current miqaat from a phone, sometimes just before an event. Administrators also need a way to manage events. The two groups use the same website for different tasks."],
    ["A short member journey", "The member view begins with the familiar ITS ID. The administration link sits apart from the main form, leaving members with one field and one action. The layout keeps that choice clear even on a small screen."],
    ["Between events", "The portal also needs to make sense when nothing is scheduled. A clear message tells members when there is no ongoing miqaat. The preview shows the public sign-in screen so people can see the entry experience while member information stays private."],
  ],
  "saifee-homeopathy": [
    ["The follow-up visit", "A consultation generates several kinds of information. At the next visit, a practitioner may need to look back at earlier notes, symptoms and prescriptions together. We designed the tracker around this recurring task."],
    ["Organising the record", "The React web application gives practitioners a dashboard for recording consultations. Keeping the history together gives a follow-up visit a starting point and makes it possible to review how entries change over time."],
    ["What the preview shows", "The public screen has a single sign-in panel for authorised users. We have kept the dashboard and patient records out of the portfolio. The project is an example of designing a focused application for a team with a specific daily workflow."],
  ],
  "digital-bareeq": [
    ["A visitor’s first question", "A prospective client arriving from a campaign needs to understand what the agency does before deciding whether to make contact. Others already know the agency and want to get in touch immediately."],
    ["Writing for both audiences", "We put the marketing offer at the top of the page and paired it with links to services and previous work. The contact action stays in the main navigation for visitors who are ready to discuss a brief."],
    ["Visual direction", "The Next.js build pairs a dark background with large white type and orange actions. A compact navigation bar leaves room for the opening message. Supporting pages let the agency explain individual services without putting every detail on the homepage."],
  ],
} satisfies Record<string, [string, string][]>;
