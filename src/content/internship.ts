/*
  Settings for the /internship sales page. Change a value here, not in the page.
*/

// The Razorpay payment page. Every button on /internship opens this.
export const RAZORPAY_PAGE_LINK = "https://rzp.io/rzp/l8FoEtW6";

// How many internships the page claims. Both places on the page read this one value.
export const INTERNSHIPS = "15+";

// FAQ "Is it recorded?" answer. Set to null to hide the question.
export const RECORDED_ANSWER: string | null =
  "No. It's a live 2-hour workshop, so you get the most by being there on 18 December.";

export const BATCH = {
  date: "18 December 2026",
  time: "6:00 PM IST",
  seats: 25,
  price: 299,
  minBookings: 10,
  bonusSeats: 10,
  bonusBy: "20 December",
  cancelDeadline: "13 December",
  startISO: "2026-12-18T18:00:00+05:30",
  endISO: "2026-12-18T20:00:00+05:30",
};
