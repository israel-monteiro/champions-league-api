import { ClubModel } from "../models/club-model";
import fs from "node:fs";
import { ClubStatisticsModel } from "../models/club-statistics-model";

const path = "./src/data/clubs.json";

// Carrega os dados do arquivo JSON e os armazena em memória
let database: ClubModel[] = JSON.parse(fs.readFileSync(path, "utf-8"));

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

export const findAllClubs = async (): Promise<ClubModel[] | undefined> => {
    return database;
};

export const findClubById = async (id: number): Promise<ClubModel | undefined> => {
    return database.find((club) => club.id === id);
};

export const insertClub = async (club: ClubModel) => {
    const clubExists = database.some((c) => c.name === club.name);

    if (clubExists) {
        return false;
    }
    database.push(club);
    await saveDatabase();
    return true;
};

export const deleteClub = async (id: number) => {
    const index = database.findIndex((club) => club.id === id);

    if (index !== -1) {
        database.splice(index, 1);
        await saveDatabase();
        return true;
    }
    return false;
};

export const findAndModifyClub = async (
    id: number,
    statistics: ClubStatisticsModel,
): Promise<ClubModel | undefined> => {
    const clubIndex = database.findIndex((club) => club.id === id);

    if (clubIndex !== -1) {
        database[clubIndex].statistics = statistics;
        await saveDatabase();
    } else {
        return undefined;
    }

    return database[clubIndex];
};
