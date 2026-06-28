// Declaraciones de módulos para imports de estilos (side-effect y CSS modules).
declare module "*.css";

declare module "*.module.css" {
  const classes: { readonly [key: string]: string };
  export default classes;
}