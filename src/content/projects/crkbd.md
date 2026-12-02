---
id: "crkbd"
slug: "crkbd"
number: "04"
title: "CRKBD / Custom Split Keyboard"
category: "Hardware & Embedded"
shortDescription: "A hand-soldered, column-staggered split mechanical keyboard built on RP2040 microcontrollers and custom QMK firmware."
description: "An exploration into physical computing, ergonomics, and embedded firmware. Features dual Raspberry Pi RP2040 microcontrollers communicating over TRRS serial, low-profile mechanical switches, OLED display telemetry, and a custom 3D-printed enclosure."
featured: true
year: "2024"
role: "Hardware Design, Soldering & Firmware"
status: "completed"
technologies:
  - "RP2040"
  - "QMK"
  - "Electronics & Soldering"
  - "3D Printing"
  - "Embedded Systems"
images:
  - src: "/projects/crkbd/keyboard-schematic.svg"
    alt: "CRKBD Split Keyboard Matrix Schematic and RP2040 Pinout"
    caption: "Matrix scanning diode layout and microcontroller pin mapping."
  - src: "/projects/crkbd/assembly.svg"
    alt: "Hand-wiring and 3D Printed Case Cross-Section"
    caption: "Layered CAD model of enclosure, plate, and TRRS interconnect."
links:
  github: "https://github.com/gowtz/crkbd-qmk-config"
caseStudy:
  problem: "Traditional staggered keyboards cause unnatural wrist pronation and ulnar deviation, leading to repetitive strain during extended coding sessions. Pre-built ergonomic keyboards are bulky and lack customizability."
  idea: "Build an ultra-compact split ergonomic keyboard (Corne / CRKBD form factor) with 42 keys, custom per-layer keymaps, OLED status readouts, and an optimized 3D-printed case."
  built: "A complete split hardware build featuring dual RP2040 controller boards, surface-mount diodes, hotswap switch sockets, TRRS audio jack serial bridge, custom C-based QMK firmware with tap-dance and leader-key macros, and custom 3D-printed low-profile chassis."
  architecture: |
    • Matrix: 3x6 column-staggered key matrix per side + 3 thumb keys.
    • Processing: Dual RP2040 microcontrollers running QMK with duplex UART communication.
    • Telemetry: 128x32 I2C OLED displays showing active layer, WPM, and modifier locks.
    • Fabrication: FDM 3D printing in Matte Black PLA with brass heat-set threaded inserts.
  challenges:
    - "Surface-mount soldering 42 microscopic SMD 1N4148 diodes and Kailh hotswap sockets with precise heat control."
    - "Configuring QMK split communication protocols over TRRS without line capacitance noise."
    - "Designing custom layer keymaps that pack a full keyboard layout into just 42 keys using tap-hold dual-function keys."
  results: "A daily-driver custom hardware instrument delivering superior typing ergonomics, ultra-low latency, and complete control over keystroke firmware."
---
