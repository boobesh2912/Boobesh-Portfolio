/*
  Testimonials that are not Google reviews. They sit in the same scrolling row
  as the Google reviews but are labelled for what they are, with no star row.
*/
export type Testimonial = { name: string; role: string; text: string; href?: string };

export const testimonials: Testimonial[] = [
  {
    name: "Radhakrishnan Selvaraj (RK)",
    role: "Founder, Proof",
    text: "Boobesh managed our content across LinkedIn and X, and the content he created for our LinkedIn page drove real engagement. He’s genuinely good with ideas.",
    href: "/work/proof-social",
  },
];
