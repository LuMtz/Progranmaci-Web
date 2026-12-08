import type { Request, Response } from "express";
import { UniqueConstraintError, ValidationError } from "sequelize";
import { Offer } from "../models/index.ts";
import { CreateOfferDto } from "../dtos/offerts/CreateOfferDto.ts";
import { generateSixDigitCode } from "../utils/generateCode.util.ts";

const MAX_CODE_ATTEMPTS = 10;

export async function createOffer(req: Request, res: Response){
  try {
    const [error, dto] = CreateOfferDto.create(req.body);
    if (error || !dto) {
      return res.status(400).json({ message: error });
    }

    for (let attempt = 0; attempt < MAX_CODE_ATTEMPTS; attempt++) {
      const code = generateSixDigitCode();

      try {
        const offer = await Offer.create({
          name: dto.name,
          code,
          discountPercentage: dto.discountPercentage,
          isUsed: false,
        });

        return res.status(201).json({
          id: offer.id,
          name: offer.name,
          code: offer.code,
          discountPercentage: offer.discountPercentage,
          isUsed: offer.isUsed,
        });
      } catch (err) {
        if (err instanceof UniqueConstraintError) {
          continue;
        }
        throw err;
      }
    }

    return res
      .status(409)
      .json({ message: "No se pudo generar un código único para la oferta" });
  } catch (err) {
    if (err instanceof ValidationError) {
      return res.status(400).json({ message: "Datos inválidos para la oferta" });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function getOffers(_req: Request, res: Response){
  try {
    const offers = await Offer.findAll({
      where: { isUsed: false },
      order: [["id", "ASC"]],
      attributes: ["id", "name", "code", "discountPercentage", "isUsed"],
    });

    return res.status(200).json(offers);
  } catch {
    return res.status(500).json({ message: "Internal server error" });
  }
}