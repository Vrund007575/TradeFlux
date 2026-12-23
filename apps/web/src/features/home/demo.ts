export const shipments = [
  {
    order: "TF-2847",
    origin: "Shanghai",
    destination: "Rotterdam",
    mode: "Ocean",
    status: "In transit",
    invoice: "$24,800",
  },
  {
    order: "TF-2846",
    origin: "New York",
    destination: "Rotterdam",
    mode: "Air",
    status: "Delivered",
    invoice: "$8,160",
  },
  {
    order: "TF-2845",
    origin: "Santos",
    destination: "Singapore",
    mode: "Ocean",
    status: "In transit",
    invoice: "$18,600",
  },
] as const;
