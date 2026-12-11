export const bloodPressureMonitorModels = [
  {
    model: "YP7101",
    detail: "Black front panel with light digits",
    image: "/products/blood-pressure/yp7101.webp",
    frontImage: "/products/blood-pressure/yp7101-front.webp",
    sideImage: "/products/blood-pressure/yp7101-side.webp",
  },
  {
    model: "YP7201",
    detail: "White front panel with a gray display",
    image: "/products/blood-pressure/yp7201.webp",
    frontImage: "/products/blood-pressure/yp7201-front.webp",
    sideImage: "/products/blood-pressure/yp7201-side.webp",
  },
  {
    model: "YP7202",
    detail: "White front panel shown with its display lit",
    image: "/products/blood-pressure/yp7202.webp",
    frontImage: "/products/blood-pressure/yp7202-front.webp",
    sideImage: "/products/blood-pressure/yp7202-side.webp",
  },
];

export function getBloodPressureMonitorDetailHref(model: string) {
  return `/products/blood-pressure-monitor/${model.toLowerCase()}`;
}
