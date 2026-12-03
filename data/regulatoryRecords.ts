export const regulatoryMilestones = [
  {
    date: "2024-06-01",
    month: "June 2024",
    title: "China registration for fingertip pulse oximeters",
    scope: "Class II registration issued by the Guangdong Medical Products Administration.",
    number: "粤械注准20242070721",
    anchor: "china-documentation",
  },
  {
    date: "2024-10-25",
    month: "October 2024",
    title: "U.S. FDA 510(k) decision for pulse oximeters",
    scope: "The substantial equivalence decision letter lists 24 pulse oximeter models.",
    number: "K240092",
    anchor: "fda-documentation",
  },
  {
    date: "2025-04-08",
    month: "April 2025",
    title: "China registration for handheld pulse oximeters",
    scope: "The Class II registration certificate lists YH01 and YH02.",
    number: "粤械注准20252070501",
    anchor: "china-handheld-documentation",
  },
  {
    date: "2026-03-04",
    month: "March 2026",
    title: "ISO 13485:2016 quality system certificate",
    scope: "SGS United Kingdom Ltd certificate, Issue 2, for the design, manufacture and distribution of oximeters and upper-arm blood pressure monitors.",
    number: "CN25/00008755",
    anchor: "iso-13485",
  },
  {
    date: "2026-04-02",
    month: "April 2026",
    title: "EU MDR quality management system certificate",
    scope: "SGS Fimko Oy certificate under Annex IX (I and III). Device scope is listed in the certificate attachment.",
    number: "FI26/1008021",
    anchor: "eu-mdr-documentation",
  },
  {
    date: "2026-07-24",
    month: "July 2026",
    title: "China registration for upper-arm blood pressure monitors",
    scope: "The Class II registration certificate lists YP7101, YP7201 and YP7202.",
    number: "粤械注准20262070786",
    anchor: "china-blood-pressure-documentation",
  },
];

export const fdaK240092ModelNames = new Set([
  "YM101", "YM102", "YM103", "YM104", "YM201", "YM301", "YM202", "YM302",
  "YM111", "YM112", "YM113", "YM114", "YM211", "YM212", "YM314", "YM601",
  "YM602", "YM401", "YM402", "YM403", "YM501", "YM502", "YM503", "YM504",
]);

const fingertipModelsInChinaAndEu = new Set([...fdaK240092ModelNames, "YM603"]);
const upperArmModelsInChinaAndEu = new Set(["YP7101", "YP7201", "YP7202"]);

export function getModelRegulatoryRecords(model: string) {
  const anchors = new Set<string>();
  if (fdaK240092ModelNames.has(model)) anchors.add("fda-documentation");
  if (fingertipModelsInChinaAndEu.has(model)) {
    anchors.add("china-documentation");
    anchors.add("eu-mdr-documentation");
  }
  if (upperArmModelsInChinaAndEu.has(model)) {
    anchors.add("china-blood-pressure-documentation");
    anchors.add("eu-mdr-documentation");
  }
  return regulatoryMilestones.filter(({ anchor }) => anchors.has(anchor));
}
