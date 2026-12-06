declare module "*.jpg?inline" {
  const src: string;
  export default src;
}

declare module "*.webp?inline" {
  const src: string;
  export default src;
}

declare module "*.json" {
  const value: { version: string; name: string };
  export default value;
  export const version: string;
  export const name: string;
}
