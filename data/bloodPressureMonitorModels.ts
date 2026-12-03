export const bloodPressureMonitorModels = [
  { model: "YP7101", detail: "Black front panel", image: "/products/blood-pressure/yp7101.webp" },
  { model: "YP7201", detail: "White front panel", image: "/products/blood-pressure/yp7201.webp" },
  { model: "YP7202", detail: "White front panel with illuminated screen shown", image: "/products/blood-pressure/yp7202.webp" },
];

export function getBloodPressureMonitorDetailHref(model: string) {
  return `/products/blood-pressure-monitor/${model.toLowerCase()}`;
}
