import React, {
  useState,
  useMemo,
  useEffect,
  useCallback,
  createContext,
  useContext,
  useRef,
} from "react";
import {
  Beer,
  UtensilsCrossed,
  ShoppingCart,
  Plus,
  Minus,
  X,
  Check,
  Search,
  ArrowRight,
  CreditCard,
  Smartphone,
  Loader,
  Waves,
  Wine,
  GlassWater,
  ChefHat,
  Clock,
  CheckCircle2,
  Bell,
  Trash2,
  Lock,
  LogOut,
  Delete,
} from "lucide-react";

// ============ DATA ============
const BIEREN = [
  {
    id: "b1",
    naam: "Heineken",
    stijl: "Pils",
    land: "NL",
    alcohol: 5.0,
    prijs: 3.2,
    categorie: "drinken",
  },
  {
    id: "b2",
    naam: "Amstel",
    stijl: "Pils",
    land: "NL",
    alcohol: 5.0,
    prijs: 3.2,
    categorie: "drinken",
  },
  {
    id: "b3",
    naam: "Grolsch",
    stijl: "Pils",
    land: "NL",
    alcohol: 5.0,
    prijs: 3.2,
    categorie: "drinken",
  },
  {
    id: "b4",
    naam: "Brand",
    stijl: "Pils",
    land: "NL",
    alcohol: 5.0,
    prijs: 3.4,
    categorie: "drinken",
  },
  {
    id: "b5",
    naam: "Jupiler",
    stijl: "Pils",
    land: "BE",
    alcohol: 5.2,
    prijs: 3.4,
    categorie: "drinken",
  },
  {
    id: "b6",
    naam: "Stella Artois",
    stijl: "Pils",
    land: "BE",
    alcohol: 5.0,
    prijs: 3.5,
    categorie: "drinken",
  },
  {
    id: "b7",
    naam: "Pilsner Urquell",
    stijl: "Pils",
    land: "CZ",
    alcohol: 4.4,
    prijs: 4.5,
    categorie: "drinken",
  },
  {
    id: "b8",
    naam: "Hoegaarden",
    stijl: "Witbier",
    land: "BE",
    alcohol: 4.9,
    prijs: 4.2,
    categorie: "drinken",
  },
  {
    id: "b9",
    naam: "Wieckse Wit",
    stijl: "Witbier",
    land: "NL",
    alcohol: 5.0,
    prijs: 4.0,
    categorie: "drinken",
  },
  {
    id: "b10",
    naam: "Erdinger Weissbier",
    stijl: "Weizen",
    land: "DE",
    alcohol: 5.3,
    prijs: 5.0,
    categorie: "drinken",
  },
  {
    id: "b11",
    naam: "Paulaner Hefe",
    stijl: "Weizen",
    land: "DE",
    alcohol: 5.5,
    prijs: 5.2,
    categorie: "drinken",
  },
  {
    id: "b12",
    naam: "Brouwerij 't IJ IPA",
    stijl: "IPA",
    land: "NL",
    alcohol: 7.0,
    prijs: 6.2,
    categorie: "drinken",
  },
  {
    id: "b13",
    naam: "Punk IPA",
    stijl: "IPA",
    land: "UK",
    alcohol: 5.6,
    prijs: 6.5,
    categorie: "drinken",
  },
  {
    id: "b14",
    naam: "Jopen Hoppenbier",
    stijl: "IPA",
    land: "NL",
    alcohol: 6.8,
    prijs: 6.2,
    categorie: "drinken",
  },
  {
    id: "b15",
    naam: "Lagunitas IPA",
    stijl: "IPA",
    land: "US",
    alcohol: 6.2,
    prijs: 6.8,
    categorie: "drinken",
  },
  {
    id: "b16",
    naam: "Sierra Nevada Pale Ale",
    stijl: "Pale Ale",
    land: "US",
    alcohol: 5.6,
    prijs: 6.5,
    categorie: "drinken",
  },
  {
    id: "b17",
    naam: "Frontaal Hazy IPA",
    stijl: "NEIPA",
    land: "NL",
    alcohol: 6.5,
    prijs: 7.0,
    categorie: "drinken",
  },
  {
    id: "b18",
    naam: "Westmalle Tripel",
    stijl: "Tripel",
    land: "BE",
    alcohol: 9.5,
    prijs: 6.8,
    categorie: "drinken",
  },
  {
    id: "b19",
    naam: "La Chouffe",
    stijl: "Belgian Strong",
    land: "BE",
    alcohol: 8.0,
    prijs: 6.5,
    categorie: "drinken",
  },
  {
    id: "b20",
    naam: "Karmeliet Tripel",
    stijl: "Tripel",
    land: "BE",
    alcohol: 8.4,
    prijs: 6.8,
    categorie: "drinken",
  },
  {
    id: "b21",
    naam: "Duvel",
    stijl: "Belgian Strong",
    land: "BE",
    alcohol: 8.5,
    prijs: 6.2,
    categorie: "drinken",
  },
  {
    id: "b22",
    naam: "Delirium Tremens",
    stijl: "Belgian Strong",
    land: "BE",
    alcohol: 8.5,
    prijs: 6.8,
    categorie: "drinken",
  },
  {
    id: "b23",
    naam: "Kwak",
    stijl: "Belgian Strong",
    land: "BE",
    alcohol: 8.4,
    prijs: 6.8,
    categorie: "drinken",
  },
  {
    id: "b24",
    naam: "Gulden Draak",
    stijl: "Belgian Strong",
    land: "BE",
    alcohol: 10.5,
    prijs: 7.2,
    categorie: "drinken",
  },
  {
    id: "b25",
    naam: "Westvleteren 12",
    stijl: "Trappist",
    land: "BE",
    alcohol: 10.2,
    prijs: 12.0,
    categorie: "drinken",
  },
  {
    id: "b26",
    naam: "Rochefort 8",
    stijl: "Trappist",
    land: "BE",
    alcohol: 9.2,
    prijs: 7.5,
    categorie: "drinken",
  },
  {
    id: "b27",
    naam: "Rochefort 10",
    stijl: "Trappist",
    land: "BE",
    alcohol: 11.3,
    prijs: 8.5,
    categorie: "drinken",
  },
  {
    id: "b28",
    naam: "Chimay Blauw",
    stijl: "Trappist",
    land: "BE",
    alcohol: 9.0,
    prijs: 7.2,
    categorie: "drinken",
  },
  {
    id: "b29",
    naam: "Chimay Rood",
    stijl: "Trappist",
    land: "BE",
    alcohol: 7.0,
    prijs: 6.8,
    categorie: "drinken",
  },
  {
    id: "b30",
    naam: "Orval",
    stijl: "Trappist",
    land: "BE",
    alcohol: 6.2,
    prijs: 6.5,
    categorie: "drinken",
  },
  {
    id: "b31",
    naam: "La Trappe Quadrupel",
    stijl: "Trappist",
    land: "NL",
    alcohol: 10.0,
    prijs: 7.2,
    categorie: "drinken",
  },
  {
    id: "b32",
    naam: "La Trappe Dubbel",
    stijl: "Trappist",
    land: "NL",
    alcohol: 7.0,
    prijs: 6.2,
    categorie: "drinken",
  },
  {
    id: "b33",
    naam: "Guinness",
    stijl: "Stout",
    land: "IE",
    alcohol: 4.2,
    prijs: 5.5,
    categorie: "drinken",
  },
  {
    id: "b34",
    naam: "Murphy's Stout",
    stijl: "Stout",
    land: "IE",
    alcohol: 4.0,
    prijs: 5.2,
    categorie: "drinken",
  },
  {
    id: "b35",
    naam: "Founders Breakfast Stout",
    stijl: "Stout",
    land: "US",
    alcohol: 8.3,
    prijs: 7.8,
    categorie: "drinken",
  },
  {
    id: "b36",
    naam: "Anchor Porter",
    stijl: "Porter",
    land: "US",
    alcohol: 5.6,
    prijs: 6.5,
    categorie: "drinken",
  },
  {
    id: "b37",
    naam: "Lindemans Kriek",
    stijl: "Lambiek",
    land: "BE",
    alcohol: 3.5,
    prijs: 5.5,
    categorie: "drinken",
  },
  {
    id: "b38",
    naam: "Boon Geuze",
    stijl: "Geuze",
    land: "BE",
    alcohol: 6.5,
    prijs: 6.8,
    categorie: "drinken",
  },
  {
    id: "b39",
    naam: "Liefmans Kriek",
    stijl: "Lambiek",
    land: "BE",
    alcohol: 6.0,
    prijs: 5.8,
    categorie: "drinken",
  },
  {
    id: "b40",
    naam: "Rodenbach",
    stijl: "Sour",
    land: "BE",
    alcohol: 5.2,
    prijs: 5.8,
    categorie: "drinken",
  },
  {
    id: "b41",
    naam: "La Trappe Bockbier",
    stijl: "Bok",
    land: "NL",
    alcohol: 7.0,
    prijs: 5.8,
    categorie: "drinken",
  },
  {
    id: "b42",
    naam: "Augustiner Helles",
    stijl: "Helles",
    land: "DE",
    alcohol: 5.2,
    prijs: 5.2,
    categorie: "drinken",
  },
  {
    id: "b43",
    naam: "Weihenstephaner Hell",
    stijl: "Helles",
    land: "DE",
    alcohol: 5.1,
    prijs: 5.2,
    categorie: "drinken",
  },
  {
    id: "b44",
    naam: "Köstritzer Schwarzbier",
    stijl: "Schwarzbier",
    land: "DE",
    alcohol: 4.8,
    prijs: 5.2,
    categorie: "drinken",
  },
  {
    id: "b45",
    naam: "Strongbow",
    stijl: "Cider",
    land: "UK",
    alcohol: 4.5,
    prijs: 4.8,
    categorie: "drinken",
  },
  {
    id: "b46",
    naam: "Kopparberg Aardbei",
    stijl: "Cider",
    land: "SE",
    alcohol: 4.0,
    prijs: 5.2,
    categorie: "drinken",
  },
  {
    id: "b47",
    naam: "Heineken 0.0",
    stijl: "Alcoholvrij",
    land: "NL",
    alcohol: 0.0,
    prijs: 3.2,
    categorie: "drinken",
  },
  {
    id: "b48",
    naam: "Brand Weizen 0.0",
    stijl: "Alcoholvrij",
    land: "NL",
    alcohol: 0.0,
    prijs: 3.8,
    categorie: "drinken",
  },
  {
    id: "b49",
    naam: "Erdinger Alkoholfrei",
    stijl: "Alcoholvrij",
    land: "DE",
    alcohol: 0.0,
    prijs: 4.5,
    categorie: "drinken",
  },
  {
    id: "b50",
    naam: "Lowlander 0.0",
    stijl: "Alcoholvrij",
    land: "NL",
    alcohol: 0.0,
    prijs: 4.2,
    categorie: "drinken",
  },
  {
    id: "b51",
    naam: "Brouwerij 't IJ Zatte",
    stijl: "Tripel",
    land: "NL",
    alcohol: 8.0,
    prijs: 6.5,
    categorie: "drinken",
  },
  {
    id: "b52",
    naam: "Brouwerij 't IJ Natte",
    stijl: "Dubbel",
    land: "NL",
    alcohol: 6.5,
    prijs: 6.2,
    categorie: "drinken",
  },
  {
    id: "b53",
    naam: "Texels Skuumkoppe",
    stijl: "Witbier",
    land: "NL",
    alcohol: 6.0,
    prijs: 5.5,
    categorie: "drinken",
  },
  {
    id: "b54",
    naam: "Texels Stuurman",
    stijl: "Pils",
    land: "NL",
    alcohol: 5.0,
    prijs: 4.8,
    categorie: "drinken",
  },
  {
    id: "b55",
    naam: "Gulpener Korenwolf",
    stijl: "Witbier",
    land: "NL",
    alcohol: 5.0,
    prijs: 5.0,
    categorie: "drinken",
  },
  {
    id: "b56",
    naam: "Lowlander IPA",
    stijl: "IPA",
    land: "NL",
    alcohol: 6.0,
    prijs: 6.2,
    categorie: "drinken",
  },
  {
    id: "b57",
    naam: "Saison Dupont",
    stijl: "Saison",
    land: "BE",
    alcohol: 6.5,
    prijs: 6.5,
    categorie: "drinken",
  },
  {
    id: "b58",
    naam: "Brand IPA",
    stijl: "IPA",
    land: "NL",
    alcohol: 7.0,
    prijs: 5.5,
    categorie: "drinken",
  },
  {
    id: "b59",
    naam: "Hertog Jan Karakter",
    stijl: "Belgian Strong",
    land: "NL",
    alcohol: 7.5,
    prijs: 5.5,
    categorie: "drinken",
  },
  {
    id: "b60",
    naam: "Affligem Blond",
    stijl: "Blond",
    land: "BE",
    alcohol: 6.7,
    prijs: 5.2,
    categorie: "drinken",
  },
  {
    id: "b61",
    naam: "Leffe Blond",
    stijl: "Blond",
    land: "BE",
    alcohol: 6.6,
    prijs: 5.0,
    categorie: "drinken",
  },
  {
    id: "b62",
    naam: "Leffe Bruin",
    stijl: "Dubbel",
    land: "BE",
    alcohol: 6.5,
    prijs: 5.0,
    categorie: "drinken",
  },
  {
    id: "b63",
    naam: "Grimbergen Dubbel",
    stijl: "Dubbel",
    land: "BE",
    alcohol: 6.5,
    prijs: 5.2,
    categorie: "drinken",
  },
  {
    id: "b64",
    naam: "Tripel Karmeliet",
    stijl: "Tripel",
    land: "BE",
    alcohol: 8.4,
    prijs: 6.8,
    categorie: "drinken",
  },
];

