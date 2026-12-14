import SpecialtyPage, { specialtyMetadata } from "@/components/SpecialtyPage";

export const metadata = specialtyMetadata("reels");

export default function ReelsPage() {
  return <SpecialtyPage
    topic="reels"
    name="Product reels in Godhra"
    intro="NDD Studio plans and edits Instagram Reels for showrooms and retail brands in Godhra, Gujarat. We use close-ups, demonstrations and short captions to help shoppers choose a product and ask about it."
    example="We create product reels for Al Aiman Sanitary. The preview shows its website in progress, where shoppers will be able to explore the range after watching a reel."
    stepsTitle="A showroom reel, shot by shot"
    steps={[
      ["Open with a question", "For a bathroom showroom, start with a choice a customer already faces. Will a tall tap suit a countertop basin? Open on the two pieces together so the viewer can judge their proportions."],
      ["Show the detail", "Cut to the finish, the handle and the clearance above the basin. Keep the product name on screen long enough to save. We check model names and any technical claims with your team."],
      ["Give one next step", "Finish with a specific invitation, such as sending the model name for availability. If a catalogue page is ready, use that same name in the caption and link to it from your profile or a Story."],
    ]}
    questions={[
      ["Can you edit footage from our phone?", "Send a few unedited vertical clips first. We check framing, lighting and detail, then suggest any missing shots before planning an edit. For filming at your showroom, share your location and dates so we can confirm availability."],
      ["How many reels should we start with?", "A useful first series answers three different questions. Show one product in use, compare two finishes and explain how to choose the right size. Pick the next topic from the replies and enquiries you receive."],
      ["Do we need a website first?", "No. A direct message or WhatsApp enquiry can be the next step. When a catalogue is available, we can connect each product story to a specific page."],
      ["How do you price a batch?", "We look at how many products need coverage, whether footage already exists, the number of edits and language versions, and any filming required. We confirm the scope before production."],
    ]}
    brief="Share your Instagram profile, a product photo or clip, your showroom location and one question customers often ask. Tell us whether you want more visits, direct messages or catalogue enquiries."
    action="Plan my product reels"
  />;
}
