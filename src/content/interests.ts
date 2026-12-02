import { Interest } from "./types";

export const interests: Interest[] = [
  {
    id: "ai",
    number: "01",
    title: "Artificial Intelligence",
    subtitle: "Local LLMs, autonomous agents, and intelligence at the edge",
    description:
      "Fascinated by how artificial intelligence is rewriting the developer toolkit. I focus on practical execution: running open weights locally, engineering agentic loops that reason and call tools, and uncovering how smaller models can solve real-world problems with deterministic reliability.",
    details: [
      "Running local inference with Ollama and quantized open weights",
      "Building tool-calling agent systems and deterministic workflows",
      "Investigating prompt optimization, context pruning, and vector search",
    ],
    tags: ["Local LLMs", "AI Agents", "Ollama", "Tool Calling", "Inference Optimization"],
    image: {
      src: "/interests/ai-chapter.svg",
      alt: "Artificial Intelligence Schematic and Agent Flow",
    },
  },
  {
    id: "hardware",
    number: "02",
    title: "Hardware & Fabrication",
    subtitle: "Microcontrollers, custom split keyboards, and physical electronics",
    description:
      "Software feels incomplete without touching the physical plane. From designing circuit schematics and hand-soldering diodes on column-staggered split keyboards to programming RP2040 microcontrollers with custom QMK firmware and 3D-printing enclosures, I enjoy understanding every millimeter of the hardware stack.",
    details: [
      "Custom split mechanical keyboards (Corne / CRKBD 42-key layout)",
      "RP2040 & ARM microcontroller firmware programming via QMK",
      "Precision soldering, SMD components, and circuit troubleshooting",
      "FDM 3D printing and iterative parametric CAD design",
    ],
    tags: ["RP2040", "QMK", "Electronics", "Soldering", "3D Printing", "Ergonomics"],
    image: {
      src: "/interests/hardware-chapter.svg",
      alt: "Hardware Engineering, Circuit Diagram and Key Matrix",
    },
  },
  {
    id: "racing",
    number: "03",
    title: "Sim Racing & Motorsport",
    subtitle: "Telemetry data, vehicle dynamics, and the pursuit of the racing line",
    description:
      "Motorsport is engineering pushed to the absolute edge. I'm deeply passionate about sim racing, vehicle dynamics, and telemetry analysis—studying tire slip angles, braking thresholds, and apex precision—with the ultimate long-term ambition of transitioning onto real-world tarmac.",
    details: [
      "Sim racing telemetry analysis and driving line optimization",
      "Studying vehicle dynamics, weight transfer, and chassis setup",
      "Pursuing high-precision inputs and competitive racing craft",
    ],
    tags: ["Sim Racing", "Vehicle Dynamics", "Telemetry", "Motorsport", "Track Driving"],
    image: {
      src: "/interests/racing-chapter.svg",
      alt: "Motorsport Telemetry, Track Curvature and Apex Dynamics",
    },
  },
];
