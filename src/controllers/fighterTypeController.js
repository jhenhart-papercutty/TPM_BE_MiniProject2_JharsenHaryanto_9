import prisma from "../utils/prismaClient.js";
import { SendSuccess } from "../utils/response.js";

export default class FighterTypeController {
    static async GetAll(req, res, next) {
        try {
            const types = await prisma.fighterType.findMany({
                include: {
                    _count: { select: { fighters: true } },
                },
                orderBy: { id: "asc" },
            });
            return SendSuccess(res, 200, "Fighter types retrieved", types);
        } catch (error) {
            next(error);
        }
    }

    static async GetById(req, res, next) {
        try {
            const searchId = Number(req.params.id);
            if (!Number.isInteger(searchId)) {
                const err = new Error("Invalid type ID");
                err.statusCode = 400;
                throw err;
            }

            const fighterType = await prisma.fighterType.findUnique({
                where: { id: searchId },
                include: { fighters: true },
            });

            if (!fighterType) {
                const err = new Error("Fighter type not found");
                err.statusCode = 404;
                throw err;
            }

            return SendSuccess(res, 200, "Fighter type retrieved", fighterType);
        } catch (error) {
            next(error);
        }
    }

    static async Create(req, res, next) {
        try {
            const name = String(req.body.name).trim();
            const newType = await prisma.fighterType.create({
                data: { name },
            });
            return SendSuccess(res, 201, "Fighter type created", newType);
        } catch (error) {
            next(error);
        }
    }

    static async Update(req, res, next) {
        try {
            const searchId = Number(req.params.id);
            const name = String(req.body.name).trim();

            const updatedType = await prisma.fighterType.update({
                where: { id: searchId },
                data: { name },
            });
            return SendSuccess(res, 200, "Fighter type updated", updatedType);
        } catch (error) {
            next(error);
        }
    }

    static async Delete(req, res, next) {
        try {
            const searchId = Number(req.params.id);
            await prisma.fighterType.delete({
                where: { id: searchId },
            });
            return res.status(204).send();
        } catch (error) {
            next(error);
        }
    }
}