const WIJNEN = [
  {
    id: "w1",
    naam: "Pinot Grigio",
    soort: "Wit",
    formaat: "Glas",
    land: "IT",
    prijs: 5.5,
    categorie: "drinken",
  },
  {
    id: "w2",
    naam: "Sauvignon Blanc",
    soort: "Wit",
    formaat: "Glas",
    land: "FR",
    prijs: 6.0,
    categorie: "drinken",
  },
  {
    id: "w3",
    naam: "Chardonnay",
    soort: "Wit",
    formaat: "Glas",
    land: "FR",
    prijs: 6.0,
    categorie: "drinken",
  },
  {
    id: "w4",
    naam: "Riesling",
    soort: "Wit",
    formaat: "Glas",
    land: "DE",
    prijs: 6.5,
    categorie: "drinken",
  },
  {
    id: "w5",
    naam: "Pinot Grigio (fles)",
    soort: "Wit",
    formaat: "Fles",
    land: "IT",
    prijs: 28.0,
    categorie: "drinken",
  },
  {
    id: "w6",
    naam: "Sancerre (fles)",
    soort: "Wit",
    formaat: "Fles",
    land: "FR",
    prijs: 38.5,
    categorie: "drinken",
  },
  {
    id: "w7",
    naam: "Chablis (fles)",
    soort: "Wit",
    formaat: "Fles",
    land: "FR",
    prijs: 36.0,
    categorie: "drinken",
  },
  {
    id: "w8",
    naam: "Merlot",
    soort: "Rood",
    formaat: "Glas",
    land: "FR",
    prijs: 5.5,
    categorie: "drinken",
  },
  {
    id: "w9",
    naam: "Malbec",
    soort: "Rood",
    formaat: "Glas",
    land: "AR",
    prijs: 6.0,
    categorie: "drinken",
  },
  {
    id: "w10",
    naam: "Rioja Crianza",
    soort: "Rood",
    formaat: "Glas",
    land: "ES",
    prijs: 6.5,
    categorie: "drinken",
  },
  {
    id: "w11",
    naam: "Chianti",
    soort: "Rood",
    formaat: "Glas",
    land: "IT",
    prijs: 6.0,
    categorie: "drinken",
  },
  {
    id: "w12",
    naam: "Cabernet Sauvignon",
    soort: "Rood",
    formaat: "Glas",
    land: "FR",
    prijs: 6.5,
    categorie: "drinken",
  },
  {
    id: "w13",
    naam: "Rioja Reserva (fles)",
    soort: "Rood",
    formaat: "Fles",
    land: "ES",
    prijs: 34.0,
    categorie: "drinken",
  },
  {
    id: "w14",
    naam: "Châteauneuf-du-Pape (fles)",
    soort: "Rood",
    formaat: "Fles",
    land: "FR",
    prijs: 48.5,
    categorie: "drinken",
  },
  {
    id: "w15",
    naam: "Provence Rosé",
    soort: "Rosé",
    formaat: "Glas",
    land: "FR",
    prijs: 6.0,
    categorie: "drinken",
  },
  {
    id: "w16",
    naam: "Provence Rosé (fles)",
    soort: "Rosé",
    formaat: "Fles",
    land: "FR",
    prijs: 30.0,
    categorie: "drinken",
  },
  {
    id: "w17",
    naam: "Whispering Angel (fles)",
    soort: "Rosé",
    formaat: "Fles",
    land: "FR",
    prijs: 42.0,
    categorie: "drinken",
  },
  {
    id: "w18",
    naam: "Prosecco",
    soort: "Bubbels",
    formaat: "Glas",
    land: "IT",
    prijs: 6.5,
    categorie: "drinken",
  },
  {
    id: "w19",
    naam: "Prosecco (fles)",
    soort: "Bubbels",
    formaat: "Fles",
    land: "IT",
    prijs: 32.0,
    categorie: "drinken",
  },
  {
    id: "w20",
    naam: "Cava Brut (fles)",
    soort: "Bubbels",
    formaat: "Fles",
    land: "ES",
    prijs: 28.0,
    categorie: "drinken",
  },
  {
    id: "w21",
    naam: "Champagne Moët (fles)",
    soort: "Bubbels",
    formaat: "Fles",
    land: "FR",
    prijs: 78.0,
    categorie: "drinken",
  },
];

const DRANKEN = [
  {
    id: "d1",
    naam: "Coca-Cola",
    type: "Frisdrank",
    prijs: 3.2,
    categorie: "drinken",
  },
  {
    id: "d2",
    naam: "Coca-Cola Zero",
    type: "Frisdrank",
    prijs: 3.2,
    categorie: "drinken",
  },
  {
    id: "d3",
    naam: "Fanta",
    type: "Frisdrank",
    prijs: 3.2,
    categorie: "drinken",
  },
  {
    id: "d4",
    naam: "Sprite",
    type: "Frisdrank",
    prijs: 3.2,
    categorie: "drinken",
  },
  {
    id: "d5",
    naam: "Cassis",
    type: "Frisdrank",
    prijs: 3.2,
    categorie: "drinken",
  },
  {
    id: "d6",
    naam: "Bitter Lemon",
    type: "Frisdrank",
    prijs: 3.5,
    categorie: "drinken",
  },
  {
    id: "d7",
    naam: "Tonic",
    type: "Frisdrank",
    prijs: 3.5,
    categorie: "drinken",
  },
  {
    id: "d8",
    naam: "Spa Blauw",
    type: "Frisdrank",
    prijs: 3.0,
    categorie: "drinken",
  },
  {
    id: "d9",
    naam: "Spa Rood",
    type: "Frisdrank",
    prijs: 3.0,
    categorie: "drinken",
  },
  {
    id: "d10",
    naam: "Verse jus d'orange",
    type: "Sap",
    prijs: 4.5,
    categorie: "drinken",
  },
  {
    id: "d11",
    naam: "Appelsap",
    type: "Sap",
    prijs: 3.2,
    categorie: "drinken",
  },
  {
    id: "d12",
    naam: "IJsthee",
    type: "Frisdrank",
    prijs: 3.5,
    categorie: "drinken",
  },
  {
    id: "d13",
    naam: "Koffie",
    type: "Koffie",
    prijs: 2.8,
    categorie: "drinken",
  },
  {
    id: "d14",
    naam: "Espresso",
    type: "Koffie",
    prijs: 2.8,
    categorie: "drinken",
  },
  {
    id: "d15",
    naam: "Dubbele espresso",
    type: "Koffie",
    prijs: 3.8,
    categorie: "drinken",
  },
  {
    id: "d16",
    naam: "Cappuccino",
    type: "Koffie",
    prijs: 3.2,
    categorie: "drinken",
  },
  {
    id: "d17",
    naam: "Latte macchiato",
    type: "Koffie",
    prijs: 3.8,
    categorie: "drinken",
  },
  {
    id: "d18",
    naam: "Koffie verkeerd",
    type: "Koffie",
    prijs: 3.2,
    categorie: "drinken",
  },
  {
    id: "d19",
    naam: "Warme chocomelk",
    type: "Warm",
    prijs: 3.5,
    categorie: "drinken",
  },
  {
    id: "d20",
    naam: "Verse muntthee",
    type: "Thee",
    prijs: 3.5,
    categorie: "drinken",
  },
  {
    id: "d21",
    naam: "Verse gemberthee",
    type: "Thee",
    prijs: 3.8,
    categorie: "drinken",
  },
  { id: "d22", naam: "Thee", type: "Thee", prijs: 2.8, categorie: "drinken" },
  {
    id: "d23",
    naam: "Jonge jenever",
    type: "Sterk",
    prijs: 3.8,
    categorie: "drinken",
  },
  {
    id: "d24",
    naam: "Oude jenever",
    type: "Sterk",
    prijs: 4.2,
    categorie: "drinken",
  },
  { id: "d25", naam: "Vieux", type: "Sterk", prijs: 4.0, categorie: "drinken" },
  {
    id: "d26",
    naam: "Bacardi",
    type: "Sterk",
    prijs: 5.5,
    categorie: "drinken",
  },
  { id: "d27", naam: "Wodka", type: "Sterk", prijs: 5.5, categorie: "drinken" },
  {
    id: "d28",
    naam: "Gin Bombay",
    type: "Sterk",
    prijs: 6.5,
    categorie: "drinken",
  },
  {
    id: "d29",
    naam: "Whisky JD",
    type: "Sterk",
    prijs: 6.5,
    categorie: "drinken",
  },
  {
    id: "d30",
    naam: "Whisky Glenfiddich",
    type: "Sterk",
    prijs: 8.5,
    categorie: "drinken",
  },
  {
    id: "d31",
    naam: "Aperol Spritz",
    type: "Cocktail",
    prijs: 9.5,
    categorie: "drinken",
  },
  {
    id: "d32",
    naam: "Hugo",
    type: "Cocktail",
    prijs: 9.5,
    categorie: "drinken",
  },
  {
    id: "d33",
    naam: "Mojito",
    type: "Cocktail",
    prijs: 10.5,
    categorie: "drinken",
  },
  {
    id: "d34",
    naam: "Gin-tonic",
    type: "Cocktail",
    prijs: 10.5,
    categorie: "drinken",
  },
  {
    id: "d35",
    naam: "Strandkoning",
    type: "Cocktail",
    prijs: 11.5,
    categorie: "drinken",
  },
];

