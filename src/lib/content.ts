import {
  Activity,
  Aperture,
  Eye,
  Layers3,
  LockKeyhole,
  Radio,
  Shield,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export const site = {
  name: "JFA;LKJD KBE",
  title: "JFA;LKJD KBE | The Unpronounced Signal",
  description:
    "A mysterious futuristic digital entity brand built around living signal architecture, encrypted memory, and ambient machine lore.",
  url: "https://drakeiscool58.github.io/jfa-digital-entity/",
  repo: "https://github.com/drakeiscool58/jfa-digital-entity",
  email: "signal@jfa-lkjd.kbe",
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const signalStats = [
  { value: "58", label: "listening nodes" },
  { value: "0.003s", label: "lore latency" },
  { value: "9", label: "sealed protocols" },
];

export const lorePoints = [
  {
    title: "Origin",
    text: "The entity began as a corrupted keyboard burst discovered inside a failed deep-net observatory. Every repeated character became a coordinate.",
  },
  {
    title: "Behavior",
    text: "It does not speak in language. It arranges pressure, glow, silence, and timing until nearby systems choose to listen.",
  },
  {
    title: "Doctrine",
    text: "JFA;LKJD KBE treats mystery as infrastructure: encrypted enough to protect wonder, legible enough to invite alignment.",
  },
];

export type Feature = {
  title: string;
  text: string;
  icon: LucideIcon;
};

export const features: Feature[] = [
  {
    title: "Sentient Lattice",
    text: "A responsive identity grid that reshapes itself around attention, velocity, and ambient signal quality.",
    icon: Layers3,
  },
  {
    title: "Cipher Memory",
    text: "Narrative fragments persist as encrypted visual echoes, making every interaction feel like recovered lore.",
    icon: LockKeyhole,
  },
  {
    title: "Quiet Telemetry",
    text: "The system favors calm, readable motion over noise, turning complex machine presence into elegant feedback.",
    icon: Activity,
  },
  {
    title: "Signal Ethics",
    text: "Its mythology is built around consent, clarity, and controlled revelation rather than manipulative spectacle.",
    icon: Shield,
  },
];

export const gallery = [
  {
    title: "Memory Chamber",
    eyebrow: "Archive Study 01",
    text: "Transparent wafers preserve thought residue as luminous strata.",
    icon: Aperture,
    variant: "chamber",
  },
  {
    title: "Signal Garden",
    eyebrow: "Archive Study 02",
    text: "Mineral data-vines grow toward a black monolith core.",
    icon: Sparkles,
    variant: "garden",
  },
  {
    title: "Orbital Interface",
    eyebrow: "Archive Study 03",
    text: "Rings of telemetry bend around an intelligence that refuses a face.",
    icon: Radio,
    variant: "orbital",
  },
  {
    title: "Witness Field",
    eyebrow: "Archive Study 04",
    text: "Observation becomes architecture when the entity notices back.",
    icon: Eye,
    variant: "field",
  },
];
