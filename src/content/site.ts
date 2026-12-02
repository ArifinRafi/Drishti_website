/**
 * All website copy lives here. Every product claim comes from the approved
 * product description. Do not add features, numbers or claims that are not in it.
 */

export const CTA_LABEL = "Book a live demo";

/** The product film on YouTube. It must be Public or Unlisted, with embedding allowed. */
export const film = {
  youtubeId: "NOlHy-fdYj4",
  url: "https://youtu.be/NOlHy-fdYj4",
  title: "Drishti 1.0 in one minute",
  duration: "1 min",
  poster: "/media/film-poster.webp",
};

export const nav = [
  { href: "#how", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#inside", label: "Inside the box" },
  { href: "#dashboard", label: "Dashboard" },
];

export const steps = [
  {
    id: "connect",
    name: "Connect",
    text: "The box joins your existing IP cameras (RTSP) over the local network.",
  },
  {
    id: "detect",
    name: "Detect",
    text: "On-device AI checks every camera several times a second: 7–10 AI checks per second, per camera.",
  },
  {
    id: "act",
    name: "Act",
    text: "Instant alerts with sound and on-screen banners, a snapshot of every event, searchable history and reports.",
  },
] as const;

export type AlertTone = "red" | "orange" | "amber" | "accent";

export type Feature = {
  id: string;
  short: string;
  title: string;
  lead: string;
  points: string[];
  alert: { tone: AlertTone; label: string };
  extra?: { label: string; items: string[] };
};

export const features: Feature[] = [
  {
    id: "fire",
    short: "Fire & smoke",
    title: "Fire & smoke detection",
    lead: "Detects flames and smoke early, about 3 checks per second.",
    points: [
      "A motion filter and a multi-frame confirmation step reduce false alarms from headlights, tail lights, reflections and flicker.",
      "Shows an orange alarm banner with a sound and saves a snapshot.",
    ],
    alert: { tone: "orange", label: "Fire detected" },
  },
  {
    id: "zones",
    short: "Restricted areas",
    title: "Restricted area & intrusion alerts",
    lead: "Draw a restricted zone on any camera. Get an alert when a person or vehicle enters it, and another when they leave.",
    points: [
      "No-parking zones: alert when a vehicle stops inside the zone.",
      "Reserved parking slots: alert when a vehicle that isn't allowed parks there. It also shows when the slot is free.",
      "Waiting time, grace period and repeat reminders are adjustable.",
    ],
    alert: { tone: "amber", label: "Zone entered" },
  },
  {
    id: "crowd",
    short: "Crowd monitoring",
    title: "Crowd monitoring",
    lead: "Counts the people inside a zone, or across the whole camera view.",
    points: [
      "Raises a “Crowd limit exceeded” alert when the count stays above the limit, then a “cleared” event when it drops back.",
      "Records average and peak crowd counts per minute for reports.",
    ],
    alert: { tone: "red", label: "Crowd limit exceeded" },
  },
  {
    id: "anpr",
    short: "Number plates",
    title: "Number plate recognition for Bangladeshi plates",
    lead: "Reads Bengali number plates and shows them in English, in full form, in Bengali, or both.",
    points: [
      "Covers all 64 districts plus the metro areas.",
      "Combines several reads of each plate for a reliable result.",
    ],
    alert: { tone: "accent", label: "Plate read" },
  },
  {
    id: "vehicles",
    short: "Vehicle counting",
    title: "Vehicle detection & entry/exit counting",
    lead: "Detects cars, motorbikes, buses, trucks and bicycles.",
    points: [
      "Counts entries and exits across a gate line and shows how many vehicles are inside right now.",
      "Links each vehicle to its plate and records each visit, from entry to exit, with how long it stayed.",
    ],
    alert: { tone: "accent", label: "Entry / exit counted" },
    extra: { label: "Detects", items: ["Cars", "Motorbikes", "Buses", "Trucks", "Bicycles"] },
  },
  {
    id: "access",
    short: "Access control",
    title: "Vehicle access control",
    lead: "Keeps a register of approved and blocked vehicles, with CSV import and export.",
    points: [
      "Block-list mode: alert when a blocked vehicle arrives.",
      "Approved-only mode: alert when any vehicle that isn't approved enters.",
    ],
    alert: { tone: "red", label: "Vehicle not allowed" },
  },
  {
    id: "faces",
    short: "Face recognition",
    title: "Face recognition & face filter",
    lead: "Enrol approved and restricted people from photos or a camera.",
    points: [
      "Recognises them live and logs one event per visit.",
      "Groups unknown faces automatically.",
      "Filter ON: only approved people are allowed. Anyone else raises an alarm.",
    ],
    alert: { tone: "red", label: "Face filter alarm" },
  },
  {
    id: "covered",
    short: "Covered faces",
    title: "Covered‑face alert", // non-breaking hyphen keeps it on one word
    lead: "Raises an alert when a person's face is covered.",
    points: ["Each AI feature, including this one, can be switched on per camera."],
    alert: { tone: "amber", label: "Covered face" },
    extra: { label: "Covered by", items: ["Mask", "Scarf", "Helmet", "Balaclava", "Hand"] },
  },
];

/** Hardware specs. AI performance, GPU, CPU and RAM figures are the AI module's published specs. */
export const hardware = [
  { id: "ai", term: "AI performance", value: "Up to 67 TOPS, on the box" },
  { id: "gpu", term: "GPU", value: "1024-core GPU with 32 Tensor Cores" },
  { id: "cpu", term: "CPU", value: "6-core 64-bit Arm CPU, up to 1.7 GHz" },
  { id: "ram", term: "RAM", value: "8 GB LPDDR5" },
  { id: "storage", term: "Storage", value: "256 GB NVMe SSD for events, snapshots and the database" },
  { id: "cameras", term: "Cameras", value: "Up to 8 IP camera streams per box" },
  { id: "network", term: "Network", value: "Gigabit Ethernet to the site's camera network" },
  { id: "cooling", term: "Cooling", value: "Additional cooling fan for 24/7 operation" },
  { id: "power", term: "Included", value: "Power supply and cable" },
] as const;

export const dashboardViews = [
  {
    id: "grid",
    tab: "Live grid",
    img: "/media/dash-grid.webp",
    alt: "Drishti live view: a 2×2 grid of four cameras with AI boxes and zones drawn on the video, and a live events list on the right",
    title: "Live view",
    text: "1×1 or 2×2 camera grid with AI boxes and zones drawn on the video, zone status pills, per-camera AI rate, and pause/restart.",
  },
  {
    id: "fire",
    tab: "Fire alert",
    img: "/media/dash-fire.webp",
    alt: "A fire detected banner across the top of the live view, a basement camera showing a boxed fire, and a list of fire detected events on the right",
    title: "Alerts and the live event feed",
    text: "Red, orange and amber alert banners with alert sounds, and a live event feed with filters. Every event keeps a snapshot.",
  },
  {
    id: "crowd",
    tab: "Crowd limit",
    img: "/media/dash-crowd.webp",
    alt: "A people limit crossed banner over an entrance camera, everyone boxed inside a red zone, and a panel showing a count of 27 against a limit of 20",
    title: "Crowd monitoring",
    text: "The live count against your limit, a “Crowd limit exceeded” alert when it stays above it, and a “cleared” event when it drops back.",
  },
  {
    id: "faces",
    tab: "Faces",
    img: "/media/dash-faces.webp",
    alt: "A gate camera with people boxed as they walk in, and a list of unknown person events, each with a face snapshot",
    title: "Faces at the gate",
    text: "Recognises enrolled people live and logs one event per visit. Unknown faces are saved and grouped automatically.",
  },
];

export const modules = [
  { name: "Events", text: "Search all stored events by date, camera, type or plate (English or Bengali). Each event opens its snapshot and can be exported to CSV." },
  { name: "Reports", text: "Any period and camera. Charts for traffic per hour/day, alerts by type and crowd over time. Tables for visits, top vehicles, unregistered vehicles, parking zones, alerts, people, crowd and cameras. Export as CSV, Excel (with charts) or PDF." },
  { name: "Cameras", text: "Add up to 8 camera streams (RTSP stream, video file or webcam), test the connection, and pick which AI features run on which camera." },
  { name: "Zone editor", text: "Draw gate lines, restricted areas, no-parking zones, reserved slots and crowd areas on a live frame." },
  { name: "Vehicles and Faces registers", text: "Add, edit, remove, import and export." },
  { name: "Settings", text: "Sensitivity, alert timing and sounds for every feature." },
  { name: "Data & storage", text: "Automatic retention: events 90 days, snapshots 30 days, up to 120 days. Reminders are sent before anything is deleted. One-click backup download." },
  { name: "Users & security", text: "Login with roles (viewer, operator, admin), lock-out after failed logins, and an audit log of every change. Camera passwords are never shown in the browser." },
  { name: "Health monitoring", text: "Box load, CPU, memory, temperature, disk, and each camera's online status, recorded every minute." },
];

export const siteUses = [
  {
    id: "garage",
    label: "Garages",
    siteType: "Garage",
    img: "/media/fire.webp", w: 1280, h: 543, focus: "0% 90%",
    alt: "A basement garage camera with a small fire boxed and labelled",
    text: "Catch fire and smoke early, read every plate at the entrance, and see how many vehicles are inside right now.",
    features: ["fire", "anpr", "vehicles", "zones"],
  },
  {
    id: "parking",
    label: "Parking areas",
    siteType: "Parking area",
    img: "/media/vehicles-poster.webp", w: 1280, h: 542, focus: "55% 60%",
    alt: "A car boxed as it crosses a gate line into a parking area",
    text: "Get an alert when a vehicle stops in a no-parking zone or takes a reserved slot, and see when a slot is free.",
    features: ["zones", "vehicles", "anpr", "access"],
  },
  {
    id: "gate",
    label: "Gates",
    siteType: "Gate",
    img: "/media/gate.webp", w: 1280, h: 543, focus: "45% 50%",
    alt: "A gate camera with zone lines; a person and a cyclist are boxed as they come through",
    text: "Read plates, check each vehicle against your approved and blocked lists, and recognise the people who come through.",
    features: ["anpr", "access", "faces", "covered"],
  },
  {
    id: "building",
    label: "Buildings",
    siteType: "Building",
    img: "/media/crowd-limit.webp", w: 1280, h: 577, focus: "40% 70%",
    alt: "A crowded building entrance with everyone boxed and a people limit crossed banner",
    text: "Watch restricted areas, count people against a limit, and flag covered faces at the entrance.",
    features: ["zones", "crowd", "covered", "fire"],
  },
];

export const benefits = [
  { title: "Private by design", text: "Everything runs on site, so no video goes to the cloud." },
  { title: "Works with your cameras", text: "Plugs into existing IP cameras. No new cameras needed." },
  { title: "Evidence with every alert", text: "Instant alerts, each one backed by a snapshot of the event." },
  { title: "Built for Bangladesh", text: "Reads Bengali number plates and gives English output." },
  { title: "One dashboard", text: "Live view, alerts, history and reports in one place." },
];

export const comingSoon = [
  "Telegram alerts sent straight to phones",
  "Camera tampering alerts (camera covered, moved, blurred or disconnected)",
  "Cloud dashboard for many sites",
];

export const siteTypes = ["Garage", "Parking area", "Gate", "Building", "Other"];
