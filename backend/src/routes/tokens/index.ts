import { Router } from 'express';
import { AuthController } from '#src/controllers/index';
import v0 from './v0.js';

export default function (
  router: Router,
  authController: AuthController
) {
  const v0Router = Router();
  v0(router, authController);
  router.use('/v0', v0Router);
}
