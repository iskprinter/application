// import { DataProxy } from "#src/services/index";
// import EveModel from "./EveModel.js";
// import Region from "./Region.js";
// import StructureData from "./StructureData.js";

// // eslint-disable-next-line @typescript-eslint/no-empty-interface
// interface Structure extends StructureData { }
// class Structure extends EveModel implements StructureData {
//   constructor(dataProxy: DataProxy, structureData: StructureData) {
//     super(dataProxy);
//     Object.assign(this, structureData);
//   }

//   async getRegion(): Promise<Region> {
//     const constellation = (await this._dataProxy.getConstellations({ systems: this.solar_system_id }))[0]
//     const region = await constellation.getRegion();
//     return region;
//   }
// }
// export default Structure;
