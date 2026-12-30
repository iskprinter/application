import { Router } from 'express';

import {
  AuthController,
  HealthcheckController,
  ProfileController,
  StationTradingController,
} from '#src/controllers/index';
import ValidationController from '#src/controllers/ValidationController';
import loadCharacterRoutes from '#src/routes/characters/index';
import loadConstellationRoutes from '#src/routes/constellations/index';
import loadRecommendedTradesRoutes from '#src/routes/recommended-trades/index';
// import loadOrderRoutes from '#src/routes/orders/index';
import loadRegionRoutes from '#src/routes/regions/index';
import loadStationRoutes from '#src/routes/stations/index';
import loadStructureRoutes from '#src/routes/structures/index';
import loadSystemRoutes from '#src/routes/systems/index';
import loadTokenRoutes from '#src/routes/tokens/index';

export default function (
  router: Router,
  authController: AuthController,
  healthcheckController: HealthcheckController,
  profileController: ProfileController,
  validationController: ValidationController,
  stationTradingController: StationTradingController,
) {
  router.get('/readyz', healthcheckController.announceHealth());
  router.get('/livez', healthcheckController.announceHealth());
  loadCharacterRoutes(router, authController, profileController, stationTradingController, validationController);
  loadConstellationRoutes(router, stationTradingController, validationController);
  loadRecommendedTradesRoutes(router, authController, stationTradingController, validationController);
  // loadOrderRoutes(router, authController, stationTradingController, validationController);
  loadRegionRoutes(router, stationTradingController, validationController);
  loadStationRoutes(router, stationTradingController, validationController);
  loadStructureRoutes(router, authController, stationTradingController, validationController);
  loadSystemRoutes(router, stationTradingController, validationController);
  loadTokenRoutes(router, authController);
}
