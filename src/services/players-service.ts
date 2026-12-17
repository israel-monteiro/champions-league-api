import { PlayerFilterModel } from "../models/player-filter-model";
import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";
import * as PlayerRepository from "../repositories/players-repository";
import * as HttpResponse from "../utils/http-helper";

export const getPlayerService = async () => {
    const data = await PlayerRepository.findAllPlayers();
    let response = null;

    if (data) {
        response = await HttpResponse.ok(data);
    } else {
        response = await HttpResponse.noContent();
    }
    return response;
};

export const getPlayerByIdService = async (id: number) => {
    const data = await PlayerRepository.findPlayerById(id);
    let response = null;

    if (data) {
        response = await HttpResponse.ok(data);
    } else {
        response = await HttpResponse.noContent();
    }
    return response;
};

export const createPlayerService = async (player: PlayerModel) => {
    let response = null;

    if (Object.keys(player).length !== 0) {
        const inserted = await PlayerRepository.insertPlayer(player);
        if (inserted) {
            response = await HttpResponse.created();
        } else {
            response = await HttpResponse.conflict("Player already exists!");
        }
    } else {
        response = await HttpResponse.badRequest();
    }
    return response;
};

export const deletePlayerService = async (id: number) => {
    let response = null;
    const isDeleted = await PlayerRepository.deletePlayer(id);

    if (isDeleted) {
        response = await HttpResponse.ok({ message: "Deleted" });
    } else {
        response = await HttpResponse.notFound("Player not found.");
    }

    return response;
};

export const updatePlayerService = async (id: number, statistics: StatisticsModel) => {
    let response = null;

    if (!statistics || Object.keys(statistics).length === 0) {
        response = await HttpResponse.badRequest();
    } else {
        const data = await PlayerRepository.findAndModifyPlayer(id, statistics);

        if (data === undefined) {
            response = await HttpResponse.notFound("Player not found.");
        } else {
            response = await HttpResponse.ok(data);
        }
    }

    return response;
};
