import express from "express";
import fs from "fs";
import { json } from "stream/consumers";

const app = express();
const port = process.env.port || 3000;
const fighters = await import("./fighters.json", { with: {type: "json"}}).then(module => module.default);

app.use(express.json());

app.post("/fighter", (req, res) => {
    const newId = fighters[fighters.length - 1].id+1;
    const newFighter = Object.assign({ id: newId }, req.body);
    fighters.push(newFighter);

    fs.writeFile("./fighters.json", JSON.stringify(fighters), (err, data) => {
        if(err) return res.json(err);
        return res.json({Message: `New fighter ${newFighter.name} added`, data: data});
    });
});

app.get("/fighter", (req, res) => {
    return res.json(fighters);
});

app.put("/fighter/:id", (req, res) => {
    const existingId = Number(req.params.id);
    const index = fighters.findIndex(fighter => fighter.id == existingId);
    const old = fighters[index];
    fighters[index] = {id: existingId, ...req.body};

    fs.writeFile("./fighters.json", JSON.stringify(fighters), (err, data) => {
        if(err) return res.json(err);
        return res.json({Message: `Edited ${JSON.stringify(old)} => ${JSON.stringify(fighters[index])}`, data: data});
    });
});

app.delete("/fighter/:id", (req, res) => {
    const existingId = Number(req.params.id);
    const filtered = fighters.filter(fighter => fighter.id == existingId);

    fs.writeFile("./fighters.json", JSON.stringify(fighters), (err, data) => {
        if(err) return res.json(err);
        return res.json({Message: `Deleted ${filtered}`, data: data});
    });
});

app.listen(port, () => {
    console.log(`Server\'s running well on port http://localhost:${port}`)
});