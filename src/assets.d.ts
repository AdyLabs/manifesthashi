declare module "*.jpg" { const src: string; export default src; }
declare module "virtual:art-sizes" { const sizes: Record<string, [number, number]>; export default sizes; }
