import { SendSuccess } from "../utils/response.js";

// Temporary Fighters
let fighters = [
    { id: 1, name: "Sarah", hp: 100, atk: 19, sp_atk: "Earth", type: "Ally" },
    { id: 2, name: "Joreili", hp: 200, atk: 100, sp_atk: "Fire", type: "Ally" },
    { id: 3, name: "Goblino", hp: 100, atk: 10, sp_atk: "Earth", type: "Enemy" },
    { id: 4, name: "Kobolite", hp: 60, atk: 15, sp_atk: "Fire", type: "Enemy" },
];

export default class Fighter {
    static GetAllFighters = (req, res, next) => {
        try {
            return SendSuccess(res, 200, "Fighters retrieved", fighters);
        } catch (error) {
            next(error);
        }
    };

    static GetFighterById = (req, res, next) => {
        try {
            const searchId = Number(req.params.id);
            const fighter = fighters.find((f) => f.id === searchId);
            if (!fighter) {
                const err = new Error("Fighter not found");
                err.statusCode = 404;
                throw err;
            }
            return SendSuccess(res, 200, "Fighter retrieved", fighter);
        } catch (error) {
            next(error);
        }
    };

    static CreateFighter = (req, res, next) => {
        try {
            const { name, hp, atk, sp_atk, type } = req.body;
            if (!name || !hp || !atk || !sp_atk || !type) {
                const err = new Error("All fighter fields are required");
                err.statusCode = 400;
                throw err;
            }

            const newFighter = {
                id: Date.now(),
                name: String(name).trim(),
                hp: Number(hp),
                atk: Number(atk),
                sp_atk,
                type,
            };
            fighters.push(newFighter);
            return SendSuccess(res, 201, "Fighter created", newFighter);
        } catch (error) {
            next(error);
        }
    };

    static UpdateFighter = (req, res, next) => {
        try {
            const searchId = Number(req.params.id);
            const index = fighters.findIndex((f) => f.id === searchId);
            if (index === -1) {
                const err = new Error("Fighter not found");
                err.statusCode = 404;
                throw err;
            }

            fighters[index] = {
                ...fighters[index],
                ...req.body,
                id: fighters[index].id,
            };
            return SendSuccess(res, 200, "Fighter updated", fighters[index]);
        } catch (error) {
            next(error);
        }
    };

    static DeleteFighter = (req, res, next) => {
        try {
            const searchId = Number(req.params.id);
            const index = fighters.findIndex((f) => f.id === searchId);
            if (index === -1) {
                const err = new Error("Fighter not found");
                err.statusCode = 404;
                throw err;
            }

            fighters.splice(index, 1);
            return res.status(204).send();
        } catch (error) {
            next(error);
        }
    };

}