const ETEN = [
  {
    id: "e1",
    naam: "Bittergarnituur (12)",
    omschrijving: "Bitterballen, vlammetjes, kaasstengels",
    prijs: 9.5,
    categorie: "eten",
  },
  {
    id: "e2",
    naam: "Bitterballen (8)",
    omschrijving: "Met mosterd",
    prijs: 7.5,
    categorie: "eten",
  },
  {
    id: "e3",
    naam: "Plankje kaas & worst",
    omschrijving: "Oude kaas, droge worst, augurk",
    prijs: 12.5,
    categorie: "eten",
  },
  {
    id: "e4",
    naam: "Nacho's",
    omschrijving: "Cheddar, jalapeño, salsa, guacamole",
    prijs: 10.5,
    categorie: "eten",
  },
  {
    id: "e5",
    naam: "Tosti ham/kaas",
    omschrijving: "Met tomatensoep dip",
    prijs: 6.5,
    categorie: "eten",
  },
  {
    id: "e6",
    naam: "Tosti pulled pork",
    omschrijving: "BBQ-saus, rode ui",
    prijs: 8.5,
    categorie: "eten",
  },
  {
    id: "e7",
    naam: "Broodje carpaccio",
    omschrijving: "Pesto, parmezaan, pijnboompitten",
    prijs: 9.5,
    categorie: "eten",
  },
  {
    id: "e8",
    naam: "Broodje kroket (2)",
    omschrijving: "Op stokbrood met mosterd",
    prijs: 7.0,
    categorie: "eten",
  },
  {
    id: "e9",
    naam: "Friet met mayo",
    omschrijving: "Verse friet, knoflookmayo",
    prijs: 4.5,
    categorie: "eten",
  },
  {
    id: "e10",
    naam: "Truffelfriet",
    omschrijving: "Parmezaan, truffelmayo",
    prijs: 6.5,
    categorie: "eten",
  },
  {
    id: "e11",
    naam: "Kibbeling",
    omschrijving: "Met ravigotesaus",
    prijs: 9.5,
    categorie: "eten",
  },
  {
    id: "e12",
    naam: "Garnalenkroketten (2)",
    omschrijving: "Hollandse garnalen, citroen",
    prijs: 12.5,
    categorie: "eten",
  },
  {
    id: "e13",
    naam: "Charcuterieplank",
    omschrijving: "Voor 2 personen",
    prijs: 18.5,
    categorie: "eten",
  },
];

const IDEAL_BANKEN = [
  "ABN AMRO",
  "ING",
  "Rabobank",
  "ASN Bank",
  "bunq",
  "Knab",
  "Regiobank",
  "SNS",
  "Triodos",
  "Van Lanschot",
];

// PIN voor personeel — pas dit aan in de productie
const PERSONEEL_PIN = "1962";

// ============ SHARED STATE ============
const BonnenContext = createContext(null);
function useBonnen() {
  return useContext(BonnenContext);
}

