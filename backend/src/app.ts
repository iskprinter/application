import path from 'node:path';
import fs from 'node:fs/promises';
import url from 'node:url';

import cors from 'cors';
import env from 'env-var';
import
express,
{
  NextFunction,
  Request,
  Response,
  Router,
}
  from 'express';
import { pinoHttp } from 'pino-http';

import startServer from '#src/bin/startServer';
import { MongoDatabase } from '#src/databases/index';
import loadRoutes from '#src/routes/index';
import { HttpError } from '#src/errors/index';
import log from '#src/tools/log';
import {
  CharacterData,
  ConstellationData,
  EsiRequestData,
  MarketGroupData,
  OrderData,
  RecommendedTradeData,
  RegionData,
  StationData,
  SystemData,
  TokenData,
  TransactionData,
  TypeData
} from '#src/models/index';
import {
  AuthService,
  // DataProxy,
  EsiService,
  TradeRecommender
} from '#src/services/index';
import {
  AuthController,
  HealthcheckController,
  ProfileController,
  StationTradingController
} from './controllers/index.js';
import StructureData from './models/StructureData.js';
import ValidationController from './controllers/ValidationController.js';
import recommendedTrades from './routes/recommended-trades/index.js';

async function main(): Promise<void> {

  const database = new MongoDatabase()
  await database.connect();

  const app = express()

  // Enable CORS
  app.use(cors({ origin: env.get('FRONTEND_URLS').required().asString().split(",") }));

  // Enable pino logging
  const logger = pinoHttp();
  app.use(logger);

  // Enable body parsing
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));

  // Load Collections
  const charactersCollection = database.getCollection<CharacterData>('characters');
  const constellationsCollection = database.getCollection<ConstellationData>('constellations');
  const esiRequestCollection = database.getCollection<EsiRequestData>('esiRequests');
  const groupsCollection = database.getCollection<MarketGroupData>('marketGroups');
  const ordersCollection = database.getCollection<OrderData>('orders');
  const recommendedTradesCollection = database.getCollection<RecommendedTradeData>('recommendedTrades');
  const regionsCollection = database.getCollection<RegionData>('regions');
  const stationsCollection = database.getCollection<StationData>('stations');
  const structuresCollection = database.getCollection<StructureData>('structures');
  const systemsCollection = database.getCollection<SystemData>('systems');
  const typesCollection = database.getCollection<TypeData>('types');
  const tokensCollection = database.getCollection<TokenData>('tokens');
  const transactionsCollection = database.getCollection<TransactionData>('transactions');

  // Create indexes, if necessary
  await Promise.all([
    charactersCollection.createIndex({ character_id: 1 }),
    constellationsCollection.createIndex({ constellation_id: 1 }),
    esiRequestCollection.createIndex({ requestId: 1 }),
    groupsCollection.createIndex({ market_group_id: 1 }),
    ordersCollection.createIndex({ order_id: 1 }),
    recommendedTradesCollection.createIndex({ characterId: 1 }),
    regionsCollection.createIndex({ region_id: 1 }),
    stationsCollection.createIndex({ station_id: 1 }),
    structuresCollection.createIndex({ structure_id: 1 }),
    systemsCollection.createIndex({ system_id: 1 }),
    typesCollection.createIndex({ type_id: 1 }),
    tokensCollection.createIndex({ accessToken: 1 }),
    transactionsCollection.createIndex({ characterId: 1 }),
  ]);

  // Load Services
  const authService = new AuthService(tokensCollection);
  const esiService = new EsiService(esiRequestCollection);
  // const dataProxy = new DataProxy(
  //   esiService,
  //   charactersCollection,
  //   constellationsCollection,
  //   groupsCollection,
  //   ordersCollection,
  //   regionsCollection,
  //   stationsCollection,
  //   structuresCollection,
  //   systemsCollection,
  //   typesCollection,
  // );
  const tradeRecommender = new TradeRecommender(
    recommendedTradesCollection,
    transactionsCollection,
  )

  // Load Controllers
  const authController = new AuthController(authService, tokensCollection);
  const healthcheckController = new HealthcheckController();
  const profileController = new ProfileController(authService, esiService);
  const validationController = new ValidationController();
  const stationTradingController = new StationTradingController(
    authService,
    esiService,
    tradeRecommender,
  );

  // Load the application routes
  const apiRouter = Router();
  loadRoutes(
    apiRouter,
    authController,
    healthcheckController,
    profileController,
    validationController,
    stationTradingController,
  );
  app.use('/api', apiRouter);

  const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
  const frontendPath = env.get('FRONTEND_PATH').required().asString();
  const frontendDir = path.resolve(__dirname, frontendPath);
  app.use(express.static(frontendDir));
  app.get('/{*splat}', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next();
    }
    res.sendFile(path.join(frontendDir, 'index.html'), (err) => {
      if (err) next(err);
    });
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  app.use((err: any, req: Request, res: Response, next: NextFunction): void => {
    if (!err) {
      log.info(res);
      return next();
    }

    if (err instanceof HttpError) {
      res.status(err.statusCode).json(err.message);
      log.info(res);
      return;
    }

    log.error('Non-http error received. Returning 500.')
    res.sendStatus(500);
    log.info(res);
    log.error(err);
    return;
  });

  startServer(app);

}

if (process.argv[1] !== undefined) {
  const [importPath, firstArgPath] = await Promise.all([
    fs.realpath(url.fileURLToPath(import.meta.url)),
    fs.realpath(path.resolve(process.argv[1])),
  ]);
  const isMain =
    process.argv[1] !== undefined &&
    importPath === firstArgPath;
  if (isMain) {
    try {
      await main();
    } catch (err: any) {
      log.error(err);
      process.exit(1);
    }
  }
}
