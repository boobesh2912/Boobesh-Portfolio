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
  {
    name: "Tanushree B",
    role: "Learned WordPress with Boobesh",
    text: "I started with 0% knowledge in this domain, but by the end, I was able to confidently build a full-fledged website using WordPress and understand the basics of SEO. Huge thanks to the GARI TECH team for providing such a valuable learning opportunity. You truly lived up to your motto, \u201cLet\u2019s grow together.\u201d",
    stars: true,
  },
  {
    name: "Swetha S",
    role: "Learned WordPress with Boobesh",
    text: "The sessions were clear and practical, and I finally understood how to make a website on my own without using those codes. I used to feel confused sometimes when using code, but now I feel confident to try real projects. Thank you to the team for such a nice experience.",
    stars: true,
  },
  {
    name: "Kevin G P",
    role: "Learned WordPress with Boobesh",
    text: "Excellent and detailed explanation.",
    stars: true,
  },
];
