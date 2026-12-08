import { Router } from "express";
import { createOffer, getOffers } from "../controllers/offers.controller.ts";

const offersRouter = Router();

offersRouter.post("/", createOffer);
offersRouter.get("/", getOffers);

export default offersRouter;
