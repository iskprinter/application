// import { DataProxy } from "#src/services/index";
// import EveModel from "./EveModel.js";
// import Region from "./Region.js";
// import StationData from "./StationData.js";

// // eslint-disable-next-line @typescript-eslint/no-empty-interface
// interface Station extends StationData { }
// class Station extends EveModel implements StationData {
//   constructor(dataProxy: DataProxy, stationData: StationData) {
//     super(dataProxy);
//     Object.assign(this, stationData);
//   }

//   async getRegion(): Promise<Region> {
//     const constellation = (await this._dataProxy.getConstellations({ systems: this.system_id }))[0]
//     const region = await constellation.getRegion();
//     return region;
//   }
// }
// export default Station;
