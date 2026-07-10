/* golden-pipit-design v0.4 · tokens.js
 * Resolved SEMANTIC layer (light mode) with the GPG brand scales and the
 * one-step-darker mapping shift already applied. For no-build contexts:
 * Claude artifacts, plain HTML, HTML→PDF decks, email templates.
 * Components reference these names only — never literals.
 * Generated from tokens/*.css — regenerate if those change. */

export const primitives = {
  white: "#ffffff", black: "#000000",
  neutral: { 50:"#fafafa",100:"#f5f5f5",200:"#e5e5e5",300:"#d4d4d4",400:"#a3a3a3",500:"#737373",600:"#525252",700:"#404040",800:"#262626",900:"#171717",950:"#0a0a0a" },
  brand:   { 50:"#f5f7fa",100:"#ebf0f6",200:"#d8e1ed",300:"#bccbdf",400:"#94aac9",500:"#7a94b7",600:"#5c779e",700:"#49648a",800:"#3c516e",900:"#324258",950:"#0f1c2e" },
  gold:    { 50:"#fef6ec",100:"#fdedd9",200:"#f9dab4",300:"#f2bf7e",400:"#f5a623",500:"#cc7f00",600:"#a66500",700:"#8d5400",800:"#744300",900:"#603600",950:"#432300" },
  teal:    { 50:"#f3f9f6",100:"#e7f2ee",200:"#d0e6dd",300:"#afd3c5",400:"#7db7a2",500:"#5ca28b",600:"#34876e",700:"#0f6e56",800:"#1b5d4a",900:"#1b4b3c",950:"#073428" },
  red:     { 50:"#fef2f2",100:"#fee2e2",300:"#fca5a5",500:"#ef4444",600:"#dc2626",700:"#b91c1c" },
  yellow:  { 50:"#fefce8",100:"#fef9c3",500:"#eab308",600:"#ca8a04",700:"#a16207",800:"#854d0e" },
  green:   { 50:"#f0fdf4",100:"#dcfce7",500:"#22c55e",600:"#16a34a",700:"#15803d" },
};

const p = primitives;

export const T = {
  text: {
    primary: p.neutral[900], primaryOnBrand: p.white,
    secondary: p.neutral[700], secondaryOnBrand: p.brand[200],
    tertiary: p.neutral[600], tertiaryOnBrand: p.brand[200],
    quaternary: p.neutral[500], white: p.white,
    placeholder: p.neutral[500],
    brandPrimary: p.brand[900],
    brandSecondary: p.brand[700],          // GPG shift target unchanged
    brandTertiary: p.brand[700],           // GPG shift: 600 → 700
    errorPrimary: p.red[600], warningPrimary: p.yellow[600], successPrimary: p.green[600],
  },
  border: {
    primary: p.neutral[300], secondary: p.neutral[200], tertiary: p.neutral[100],
    brand: p.brand[600],                    // GPG shift: 500 → 600
    error: p.red[500], errorSubtle: p.red[300],
  },
  fg: {
    primary: p.neutral[900], secondary: p.neutral[700], tertiary: p.neutral[600],
    quaternary: p.neutral[400], white: p.white,
    brandPrimary: p.brand[600], errorSecondary: p.red[500],
    successSecondary: p.green[500], warningSecondary: p.yellow[500],
  },
  bg: {
    primary: p.white, primaryHover: p.neutral[50], primarySolid: p.neutral[950],
    secondary: p.neutral[50], secondaryHover: p.neutral[100],
    tertiary: p.neutral[100], quaternary: p.neutral[200],
    overlay: p.neutral[950],
    brandPrimary: p.brand[50], brandSecondary: p.brand[100],
    brandSolid: p.brand[700],               // GPG shift: 600 → 700
    brandSolidHover: p.brand[800],          // GPG shift: 700 → 800
    brandSection: p.brand[800], brandSectionSubtle: p.brand[700],
    errorPrimary: p.red[50], errorSolid: p.red[600],
    warningPrimary: p.yellow[50], warningSolid: p.yellow[600],
    successPrimary: p.green[50], successSolid: p.green[600],
  },
  radius: { xxs:2, xs:4, sm:6, md:8, lg:10, xl:12, "2xl":16, full:9999 },
  spacing:{ xxs:2, xs:4, sm:6, md:8, lg:12, xl:16, "2xl":20, "3xl":24, "4xl":32, "5xl":40, "6xl":48 },
  shadow: { xs: "0 1px 2px 0 rgb(10 10 10 / 0.05)" },
  font: {
    family: '"Geist","Inter",ui-sans-serif,-apple-system,"Segoe UI",Helvetica,Arial,sans-serif',
    weights: { regular:400, medium:500, semibold:600, bold:700 },
    /* Text scale: [size, lineHeight] px */
    text: { xl:[20,30], lg:[18,28], md:[16,24], sm:[14,20], xs:[12,18] },
    display: { sm:[30,38], xs:[24,32] },
  },
};

export default T;
