declare module "*.json" {
  const value: any;
  export default value;
}

declare module "@/src/data/plants.json" {
  import { Plant } from "@/src/types";
  const plants: Plant[];
  export default plants;
}
