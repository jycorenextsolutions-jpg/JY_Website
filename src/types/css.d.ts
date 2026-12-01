// Lets TypeScript (incl. TS 6+, where noUncheckedSideEffectImports is on by default)
// resolve side-effect stylesheet imports such as `import "./globals.css"`.
declare module "*.css";
