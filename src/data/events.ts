import { buildEvents } from "./event-model";

export const websiteEvents = buildEvents(
  import.meta.glob("../content/event-list/*.json", {
    eager: true,
    import: "default",
  }),
);
