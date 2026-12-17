import { PlayerFilterModel } from "../models/player-filter-model";
import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";
import fs from "node:fs";

const path = "./src/data/players.json";

// Carrega os dados do arquivo JSON e os armazena em memória
let database: PlayerModel[] = JSON.parse(fs.readFileSync(path, "utf-8"));

// Monitora alterações no arquivo JSON e atualiza os dados em memória
fs.watch(path, () => {
    try {
        database = JSON.parse(fs.readFileSync(path, "utf-8"));
    } catch (error) {
        console.error("Error updating database:", error);
    }
});

const saveDatabase = async (): Promise<void> => {
    await fs.promises.writeFile(path, JSON.stringify(database, null, 4), "utf-8");
};

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
    return database;
};

export const findPlayerById = async (id: number): Promise<PlayerModel | undefined> => {
    return database.find((player) => player.id === id);
};

export const insertPlayer = async (player: PlayerModel) => {
    const playerExists = database.some((p) => p.name === player.name);

    if (playerExists) {
        return false;
    }

    database.push(player);
    await saveDatabase();
    return true;
};

export const deletePlayer = async (id: number) => {
    const index = database.findIndex((player) => player.id === id);

    if (index !== -1) {
        database.splice(index, 1);
        await saveDatabase();
        return true;
    }
    return false;
};

export const findAndModifyPlayer = async (
    id: number,
    statistics: StatisticsModel,
): Promise<PlayerModel | undefined> => {
    const playerIndex = database.findIndex((player) => player.id === id);

    if (playerIndex !== -1) {
        database[playerIndex].statistics = statistics;
        await saveDatabase();
    } else {
        return undefined;
    }

    return database[playerIndex];
};
