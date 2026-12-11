export const spo2ModulesCategory = "SpO₂ Modules";

export const spo2Modules = [
  {
    id: "value-spo2-module",
    model: "XM01",
    name: "Standard SpO₂ Module",
    previousTitle: "Value SpO₂ Module",
    useCase: "Add SpO₂ and pulse rate to an OEM device with an optical probe.",
  },
  {
    id: "bluetooth-spo2-module",
    model: "XM02",
    name: "Bluetooth SpO₂ Module",
    previousTitle: "Bluetooth SpO₂ Module",
    useCase: "Send SpO₂ readings wirelessly to a Bluetooth-enabled host.",
  },
  {
    id: "high-performance-spo2-module",
    model: "XM03",
    name: "Advanced SpO₂ Module",
    previousTitle: "High-Performance SpO₂ Module",
    useCase: "For projects that need to evaluate signal performance under motion or low perfusion.",
  },
  {
    id: "wearable-spo2-module",
    model: "XM04",
    name: "SpO₂ Module for Wearables",
    previousTitle: "Wearable SpO₂ Module",
    useCase: "For wearable designs with specific sensor placement, space and power requirements.",
  },
].map((module) => ({
  ...module,
  title: `${module.model} ${module.name}`,
}));
