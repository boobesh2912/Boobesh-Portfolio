/*
  Testimonials that are not Google reviews. They sit in the same scrolling row
  as the Google reviews but are labelled for what they are, with no star row.
*/
export type Testimonial = { name: string; role: string; text: string; href?: string; stars?: boolean };

export const testimonials: Testimonial[] = [
  {
    name: "Radhakrishnan Selvaraj (RK)",
    role: "Founder, Proof",
    text: "Boobesh managed our content across LinkedIn and X, and the content he created for our LinkedIn page drove real engagement. He’s genuinely good with ideas.",
    href: "/work/proof-social",
  },
  {
    name: "Pooja Sri S",
    role: "Psychologist, Essential Counselling Center website",
    text: "I had a fantastic experience working with my website builder. From the beginning, he was incredibly patient and took the time to listen to all my ideas and questions. He made sure he fully understood what I wanted and translated that vision into a beautifully designed, functional website. His attention to detail and willingness to make adjustments until everything was just right truly stood out. I highly recommend his services to anyone looking for a professional and thoughtful website builder.",
    href: "https://essentialcounselling.in/",
    stars: true,
  },
];
