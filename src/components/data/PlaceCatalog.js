const images = import.meta.glob("../../assets/{discover,activity,gallery}/*PageMain*.jpg", {
  eager: true,
  import: "default",
});

const groups = [
  {
    title: "Utforska", path: "/utforska", imagePrefix: "discover",
    description: "Upptäck platser, natur och vardagsliv i Holmsund.",
    intro: "Du kan utforska flera fascinerande platser här nere. Oavsett om du föredrar att vandra längs kusten, upptäcka lokala butiker och marknader, eller besöka historiska sevärdheter, finns det många spännande möjligheter att utforska.",
    items: [
      ["Bränteberget", "/branteberget"], ["Kajutan", "/kajutan"],
      ["Ljumviken", "/ljumviken"], ["Revet", "/revet"],
      ["Storsjöskolan", "/storsjoskolan"], ["Solbackakyrkan", "/solbackakyrkan"],
      ["Lövösundet", "/lovosundet"], ["Kasaviken", "/kasaviken"],
    ],
  },
  {
    title: "Aktiviteter", path: "/aktiviteter", imagePrefix: "activity",
    description: "Hitta rörelse, friluftsliv och lokala föreningar.",
    intro: "Du kan välja bland flera spännande aktiviteter här nere. Oavsett om du föredrar att förbättra din golfsving, spela en omgång fotboll, ta en löptur längs vattnet, simma några längder, eller åka skidor i vackra omgivningar, finns det något som passar alla träningsnivåer och intressen.",
    items: [
      ["Sandviks Idrottsklubb", "/sandviks-idrottsklubb"], ["Elljusspåret", "/elljussparet"],
      ["Umeå Golfklubb", "/umea-golfklubb"], ["Storsjöhallen", "/storsjohallen"],
      ["Omberget", "/omberget"], ["Djupvik", "/djupvik"],
      ["Holmsunds Tennisklubb", "/holmsunds-tennisklubb"], ["Västerlångslädan", "/vasterlangsladan"],
    ],
  },
  {
    title: "Galleri", path: "/galleri", imagePrefix: "gallery",
    description: "Se Holmsund genom bilder av platser och historia.",
    intro: "Galleriet innehåller en mängd sevärda platser och intressanta punkter, från historiska byggnader till natursköna områden. Det finns mycket att upptäcka och utforska i denna samling av fascinerande platser.",
    items: [
      ["Österfjärden", "/osterfjarden"], ["Storsjöparken", "/storsjoparken"],
      ["Sikskärsvaken", "/sikskarsvaken"], ["Holmsunds kyrka", "/holmsunds-kyrka"],
      ["Holmsundsbanan", "/holmsundsbanan"], ["Holmen", "/holmen"],
      ["Skärgårdsskolan", "/skargardsskolan"], ["Holmsund hamn", "/holmsund-hamn"],
    ],
  },
];

export const categories = groups.map(({ imagePrefix, items, ...group }) => ({
  ...group,
  image: images[`../../assets/${imagePrefix}/${imagePrefix}PageMain1.jpg`],
  items: items.map(([title, path], index) => ({
    title, path,
    image: images[`../../assets/${imagePrefix}/${imagePrefix}PageMain${index + 1}.jpg`],
  })),
}));

export function findPlace(path) {
  for (const category of categories) {
    const item = category.items.find((entry) => entry.path === path);
    if (item) return { ...item, category };
  }
  return null;
}

export const utilityPages = [
  { title: "Väder", path: "/vader" },
  { title: "Kartor", path: "/kartor" },
];