function BonnenProvider({ children }) {
  const initieelTijdstempel = Date.now() - 3 * 60000;
  const [bonnen, setBonnen] = useState([
    {
      id: "BAR-demo-1",
      type: "bar",
      nummer: "B-1042",
      tafel: "7",
      tijd: new Date(initieelTijdstempel).toLocaleTimeString("nl-NL", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      datum: new Date(initieelTijdstempel).toLocaleDateString("nl-NL"),
      tijdstempel: initieelTijdstempel,
      status: "nieuw",
      regels: [
        { item: BIEREN[0], aantal: 2 },
        { item: WIJNEN[0], aantal: 1 },
        { item: DRANKEN[12], aantal: 1 },
      ],
      totaal: 3.2 * 2 + 5.5 + 2.8,
    },
    {
      id: "KEUKEN-demo-1",
      type: "keuken",
      nummer: "K-1042",
      tafel: "7",
      tijd: new Date(initieelTijdstempel).toLocaleTimeString("nl-NL", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      datum: new Date(initieelTijdstempel).toLocaleDateString("nl-NL"),
      tijdstempel: initieelTijdstempel,
      status: "nieuw",
      regels: [
        { item: ETEN[1], aantal: 1 },
        { item: ETEN[8], aantal: 2 },
      ],
      totaal: 7.5 + 4.5 * 2,
    },
  ]);

  const voegBonnenToe = useCallback((b) => setBonnen((p) => [...p, ...b]), []);
  const updateStatus = useCallback(
    (id, s) =>
      setBonnen((p) => p.map((b) => (b.id === id ? { ...b, status: s } : b))),
    []
  );
  const verwijderBon = useCallback(
    (id) => setBonnen((p) => p.filter((b) => b.id !== id)),
    []
  );
  const wisType = useCallback(
    (t) => setBonnen((p) => p.filter((b) => b.type !== t)),
    []
  );

  return (
    <BonnenContext.Provider
      value={{ bonnen, voegBonnenToe, updateStatus, verwijderBon, wisType }}
    >
      {children}
    </BonnenContext.Provider>
  );
}

// ============ MAIN APP ============
export default function App() {
  // 'klant' | 'bar' | 'keuken' | 'login'
  const [mode, setMode] = useState("klant");
  const [vorigeMode, setVorigeMode] = useState("klant");

  const openLogin = () => {
    setVorigeMode(mode);
    setMode("login");
  };
  const sluitLogin = () => setMode(vorigeMode);
  const naarPersoneel = (kies) => setMode(kies); // 'bar' of 'keuken'
  const uitloggen = () => setMode("klant");

  return (
    <BonnenProvider>
      <div style={{ minHeight: "100vh", background: "#f5e6c8" }}>
        {mode === "klant" && <KlantApp onSecretTap={openLogin} />}
        {mode === "login" && (
          <LoginScherm onClose={sluitLogin} onSuccess={naarPersoneel} />
        )}
        {mode === "bar" && (
          <DisplayScherm
            type="bar"
            titel="BAR"
            icon={<Wine size={24} />}
            accent="#2c5f7c"
            onUitloggen={uitloggen}
          />
        )}
        {mode === "keuken" && (
          <DisplayScherm
            type="keuken"
            titel="KEUKEN"
            icon={<ChefHat size={24} />}
            accent="#c87e3c"
            onUitloggen={uitloggen}
          />
        )}
      </div>
    </BonnenProvider>
  );
}

// ============ LOGIN SCHERM ============
function LoginScherm({ onClose, onSuccess }) {
  const [pin, setPin] = useState("");
  const [fout, setFout] = useState(false);
  const [stap, setStap] = useState("pin"); // 'pin' | 'kies'

  const tikCijfer = (c) => {
    if (pin.length >= 4) return;
    setFout(false);
    const nieuw = pin + c;
    setPin(nieuw);
    if (nieuw.length === 4) {
      setTimeout(() => {
        if (nieuw === PERSONEEL_PIN) {
          setStap("kies");
        } else {
          setFout(true);
          setTimeout(() => {
            setPin("");
            setFout(false);
          }, 600);
        }
      }, 150);
    }
  };

  const wisCijfer = () => {
    setPin((p) => p.slice(0, -1));
    setFout(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #1a3a52 0%, #0f1419 100%)",
        fontFamily: '"Playfair Display", Georgia, serif',
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
      }}
    >
      <style>{`
        @keyframes shake { 0%,100%{transform:translateX(0)} 20%,60%{transform:translateX(-8px)} 40%,80%{transform:translateX(8px)} }
        @keyframes fadeUp { from{opacity:0; transform:translateY(20px)} to{opacity:1; transform:translateY(0)} }
        .shake { animation: shake 0.4s; }
        .fade-up { animation: fadeUp 0.5s ease-out; }
        .pin-key:active { transform: scale(0.92); }
      `}</style>

      <button
        onClick={onClose}
        style={{
          position: "absolute",
          top: "1.5rem",
          left: "1.5rem",
          background: "rgba(255,255,255,0.1)",
          border: "none",
          color: "white",
          padding: "0.5rem 1rem",
          borderRadius: "8px",
          fontFamily: "sans-serif",
          fontSize: "0.85rem",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        ← Terug
      </button>

      <div
        className="fade-up"
        style={{ maxWidth: "360px", width: "100%", textAlign: "center" }}
      >
        {stap === "pin" && (
          <>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.1)",
                marginBottom: "1.5rem",
              }}
            >
              <Lock size={28} color="white" />
            </div>
            <h1
              style={{
                color: "white",
                fontSize: "1.75rem",
                fontStyle: "italic",
                marginBottom: "0.5rem",
              }}
            >
              Personeel
            </h1>
            <p
              style={{
                color: "rgba(255,255,255,0.7)",
                fontFamily: "sans-serif",
                fontSize: "0.9rem",
                marginBottom: "2rem",
              }}
            >
              Voer de PIN-code in
            </p>

            <div
              className={fout ? "shake" : ""}
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "0.75rem",
                marginBottom: "2rem",
              }}
            >
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  style={{
                    width: "48px",
                    height: "56px",
                    borderRadius: "10px",
                    background: pin[i]
                      ? fout
                        ? "#dc2626"
                        : "white"
                      : "rgba(255,255,255,0.1)",
                    border:
                      "2px solid " +
                      (pin[i]
                        ? fout
                          ? "#dc2626"
                          : "white"
                        : "rgba(255,255,255,0.2)"),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: fout ? "white" : "#1a3a52",
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    transition: "all 0.15s",
                  }}
                >
                  {pin[i] ? "•" : ""}
                </div>
              ))}
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "0.75rem",
              }}
            >
              {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((c) => (
                <button
                  key={c}
                  className="pin-key"
                  onClick={() => tikCijfer(c)}
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "white",
                    padding: "1.25rem",
                    borderRadius: "12px",
                    fontSize: "1.5rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.1s",
                  }}
                >
                  {c}
                </button>
              ))}
              <div />
              <button
                className="pin-key"
                onClick={() => tikCijfer("0")}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "white",
                  padding: "1.25rem",
                  borderRadius: "12px",
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                0
              </button>
              <button
                className="pin-key"
                onClick={wisCijfer}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "white",
                  padding: "1.25rem",
                  borderRadius: "12px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Delete size={20} />
              </button>
            </div>

            {fout && (
              <p
                style={{
                  color: "#dc2626",
                  fontFamily: "sans-serif",
                  fontSize: "0.85rem",
                  marginTop: "1rem",
                }}
              >
                Onjuiste PIN-code
              </p>
            )}
          </>
        )}

        {stap === "kies" && (
          <div className="fade-up">
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "#10b981",
                marginBottom: "1.5rem",
              }}
            >
              <Check size={28} color="white" strokeWidth={3} />
            </div>
            <h1
              style={{
                color: "white",
                fontSize: "1.75rem",
                fontStyle: "italic",
                marginBottom: "0.5rem",
              }}
            >
              Welkom
            </h1>
            <p
              style={{
                color: "rgba(255,255,255,0.7)",
                fontFamily: "sans-serif",
                fontSize: "0.9rem",
                marginBottom: "2rem",
              }}
            >
              Welk scherm wil je openen?
            </p>

            <button
              onClick={() => onSuccess("bar")}
              style={{
                width: "100%",
                padding: "1.5rem",
                background: "linear-gradient(135deg, #2c5f7c 0%, #1a3a52 100%)",
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontSize: "1.1rem",
                fontWeight: 700,
                fontFamily: "sans-serif",
                cursor: "pointer",
                marginBottom: "0.75rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.75rem",
                boxShadow: "0 8px 24px rgba(44,95,124,0.4)",
              }}
            >
              <Wine size={24} /> BAR-SCHERM
            </button>

            <button
              onClick={() => onSuccess("keuken")}
              style={{
                width: "100%",
                padding: "1.5rem",
                background: "linear-gradient(135deg, #c87e3c 0%, #9d6230 100%)",
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontSize: "1.1rem",
                fontWeight: 700,
                fontFamily: "sans-serif",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.75rem",
                boxShadow: "0 8px 24px rgba(200,126,60,0.4)",
              }}
            >
              <ChefHat size={24} /> KEUKEN-SCHERM
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ============ KLANT APP ============
function KlantApp({ onSecretTap }) {
  const { voegBonnenToe } = useBonnen();
  const [stap, setStap] = useState("welkom");
  const [tafelnummer, setTafelnummer] = useState("");
  const [tafelInput, setTafelInput] = useState("");
  const [tab, setTab] = useState("bier");
  const [zoek, setZoek] = useState("");
  const [bierStijlFilter, setBierStijlFilter] = useState("Alle");
  const [wijnFilter, setWijnFilter] = useState("Alle");
  const [drankFilter, setDrankFilter] = useState("Alle");
  const [bestelling, setBestelling] = useState({});
  const [winkelwagenOpen, setWinkelwagenOpen] = useState(false);
  const [betaalScherm, setBetaalScherm] = useState(null);
  const [bonnetjes, setBonnetjes] = useState(null);

  // Geheime tap-counter voor personeel-toegang (5x op logo binnen 3 sec)
  const tapCount = useRef(0);
  const tapTimer = useRef(null);
  const verwerkSecretTap = () => {
    tapCount.current += 1;
    if (tapTimer.current) clearTimeout(tapTimer.current);
    if (tapCount.current >= 5) {
      tapCount.current = 0;
      onSecretTap();
      return;
    }
    tapTimer.current = setTimeout(() => {
      tapCount.current = 0;
    }, 3000);
  };

  const bierStijlen = useMemo(
    () => ["Alle", ...Array.from(new Set(BIEREN.map((b) => b.stijl))).sort()],
    []
  );
  const wijnSoorten = useMemo(
    () => ["Alle", ...Array.from(new Set(WIJNEN.map((w) => w.soort)))],
    []
  );
  const drankTypes = useMemo(
    () => ["Alle", ...Array.from(new Set(DRANKEN.map((d) => d.type)))],
    []
  );

  const gefilterdeBieren = useMemo(
    () =>
      BIEREN.filter((b) => {
        const z = zoek.toLowerCase();
        return (
          (b.naam.toLowerCase().includes(z) ||
            b.stijl.toLowerCase().includes(z)) &&
          (bierStijlFilter === "Alle" || b.stijl === bierStijlFilter)
        );
      }),
    [zoek, bierStijlFilter]
  );

  const gefilterdeWijnen = useMemo(
    () =>
      WIJNEN.filter((w) => {
        const z = zoek.toLowerCase();
        return (
          (w.naam.toLowerCase().includes(z) ||
            w.soort.toLowerCase().includes(z)) &&
          (wijnFilter === "Alle" || w.soort === wijnFilter)
        );
      }),
    [zoek, wijnFilter]
  );

  const gefilterdeDranken = useMemo(
    () =>
      DRANKEN.filter((d) => {
        const z = zoek.toLowerCase();
        return (
          (d.naam.toLowerCase().includes(z) ||
            d.type.toLowerCase().includes(z)) &&
          (drankFilter === "Alle" || d.type === drankFilter)
        );
      }),
    [zoek, drankFilter]
  );

  const voegToe = (item) =>
    setBestelling((prev) => ({
      ...prev,
      [item.id]: { item, aantal: (prev[item.id]?.aantal || 0) + 1 },
    }));

  const verwijder = (id) =>
    setBestelling((prev) => {
      const huidig = prev[id];
      if (!huidig) return prev;
      if (huidig.aantal <= 1) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: { ...huidig, aantal: huidig.aantal - 1 } };
    });

  const regels = Object.values(bestelling);
  const etenRegels = regels.filter((r) => r.item.categorie === "eten");
  const drinkenRegels = regels.filter((r) => r.item.categorie === "drinken");
  const aantalItems = regels.reduce((s, x) => s + x.aantal, 0);
  const totaal = regels.reduce((s, x) => s + x.aantal * x.item.prijs, 0);
  const totaalEten = etenRegels.reduce(
    (s, x) => s + x.aantal * x.item.prijs,
    0
  );
  const totaalDrinken = drinkenRegels.reduce(
    (s, x) => s + x.aantal * x.item.prijs,
    0
  );

  const startBetaling = () => {
    setWinkelwagenOpen(false);
    setBetaalScherm("keuze");
  };
  const kiesBetaalmethode = (methode) => {
    if (methode === "ideal") {
      setBetaalScherm("ideal");
      return;
    }
    setBetaalScherm("verwerken");
    setTimeout(() => rondAf(methode), 1500);
  };
  const kiesBank = (bank) => {
    setBetaalScherm("verwerken");
    setTimeout(() => rondAf({ type: "ideal", bank }), 1500);
  };

  const rondAf = (methode) => {
    const nu = new Date();
    const m =
      typeof methode === "string"
        ? methode === "creditcard"
          ? "Creditcard"
          : methode === "apple"
          ? "Apple Pay"
          : "Google Pay"
        : `iDEAL · ${methode.bank}`;
    const tijdstempel = nu.getTime();
    const basis = {
      tafel: tafelnummer,
      tijd: nu.toLocaleTimeString("nl-NL", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      datum: nu.toLocaleDateString("nl-NL"),
      tijdstempel,
      transactieId:
        "TR-" + Math.random().toString(36).slice(2, 10).toUpperCase(),
      betaalmethode: m,
      status: "nieuw",
    };

    const nieuwe = [];
    if (drinkenRegels.length > 0)
      nieuwe.push({
        ...basis,
        id: "BAR-" + tijdstempel,
        nummer: "B-" + (Math.floor(Math.random() * 9000) + 1000),
        type: "bar",
        regels: drinkenRegels,
        totaal: totaalDrinken,
      });
    if (etenRegels.length > 0)
      nieuwe.push({
        ...basis,
        id: "KEUKEN-" + tijdstempel,
        nummer: "K-" + (Math.floor(Math.random() * 9000) + 1000),
        type: "keuken",
        regels: etenRegels,
        totaal: totaalEten,
      });

    voegBonnenToe(nieuwe);
    setBonnetjes({
      barBon: nieuwe.find((b) => b.type === "bar"),
      keukenBon: nieuwe.find((b) => b.type === "keuken"),
      betaalBon: { ...basis, totaalEten, totaalDrinken, totaal },
    });
    setBestelling({});
    setBetaalScherm(null);
    setStap("bevestiging");
  };

  const nieuweBestelling = () => {
    setBonnetjes(null);
    setStap("menu");
  };

  if (stap === "welkom") {
    return (
      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(180deg, #87ceeb 0%, #b8dde8 35%, #f5e6c8 70%, #e8d4a8 100%)",
          fontFamily: '"Playfair Display", Georgia, serif',
          position: "relative",
          overflow: "hidden",
        }}
      >
        <style>{`
          @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
          @keyframes fadeUp { from{opacity:0; transform:translateY(20px)} to{opacity:1; transform:translateY(0)} }
        `}</style>
        <svg
          style={{
            position: "absolute",
            bottom: "40%",
            left: 0,
            right: 0,
            width: "100%",
            opacity: 0.4,
          }}
          viewBox="0 0 1200 100"
          preserveAspectRatio="none"
        >
          <path
            d="M0,50 Q300,20 600,50 T1200,50 L1200,100 L0,100 Z"
            fill="#5fa8c9"
          />
        </svg>
        <div
          style={{
            animation: "fadeUp 0.7s ease-out",
            position: "relative",
            zIndex: 2,
            maxWidth: "500px",
            margin: "0 auto",
            padding: "4rem 1.5rem",
            textAlign: "center",
          }}
        >
          <div style={{ marginBottom: "2.5rem" }}>
            <button
              onClick={verwerkSecretTap}
              aria-label="Logo"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.85)",
                boxShadow: "0 8px 24px rgba(0,60,100,0.15)",
                marginBottom: "1.5rem",
                animation: "float 4s ease-in-out infinite",
                border: "none",
                cursor: "pointer",
                padding: 0,
              }}
            >
              <Waves size={40} style={{ color: "#2c5f7c" }} />
            </button>
            <p
              style={{
                color: "#2c5f7c",
                fontSize: "0.7rem",
                letterSpacing: "0.4em",
                textTransform: "uppercase",
                fontFamily: "sans-serif",
                fontWeight: 600,
                marginBottom: "0.75rem",
              }}
            >
              Sinds 1962 · Noordwijk aan Zee
            </p>
            <h1
              style={{
                fontSize: "clamp(2rem, 7vw, 3rem)",
                color: "#1a3a52",
                fontStyle: "italic",
                fontWeight: 400,
                lineHeight: 1.1,
                marginBottom: "0.5rem",
              }}
            >
              Strandpaviljoen
            </h1>
            <h2
              style={{
                fontSize: "clamp(2.5rem, 9vw, 4rem)",
                color: "#1a3a52",
                fontStyle: "italic",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 1,
              }}
            >
              J. van Roon
            </h2>
          </div>
          <div
            style={{
              background: "rgba(255,255,255,0.7)",
              backdropFilter: "blur(12px)",
              borderRadius: "20px",
              padding: "2rem 1.5rem",
              boxShadow: "0 12px 40px rgba(26,58,82,0.12)",
            }}
          >
            <label
              style={{
                display: "block",
                color: "#2c5f7c",
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontFamily: "sans-serif",
                fontWeight: 600,
                marginBottom: "1rem",
              }}
            >
              Voer je tafelnummer in
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={tafelInput}
              onChange={(e) => setTafelInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && tafelInput.trim()) {
                  setTafelnummer(tafelInput.trim());
                  setStap("menu");
                }
              }}
              placeholder="bv. 12"
              style={{
                width: "100%",
                padding: "1rem",
                fontSize: "2rem",
                textAlign: "center",
                border: "2px solid rgba(44,95,124,0.2)",
                borderRadius: "12px",
                background: "white",
                color: "#1a3a52",
                fontFamily: "inherit",
                fontWeight: 700,
                outline: "none",
                marginBottom: "1.25rem",
              }}
            />
            <button
              onClick={() => {
                if (tafelInput.trim()) {
                  setTafelnummer(tafelInput.trim());
                  setStap("menu");
                }
              }}
              disabled={!tafelInput.trim()}
              style={{
                width: "100%",
                padding: "1rem",
                background: tafelInput.trim()
                  ? "linear-gradient(135deg, #2c5f7c 0%, #1a3a52 100%)"
                  : "#cbd5d8",
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontSize: "1rem",
                fontWeight: 600,
                fontFamily: "sans-serif",
                cursor: tafelInput.trim() ? "pointer" : "not-allowed",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
              }}
            >
              NAAR DE KAART <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stap === "bevestiging" && bonnetjes) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(180deg, #87ceeb 0%, #b8dde8 35%, #f5e6c8 70%, #e8d4a8 100%)",
          fontFamily: '"Playfair Display", Georgia, serif',
          padding: "2rem 1rem",
        }}
      >
        <style>{`
          @keyframes pop { 0%{transform:scale(0)} 60%{transform:scale(1.1)} 100%{transform:scale(1)} }
          @keyframes slideUp { from{opacity:0; transform:translateY(30px)} to{opacity:1; transform:translateY(0)} }
        `}</style>
        <div
          style={{
            maxWidth: "460px",
            margin: "0 auto",
            animation: "slideUp 0.6s ease-out",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <div
              style={{
                width: "80px",
                height: "80px",
                margin: "0 auto 1rem",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 8px 24px rgba(76,175,80,0.4)",
                animation: "pop 0.6s ease-out",
              }}
            >
              <Check size={40} color="white" strokeWidth={3} />
            </div>
            <h2
              style={{
                color: "#1a3a52",
                fontSize: "1.75rem",
                fontStyle: "italic",
                marginBottom: "0.25rem",
              }}
            >
              Betaling gelukt
            </h2>
            <p
              style={{
                color: "#2c5f7c",
                fontFamily: "sans-serif",
                fontSize: "0.95rem",
              }}
            >
              Je bestelling komt eraan 🍻
            </p>
          </div>

          {bonnetjes.barBon && (
            <KlantBonnetje
              bon={bonnetjes.barBon}
              kleur="#2c5f7c"
              icon={<Wine size={20} />}
              label="Bar"
            />
          )}
          {bonnetjes.keukenBon && (
            <div style={{ marginTop: "1.25rem" }}>
              <KlantBonnetje
                bon={bonnetjes.keukenBon}
                kleur="#c87e3c"
                icon={<UtensilsCrossed size={20} />}
                label="Keuken"
              />
            </div>
          )}

          <div
            style={{
              marginTop: "1.25rem",
              background: "#fffaf0",
              color: "#1a3a52",
              padding: "1.5rem",
              fontFamily: '"Courier New", monospace',
              fontSize: "0.85rem",
              boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
              borderTop: "3px solid #4caf50",
            }}
          >
            <p
              style={{
                textAlign: "center",
                fontFamily: "Georgia, serif",
                fontStyle: "italic",
                fontSize: "1rem",
                marginBottom: "0.75rem",
              }}
            >
              ✓ Betalingsoverzicht
            </p>
            {bonnetjes.betaalBon.totaalDrinken > 0 && (
              <FlexRow
                l="Drinken"
                r={`€${bonnetjes.betaalBon.totaalDrinken.toFixed(2)}`}
              />
            )}
            {bonnetjes.betaalBon.totaalEten > 0 && (
              <FlexRow
                l="Eten"
                r={`€${bonnetjes.betaalBon.totaalEten.toFixed(2)}`}
              />
            )}
            <div
              style={{
                borderTop: "2px solid #1a3a52",
                paddingTop: "8px",
                marginTop: "8px",
                display: "flex",
                justifyContent: "space-between",
                fontSize: "1.05rem",
                fontWeight: "bold",
              }}
            >
              <span>VOLDAAN</span>
              <span>€{bonnetjes.betaalBon.totaal.toFixed(2)}</span>
            </div>
            <div
              style={{
                borderTop: "1px dashed #1a3a52",
                marginTop: "8px",
                paddingTop: "8px",
                fontSize: "0.75rem",
              }}
            >
              <FlexRow l="Methode:" r={bonnetjes.betaalBon.betaalmethode} />
              <FlexRow l="Trans. ID:" r={bonnetjes.betaalBon.transactieId} />
              <FlexRow
                l="Tafel:"
                r={<strong>{bonnetjes.betaalBon.tafel}</strong>}
              />
            </div>
          </div>

          <button
            onClick={nieuweBestelling}
            style={{
              width: "100%",
              marginTop: "1.5rem",
              padding: "1rem",
              background: "linear-gradient(135deg, #2c5f7c 0%, #1a3a52 100%)",
              color: "white",
              border: "none",
              borderRadius: "12px",
              fontSize: "1rem",
              fontWeight: 600,
              fontFamily: "sans-serif",
              cursor: "pointer",
              boxShadow: "0 8px 24px rgba(26,58,82,0.25)",
            }}
          >
            NIEUWE BESTELLING
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #f5e6c8 0%, #f0dfb8 100%)",
        fontFamily: '"Playfair Display", Georgia, serif',
      }}
    >
      <style>{`
        @keyframes slideIn { from{transform:translateY(20px); opacity:0} to{transform:translateY(0); opacity:1} }
        @keyframes slideRight { from{transform:translateX(100%)} to{transform:translateX(0)} }
        @keyframes spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }
        .card-anim { animation: slideIn 0.4s ease-out backwards; }
        .scrollbar-thin::-webkit-scrollbar { width: 6px; height: 6px; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: #2c5f7c; border-radius: 3px; }
      `}</style>

      <header
        style={{
          background: "linear-gradient(180deg, #ffffff 0%, #fdfaf2 100%)",
          borderBottom: "1px solid rgba(44,95,124,0.15)",
          padding: "1rem 1.5rem",
          position: "sticky",
          top: 0,
          zIndex: 30,
          boxShadow: "0 4px 20px rgba(26,58,82,0.06)",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              minWidth: 0,
            }}
          >
            <button
              onClick={verwerkSecretTap}
              aria-label="Logo"
              style={{
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
                display: "flex",
              }}
            >
              <Waves size={28} style={{ color: "#2c5f7c", flexShrink: 0 }} />
            </button>
            <div style={{ minWidth: 0 }}>
              <h1
                style={{
                  color: "#1a3a52",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  fontStyle: "italic",
                  lineHeight: 1.1,
                }}
              >
                J. van Roon
              </h1>
              <span
                style={{
                  background: "#2c5f7c",
                  color: "white",
                  padding: "2px 10px",
                  borderRadius: "4px",
                  fontSize: "0.75rem",
                  fontFamily: "sans-serif",
                  fontWeight: 600,
                }}
              >
                Tafel {tafelnummer}
              </span>
            </div>
          </div>
          <button
            onClick={() => setWinkelwagenOpen(true)}
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.75rem 1.25rem",
              background:
                aantalItems > 0
                  ? "linear-gradient(135deg, #2c5f7c 0%, #1a3a52 100%)"
                  : "rgba(44,95,124,0.1)",
              color: aantalItems > 0 ? "white" : "#2c5f7c",
              border: "1px solid #2c5f7c",
              borderRadius: "10px",
              fontFamily: "sans-serif",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            <ShoppingCart size={18} />
            <span>€{totaal.toFixed(2)}</span>
            {aantalItems > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-8px",
                  background: "#e76f51",
                  color: "white",
                  width: "24px",
                  height: "24px",
                  borderRadius: "50%",
                  fontSize: "0.75rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold",
                }}
              >
                {aantalItems}
              </span>
            )}
          </button>
        </div>
      </header>

      <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "1.5rem" }}>
        <div
          style={{
            display: "flex",
            gap: "0.5rem",
            marginBottom: "1.5rem",
            overflowX: "auto",
          }}
          className="scrollbar-thin"
        >
          <TabButton
            active={tab === "bier"}
            onClick={() => setTab("bier")}
            icon={<Beer size={18} />}
          >
            Bieren
          </TabButton>
          <TabButton
            active={tab === "wijn"}
            onClick={() => setTab("wijn")}
            icon={<Wine size={18} />}
          >
            Wijn
          </TabButton>
          <TabButton
            active={tab === "drank"}
            onClick={() => setTab("drank")}
            icon={<GlassWater size={18} />}
          >
            Dranken
          </TabButton>
          <TabButton
            active={tab === "eten"}
            onClick={() => setTab("eten")}
            icon={<UtensilsCrossed size={18} />}
          >
            Eten
          </TabButton>
        </div>

        {tab !== "eten" && (
          <div style={{ position: "relative", marginBottom: "0.75rem" }}>
            <Search
              size={18}
              style={{
                position: "absolute",
                left: "14px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#2c5f7c",
              }}
            />
            <input
              value={zoek}
              onChange={(e) => setZoek(e.target.value)}
              placeholder="Zoeken..."
              style={{
                width: "100%",
                padding: "0.75rem 0.75rem 0.75rem 2.5rem",
                background: "white",
                border: "1px solid rgba(44,95,124,0.2)",
                borderRadius: "10px",
                color: "#1a3a52",
                fontSize: "1rem",
                fontFamily: "sans-serif",
                outline: "none",
              }}
            />
          </div>
        )}

        {tab === "bier" && (
          <Tablijst
            items={gefilterdeBieren}
            chips={bierStijlen}
            actief={bierStijlFilter}
            setActief={setBierStijlFilter}
            bestelling={bestelling}
            voegToe={voegToe}
            verwijder={verwijder}
            maakSubtitel={(b) => `${b.stijl} · ${b.alcohol}%`}
            maakBadge={(b) => b.land}
          />
        )}
        {tab === "wijn" && (
          <Tablijst
            items={gefilterdeWijnen}
            chips={wijnSoorten}
            actief={wijnFilter}
            setActief={setWijnFilter}
            bestelling={bestelling}
            voegToe={voegToe}
            verwijder={verwijder}
            maakSubtitel={(w) => `${w.soort} · ${w.formaat}`}
            maakBadge={(w) => w.land}
          />
        )}
        {tab === "drank" && (
          <Tablijst
            items={gefilterdeDranken}
            chips={drankTypes}
            actief={drankFilter}
            setActief={setDrankFilter}
            bestelling={bestelling}
            voegToe={voegToe}
            verwijder={verwijder}
            maakSubtitel={(d) => d.type}
          />
        )}
        {tab === "eten" && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "0.75rem",
            }}
          >
            {ETEN.map((eten, i) => (
              <ItemKaart
                key={eten.id}
                item={eten}
                index={i}
                aantal={bestelling[eten.id]?.aantal || 0}
                onAdd={() => voegToe(eten)}
                onRemove={() => verwijder(eten.id)}
                subtitel={eten.omschrijving}
              />
            ))}
          </div>
        )}
      </main>

      {winkelwagenOpen && (
        <Winkelwagen
          onClose={() => setWinkelwagenOpen(false)}
          tafelnummer={tafelnummer}
          drinkenRegels={drinkenRegels}
          etenRegels={etenRegels}
          aantalItems={aantalItems}
          totaal={totaal}
          totaalEten={totaalEten}
          totaalDrinken={totaalDrinken}
          voegToe={voegToe}
          verwijder={verwijder}
          startBetaling={startBetaling}
        />
      )}

      {betaalScherm === "keuze" && (
        <BetaalModal
          onClose={() => setBetaalScherm(null)}
          title="Kies betaalmethode"
          totaal={totaal}
          tafel={tafelnummer}
        >
          <BetaalOptie
            onClick={() => kiesBetaalmethode("ideal")}
            icon="🏦"
            label="iDEAL"
            sub="Direct via je bank"
          />
          <BetaalOptie
            onClick={() => kiesBetaalmethode("creditcard")}
            icon={<CreditCard size={24} />}
            label="Creditcard"
            sub="Visa · Mastercard · Amex"
          />
          <BetaalOptie
            onClick={() => kiesBetaalmethode("apple")}
            icon={<Smartphone size={24} />}
            label="Apple Pay"
            sub="Snel & veilig"
          />
          <BetaalOptie
            onClick={() => kiesBetaalmethode("google")}
            icon={<Smartphone size={24} />}
            label="Google Pay"
            sub="Snel & veilig"
          />
        </BetaalModal>
      )}

      {betaalScherm === "ideal" && (
        <BetaalModal
          onClose={() => setBetaalScherm("keuze")}
          title="Kies je bank"
          totaal={totaal}
          tafel={tafelnummer}
          backLabel="← Andere methode"
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "0.5rem",
            }}
          >
            {IDEAL_BANKEN.map((bank) => (
              <button
                key={bank}
                onClick={() => kiesBank(bank)}
                style={{
                  padding: "1rem 0.75rem",
                  background: "white",
                  border: "1px solid rgba(44,95,124,0.2)",
                  borderRadius: "10px",
                  color: "#1a3a52",
                  fontFamily: "sans-serif",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                {bank}
              </button>
            ))}
          </div>
        </BetaalModal>
      )}

      {betaalScherm === "verwerken" && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(26,58,82,0.85)",
            backdropFilter: "blur(8px)",
            zIndex: 50,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
          }}
        >
          <div style={{ textAlign: "center", color: "white" }}>
            <Loader
              size={56}
              style={{
                animation: "spin 1s linear infinite",
                margin: "0 auto 1.5rem",
              }}
            />
            <h3
              style={{
                fontSize: "1.5rem",
                fontStyle: "italic",
                marginBottom: "0.5rem",
              }}
            >
              Betaling wordt verwerkt
            </h3>
            <p style={{ fontFamily: "sans-serif", opacity: 0.8 }}>
              Een moment geduld...
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ============ DISPLAY SCHERM ============
function DisplayScherm({ type, titel, icon, accent, onUitloggen }) {
  const { bonnen, updateStatus, verwijderBon, wisType } = useBonnen();
  const [, setTikker] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTikker((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const eigenBonnen = bonnen.filter((b) => b.type === type);
  const nieuweBonnen = eigenBonnen
    .filter((b) => b.status === "nieuw")
    .sort((a, b) => a.tijdstempel - b.tijdstempel);
  const inBehandeling = eigenBonnen
    .filter((b) => b.status === "bezig")
    .sort((a, b) => a.tijdstempel - b.tijdstempel);
  const klaarBonnen = eigenBonnen
    .filter((b) => b.status === "klaar")
    .sort((a, b) => b.tijdstempel - a.tijdstempel);

  const wisAlles = () => {
    if (window.confirm("Alle " + titel.toLowerCase() + "-bonnen wissen?"))
      wisType(type);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f1419",
        color: "#fff",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <style>{`
        @keyframes pulseDot { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes slideInBon { from{transform:translateY(-20px); opacity:0} to{transform:translateY(0); opacity:1} }
        .nieuw-bon { animation: slideInBon 0.4s ease-out; }
        .scrollcol::-webkit-scrollbar { width: 6px; }
        .scrollcol::-webkit-scrollbar-thumb { background: #333; border-radius: 3px; }
      `}</style>

      <header
        style={{
          background: "#1a1f26",
          padding: "1rem 1.5rem",
          borderBottom: `3px solid ${accent}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <div
            style={{
              background: accent,
              padding: "8px 14px",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            {icon}
            <span
              style={{
                fontSize: "1.25rem",
                fontWeight: 800,
                letterSpacing: "0.1em",
              }}
            >
              {titel}
            </span>
          </div>
          <div style={{ fontSize: "0.85rem", color: "#888" }}>
            J. van Roon · Noordwijk
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            fontSize: "0.85rem",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              color: "#4caf50",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#4caf50",
                display: "inline-block",
                animation: "pulseDot 2s infinite",
              }}
            />
            LIVE
          </div>
          <span style={{ color: "#666" }}>{eigenBonnen.length} bonnen</span>
          <button
            onClick={wisAlles}
            style={{
              background: "transparent",
              border: "1px solid #5a2020",
              color: "#c47b7b",
              padding: "6px 10px",
              borderRadius: "6px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "0.8rem",
            }}
          >
            <Trash2 size={14} /> Wis alles
          </button>
          <button
            onClick={onUitloggen}
            style={{
              background: "transparent",
              border: "1px solid #444",
              color: "#aaa",
              padding: "6px 10px",
              borderRadius: "6px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "0.8rem",
            }}
          >
            <LogOut size={14} /> Uitloggen
          </button>
        </div>
      </header>

      {eigenBonnen.length === 0 ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "6rem 2rem",
            textAlign: "center",
            color: "#555",
          }}
        >
          <Bell size={64} style={{ marginBottom: "1rem", opacity: 0.3 }} />
          <h3
            style={{
              fontSize: "1.5rem",
              fontWeight: 600,
              marginBottom: "0.5rem",
              color: "#888",
            }}
          >
            Geen bestellingen
          </h3>
          <p style={{ color: "#666", maxWidth: "400px" }}>
            Nieuwe bestellingen verschijnen hier automatisch.
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "1px",
            background: "#1a1f26",
            minHeight: "calc(100vh - 80px)",
          }}
        >
          <Kolom
            titel="Nieuw"
            badge={nieuweBonnen.length}
            icon={<Bell size={18} />}
            kleur="#e76f51"
          >
            {nieuweBonnen.map((bon) => (
              <BonKaart
                key={bon.id}
                bon={bon}
                accent={accent}
                acties={[
                  {
                    label: "IN VOORBEREIDING",
                    onClick: () => updateStatus(bon.id, "bezig"),
                    kleur: "#f59e0b",
                    icon: <Clock size={16} />,
                  },
                ]}
                extraClass="nieuw-bon"
              />
            ))}
            {nieuweBonnen.length === 0 && <LegeKolom tekst="Geen nieuwe" />}
          </Kolom>

          <Kolom
            titel="In voorbereiding"
            badge={inBehandeling.length}
            icon={<Clock size={18} />}
            kleur="#f59e0b"
          >
            {inBehandeling.map((bon) => (
              <BonKaart
                key={bon.id}
                bon={bon}
                accent={accent}
                acties={[
                  {
                    label: "KLAAR",
                    onClick: () => updateStatus(bon.id, "klaar"),
                    kleur: "#10b981",
                    icon: <CheckCircle2 size={16} />,
                  },
                  {
                    label: "↩",
                    onClick: () => updateStatus(bon.id, "nieuw"),
                    kleur: "transparent",
                    klein: true,
                  },
                ]}
              />
            ))}
            {inBehandeling.length === 0 && (
              <LegeKolom tekst="Niets in behandeling" />
            )}
          </Kolom>

          <Kolom
            titel="Klaar"
            badge={klaarBonnen.length}
            icon={<CheckCircle2 size={18} />}
            kleur="#10b981"
          >
            {klaarBonnen.map((bon) => (
              <BonKaart
                key={bon.id}
                bon={bon}
                accent={accent}
                klaar
                acties={[
                  {
                    label: "ARCHIVEER",
                    onClick: () => verwijderBon(bon.id),
                    kleur: "#666",
                    icon: <Trash2 size={16} />,
                  },
                ]}
              />
            ))}
            {klaarBonnen.length === 0 && <LegeKolom tekst="Nog niets klaar" />}
          </Kolom>
        </div>
      )}
    </div>
  );
}

function Kolom({ titel, badge, icon, kleur, children }) {
  return (
    <div
      style={{
        background: "#0f1419",
        display: "flex",
        flexDirection: "column",
        minHeight: "500px",
      }}
    >
      <div
        style={{
          padding: "1rem",
          borderBottom: `2px solid ${kleur}`,
          background: "#1a1f26",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            color: kleur,
          }}
        >
          {icon}
          <span
            style={{
              fontWeight: 700,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              fontSize: "0.9rem",
            }}
          >
            {titel}
          </span>
        </div>
        <span
          style={{
            background: kleur,
            color: "white",
            padding: "2px 10px",
            borderRadius: "999px",
            fontSize: "0.85rem",
            fontWeight: 700,
            minWidth: "28px",
            textAlign: "center",
          }}
        >
          {badge}
        </span>
      </div>
      <div
        className="scrollcol"
        style={{
          flex: 1,
          padding: "1rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
          overflowY: "auto",
          maxHeight: "calc(100vh - 160px)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function LegeKolom({ tekst }) {
  return (
    <div
      style={{
        color: "#444",
        fontStyle: "italic",
        textAlign: "center",
        padding: "2rem 0",
        fontSize: "0.85rem",
      }}
    >
      {tekst}
    </div>
  );
}

function BonKaart({ bon, accent, acties, extraClass = "", klaar = false }) {
  const minutenGeleden = Math.floor((Date.now() - bon.tijdstempel) / 60000);
  const secondenGeleden = Math.floor((Date.now() - bon.tijdstempel) / 1000);
  const tijdLabel =
    minutenGeleden < 1 ? `${secondenGeleden}s` : `${minutenGeleden} min`;
  const ouderdom = minutenGeleden;
  const urgent = !klaar && ouderdom >= 10;
  const middel = !klaar && ouderdom >= 5 && ouderdom < 10;
  const randKleur = klaar
    ? "#10b981"
    : urgent
    ? "#dc2626"
    : middel
    ? "#f59e0b"
    : accent;

  return (
    <div
      className={extraClass}
      style={{
        background: "#1a1f26",
        borderLeft: `5px solid ${randKleur}`,
        borderRadius: "8px",
        padding: "1rem",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        opacity: klaar ? 0.7 : 1,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "0.5rem",
          gap: "0.5rem",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <div
            style={{
              background: accent,
              color: "white",
              padding: "4px 12px",
              borderRadius: "6px",
              fontSize: "1.25rem",
              fontWeight: 800,
              alignSelf: "flex-start",
            }}
          >
            TAFEL {bon.tafel}
          </div>
          <span
            style={{
              fontSize: "0.7rem",
              color: "#666",
              fontFamily: "monospace",
            }}
          >
            #{bon.nummer}
          </span>
        </div>
        <div style={{ textAlign: "right" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              background: urgent ? "#dc2626" : middel ? "#f59e0b" : "#262d36",
              color: urgent || middel ? "white" : "#aaa",
              padding: "4px 8px",
              borderRadius: "6px",
              fontSize: "0.85rem",
              fontWeight: 700,
            }}
          >
            <Clock size={12} /> {tijdLabel}
          </div>
          <div style={{ fontSize: "0.7rem", color: "#666", marginTop: "4px" }}>
            {bon.tijd}
          </div>
        </div>
      </div>

      <div
        style={{
          background: "#0f1419",
          borderRadius: "6px",
          padding: "0.75rem",
          marginBottom: "0.75rem",
        }}
      >
        {bon.regels.map(({ item, aantal }) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "0.5rem",
              padding: "4px 0",
            }}
          >
            <span
              style={{
                background: accent,
                color: "white",
                minWidth: "32px",
                height: "32px",
                borderRadius: "6px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "0.95rem",
                flexShrink: 0,
              }}
            >
              {aantal}×
            </span>
            <div style={{ flex: 1, paddingTop: "4px" }}>
              <div style={{ fontWeight: 600, color: "#fff" }}>{item.naam}</div>
              {item.omschrijving && (
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "#888",
                    marginTop: "2px",
                  }}
                >
                  {item.omschrijving}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "0.5rem" }}>
        {acties.map((a, i) => (
          <button
            key={i}
            onClick={a.onClick}
            style={{
              flex: a.klein ? "0 0 auto" : 1,
              padding: a.klein ? "8px 12px" : "10px 14px",
              background: a.kleur,
              color: "white",
              border: a.kleur === "transparent" ? "1px solid #444" : "none",
              borderRadius: "6px",
              fontSize: "0.9rem",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              letterSpacing: "0.05em",
            }}
          >
            {a.icon}
            {a.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ============ SHARED ============
function FlexRow({ l, r }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "2px 0",
      }}
    >
      <span>{l}</span>
      <span>{r}</span>
    </div>
  );
}

function TabButton({ active, onClick, icon, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        padding: "0.75rem 1rem",
        whiteSpace: "nowrap",
        background: active ? "#2c5f7c" : "white",
        color: active ? "white" : "#2c5f7c",
        border: "1px solid #2c5f7c",
        borderRadius: "10px",
        fontFamily: "sans-serif",
        fontWeight: active ? 700 : 500,
        fontSize: "0.95rem",
        cursor: "pointer",
      }}
    >
      {icon}
      {children}
    </button>
  );
}

function FilterChips({ opties, actief, onClick }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "0.5rem",
        overflowX: "auto",
        paddingBottom: "0.5rem",
      }}
      className="scrollbar-thin"
    >
      {opties.map((s) => (
        <button
          key={s}
          onClick={() => onClick(s)}
          style={{
            padding: "0.5rem 1rem",
            borderRadius: "999px",
            whiteSpace: "nowrap",
            background: actief === s ? "#2c5f7c" : "white",
            color: actief === s ? "white" : "#2c5f7c",
            border: "1px solid #2c5f7c",
            fontSize: "0.85rem",
            fontFamily: "sans-serif",
            fontWeight: actief === s ? 700 : 500,
            cursor: "pointer",
          }}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

function Tablijst({
  items,
  chips,
  actief,
  setActief,
  bestelling,
  voegToe,
  verwijder,
  maakSubtitel,
  maakBadge,
}) {
  return (
    <>
      <FilterChips opties={chips} actief={actief} onClick={setActief} />
      <p
        style={{
          color: "#5a7a8c",
          fontSize: "0.85rem",
          fontStyle: "italic",
          margin: "0.5rem 0 1rem",
        }}
      >
        {items.length} {items.length === 1 ? "item" : "items"}
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "0.75rem",
        }}
      >
        {items.map((item, i) => (
          <ItemKaart
            key={item.id}
            item={item}
            index={i}
            aantal={bestelling[item.id]?.aantal || 0}
            onAdd={() => voegToe(item)}
            onRemove={() => verwijder(item.id)}
            subtitel={maakSubtitel(item)}
            badge={maakBadge ? maakBadge(item) : null}
          />
        ))}
      </div>
    </>
  );
}

function ItemKaart({ item, aantal, onAdd, onRemove, index, subtitel, badge }) {
  return (
    <div
      className="card-anim"
      style={{
        padding: "1rem",
        borderRadius: "12px",
        background:
          aantal > 0
            ? "linear-gradient(135deg, #fff 0%, #e8f4f8 100%)"
            : "white",
        border:
          aantal > 0 ? "2px solid #2c5f7c" : "1px solid rgba(44,95,124,0.15)",
        animationDelay: `${Math.min(index * 0.02, 0.5)}s`,
        boxShadow:
          aantal > 0
            ? "0 4px 16px rgba(44,95,124,0.15)"
            : "0 2px 8px rgba(26,58,82,0.04)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "0.75rem",
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "0.25rem",
              flexWrap: "wrap",
            }}
          >
            <h3
              style={{
                color: "#1a3a52",
                fontWeight: 700,
                fontSize: "1rem",
                fontFamily: "sans-serif",
              }}
            >
              {item.naam}
            </h3>
            {badge && (
              <span
                style={{
                  fontSize: "0.7rem",
                  color: "#5a7a8c",
                  background: "rgba(44,95,124,0.1)",
                  padding: "2px 6px",
                  borderRadius: "3px",
                  fontFamily: "sans-serif",
                  fontWeight: 600,
                }}
              >
                {badge}
              </span>
            )}
          </div>
          <p
            style={{
              color: "#2c5f7c",
              fontSize: "0.85rem",
              fontStyle: "italic",
            }}
          >
            {subtitel}
          </p>
          <p
            style={{
              color: "#1a3a52",
              fontSize: "1.15rem",
              fontWeight: 700,
              marginTop: "0.4rem",
              fontFamily: "sans-serif",
            }}
          >
            €{item.prijs.toFixed(2)}
          </p>
        </div>
        <Knoppen aantal={aantal} onAdd={onAdd} onRemove={onRemove} />
      </div>
    </div>
  );
}

function Knoppen({ aantal, onAdd, onRemove }) {
  if (aantal > 0) {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
        <button
          onClick={onRemove}
          style={{
            background: "rgba(231,111,81,0.15)",
            color: "#e76f51",
            width: "32px",
            height: "32px",
            borderRadius: "6px",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <Minus size={16} />
        </button>
        <span
          style={{
            color: "#1a3a52",
            fontWeight: 700,
            minWidth: "20px",
            textAlign: "center",
            fontFamily: "sans-serif",
          }}
        >
          {aantal}
        </span>
        <button
          onClick={onAdd}
          style={{
            background: "#2c5f7c",
            color: "white",
            width: "32px",
            height: "32px",
            borderRadius: "6px",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <Plus size={16} />
        </button>
      </div>
    );
  }
  return (
    <button
      onClick={onAdd}
      style={{
        background: "#2c5f7c",
        color: "white",
        width: "40px",
        height: "40px",
        borderRadius: "8px",
        border: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
      }}
    >
      <Plus size={20} />
    </button>
  );
}

function Winkelwagen({
  onClose,
  tafelnummer,
  drinkenRegels,
  etenRegels,
  aantalItems,
  totaal,
  totaalEten,
  totaalDrinken,
  voegToe,
  verwijder,
  startBetaling,
}) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(26,58,82,0.6)",
        backdropFilter: "blur(4px)",
        zIndex: 40,
        display: "flex",
        justifyContent: "flex-end",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "440px",
          height: "100%",
          background: "#fdfaf2",
          padding: "1.5rem",
          display: "flex",
          flexDirection: "column",
          animation: "slideRight 0.3s ease-out",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1rem",
          }}
        >
          <h2
            style={{
              color: "#1a3a52",
              fontSize: "1.5rem",
              fontStyle: "italic",
            }}
          >
            Jouw bestelling
          </h2>
          <button
            onClick={onClose}
            style={{
              color: "#2c5f7c",
              background: "none",
              border: "none",
              cursor: "pointer",
            }}
          >
            <X size={24} />
          </button>
        </div>
        <div
          style={{
            background: "rgba(44,95,124,0.08)",
            padding: "0.75rem",
            borderRadius: "8px",
            marginBottom: "1rem",
            fontFamily: "sans-serif",
            fontSize: "0.85rem",
            color: "#1a3a52",
          }}
        >
          Tafel <strong>{tafelnummer}</strong> · J. van Roon
        </div>

        {aantalItems === 0 ? (
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
            }}
          >
            <div>
              <Beer
                size={48}
                style={{ color: "#5a7a8c", margin: "0 auto 1rem" }}
              />
              <p style={{ color: "#5a7a8c", fontStyle: "italic" }}>
                Nog niets besteld
              </p>
            </div>
          </div>
        ) : (
          <>
            <div
              style={{ flex: 1, overflowY: "auto", marginBottom: "1rem" }}
              className="scrollbar-thin"
            >
              {drinkenRegels.length > 0 && (
                <div style={{ marginBottom: "1rem" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      marginBottom: "0.5rem",
                      color: "#2c5f7c",
                      fontFamily: "sans-serif",
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    <Wine size={14} /> Drinken
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.5rem",
                    }}
                  >
                    {drinkenRegels.map((r) => (
                      <BestelRegel
                        key={r.item.id}
                        regel={r}
                        onAdd={() => voegToe(r.item)}
                        onRemove={() => verwijder(r.item.id)}
                      />
                    ))}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginTop: "0.5rem",
                      fontFamily: "sans-serif",
                      fontSize: "0.85rem",
                      color: "#5a7a8c",
                    }}
                  >
                    <span>Subtotaal drinken</span>
                    <span>€{totaalDrinken.toFixed(2)}</span>
                  </div>
                </div>
              )}
              {etenRegels.length > 0 && (
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      marginBottom: "0.5rem",
                      color: "#c87e3c",
                      fontFamily: "sans-serif",
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    <UtensilsCrossed size={14} /> Eten
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.5rem",
                    }}
                  >
                    {etenRegels.map((r) => (
                      <BestelRegel
                        key={r.item.id}
                        regel={r}
                        onAdd={() => voegToe(r.item)}
                        onRemove={() => verwijder(r.item.id)}
                      />
                    ))}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginTop: "0.5rem",
                      fontFamily: "sans-serif",
                      fontSize: "0.85rem",
                      color: "#5a7a8c",
                    }}
                  >
                    <span>Subtotaal eten</span>
                    <span>€{totaalEten.toFixed(2)}</span>
                  </div>
                </div>
              )}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1rem",
                paddingTop: "1rem",
                borderTop: "1px dashed rgba(44,95,124,0.3)",
              }}
            >
              <span
                style={{
                  color: "#1a3a52",
                  fontSize: "1.1rem",
                  fontFamily: "sans-serif",
                }}
              >
                Totaal
              </span>
              <span
                style={{
                  color: "#1a3a52",
                  fontSize: "1.75rem",
                  fontWeight: 700,
                }}
              >
                €{totaal.toFixed(2)}
              </span>
            </div>
            <button
              onClick={startBetaling}
              style={{
                width: "100%",
                padding: "1rem",
                background: "linear-gradient(135deg, #2c5f7c 0%, #1a3a52 100%)",
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontSize: "1rem",
                fontWeight: 700,
                fontFamily: "sans-serif",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                boxShadow: "0 8px 24px rgba(26,58,82,0.25)",
              }}
            >
              AFREKENEN · €{totaal.toFixed(2)} <ArrowRight size={20} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function BestelRegel({ regel, onAdd, onRemove }) {
  const { item, aantal } = regel;
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0.6rem 0.75rem",
        borderRadius: "8px",
        background: "white",
        border: "1px solid rgba(44,95,124,0.15)",
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          style={{
            color: "#1a3a52",
            fontWeight: 700,
            fontFamily: "sans-serif",
            fontSize: "0.9rem",
          }}
        >
          {item.naam}
        </p>
        <p
          style={{
            color: "#5a7a8c",
            fontSize: "0.75rem",
            fontFamily: "sans-serif",
          }}
        >
          €{item.prijs.toFixed(2)} p/s
        </p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
        <button
          onClick={onRemove}
          style={{
            background: "rgba(231,111,81,0.15)",
            color: "#e76f51",
            width: "28px",
            height: "28px",
            borderRadius: "6px",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <Minus size={14} />
        </button>
        <span
          style={{
            color: "#1a3a52",
            fontWeight: 700,
            minWidth: "18px",
            textAlign: "center",
            fontFamily: "sans-serif",
            fontSize: "0.9rem",
          }}
        >
          {aantal}
        </span>
        <button
          onClick={onAdd}
          style={{
            background: "#2c5f7c",
            color: "white",
            width: "28px",
            height: "28px",
            borderRadius: "6px",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}

function KlantBonnetje({ bon, kleur, icon, label }) {
  return (
    <div
      style={{
        background: "#fffaf0",
        color: "#1a3a52",
        padding: "1.5rem 1.25rem",
        fontFamily: '"Courier New", monospace',
        fontSize: "0.85rem",
        boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        borderTop: `4px solid ${kleur}`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "0.75rem",
        }}
      >
        <div
          style={{
            background: kleur,
            color: "white",
            padding: "4px 8px",
            borderRadius: "4px",
            display: "flex",
            alignItems: "center",
            gap: "4px",
            fontFamily: "Georgia, serif",
            fontSize: "0.8rem",
            fontWeight: 700,
          }}
        >
          {icon} {label}
        </div>
        <span style={{ fontSize: "0.75rem" }}>#{bon.nummer}</span>
      </div>
      <div style={{ textAlign: "center", marginBottom: "0.5rem" }}>
        <p
          style={{
            fontFamily: "Georgia, serif",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: "0.95rem",
          }}
        >
          Strandpaviljoen J. van Roon
        </p>
      </div>
      <div
        style={{
          borderTop: "1px dashed #1a3a52",
          borderBottom: "1px dashed #1a3a52",
          padding: "6px 0",
          margin: "8px 0",
          fontSize: "0.75rem",
        }}
      >
        <FlexRow l="Tafel:" r={<strong>{bon.tafel}</strong>} />
        <FlexRow l="Tijd:" r={`${bon.datum} ${bon.tijd}`} />
      </div>
      <div style={{ margin: "8px 0" }}>
        {bon.regels.map(({ item, aantal }) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "2px 0",
              gap: "8px",
            }}
          >
            <span>
              {aantal}×{" "}
              {item.naam.length > 22
                ? item.naam.slice(0, 20) + ".."
                : item.naam}
            </span>
            <span style={{ whiteSpace: "nowrap" }}>
              €{(aantal * item.prijs).toFixed(2)}
            </span>
          </div>
        ))}
      </div>
      <div
        style={{
          borderTop: "2px solid #1a3a52",
          paddingTop: "6px",
          marginTop: "8px",
          display: "flex",
          justifyContent: "space-between",
          fontWeight: "bold",
        }}
      >
        <span>Subtotaal</span>
        <span>€{bon.totaal.toFixed(2)}</span>
      </div>
    </div>
  );
}

function BetaalModal({ children, onClose, title, totaal, tafel, backLabel }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(26,58,82,0.7)",
        backdropFilter: "blur(6px)",
        zIndex: 50,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "480px",
          background: "#fdfaf2",
          borderRadius: "20px 20px 0 0",
          padding: "1.5rem",
          maxHeight: "85vh",
          overflowY: "auto",
          animation: "slideIn 0.3s ease-out",
        }}
        className="scrollbar-thin"
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "0.5rem",
          }}
        >
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              color: "#2c5f7c",
              fontFamily: "sans-serif",
              fontSize: "0.85rem",
              cursor: "pointer",
            }}
          >
            {backLabel || "← Terug"}
          </button>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              color: "#2c5f7c",
              cursor: "pointer",
            }}
          >
            <X size={20} />
          </button>
        </div>
        <h2
          style={{
            color: "#1a3a52",
            fontSize: "1.5rem",
            fontStyle: "italic",
            marginBottom: "0.25rem",
          }}
        >
          {title}
        </h2>
        <p
          style={{
            color: "#5a7a8c",
            fontFamily: "sans-serif",
            fontSize: "0.85rem",
            marginBottom: "1.25rem",
          }}
        >
          Tafel {tafel} · Totaal{" "}
          <strong style={{ color: "#1a3a52" }}>€{totaal.toFixed(2)}</strong>
        </p>
        <div
          style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function BetaalOptie({ onClick, icon, label, sub }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        padding: "1rem",
        background: "white",
        border: "1px solid rgba(44,95,124,0.2)",
        borderRadius: "12px",
        cursor: "pointer",
        textAlign: "left",
        width: "100%",
      }}
    >
      <div
        style={{
          width: "48px",
          height: "48px",
          borderRadius: "10px",
          background: "rgba(44,95,124,0.1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#2c5f7c",
          fontSize: "1.5rem",
        }}
      >
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <p
          style={{
            color: "#1a3a52",
            fontWeight: 700,
            fontFamily: "sans-serif",
            fontSize: "1rem",
          }}
        >
          {label}
        </p>
        <p
          style={{
            color: "#5a7a8c",
            fontSize: "0.8rem",
            fontFamily: "sans-serif",
          }}
        >
          {sub}
        </p>
      </div>
      <ArrowRight size={20} style={{ color: "#2c5f7c" }} />
    </button>
  );
}
