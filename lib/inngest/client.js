import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "mentai",
  name: "Mentai",
  credentials: {
    gemini: {
      apiKey: process.env.GEMINI_API_KEY,
    },
  },
});
