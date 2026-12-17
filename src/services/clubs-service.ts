import { ClubModel } from "../models/club-model";
import { ClubStatisticsModel } from "../models/club-statistics-model";
import * as ClubRepository from "../repositories/clubs-repository";
import * as HttpResponse from "../utils/http-helper";

export const getClubService = async () => {
    const data = await ClubRepository.findAllClubs();
    let response = null;

    if (data) {
        response = await HttpResponse.ok(data);
    } else {
        response = await HttpResponse.noContent();
    }
    return response;
};

export const getClubByIdService = async (id: number) => {
    const data = await ClubRepository.findClubById(id);
    let response = null;

    if (data) {
        response = await HttpResponse.ok(data);
    } else {
        response = await HttpResponse.noContent();
    }
    return response;
};

export const createClubService = async (club: ClubModel) => {
    let response = null;

    if (Object.keys(club).length !== 0) {
        const inserted = await ClubRepository.insertClub(club);

        if (inserted) {
            response = await HttpResponse.created();
        } else {
            response = await HttpResponse.conflict("Club already exists!");
        }
    } else {
        response = await HttpResponse.badRequest();
    }
    return response;
};

export const deleteClubService = async (id: number) => {
    let response = null;
    const isDeleted = await ClubRepository.deleteClub(id);

    if (isDeleted) {
        response = await HttpResponse.ok({ message: "Deleted" });
    } else {
        response = await HttpResponse.notFound("Club not found.");
    }

    return response;
};

export const updateClubService = async (id: number, statistics: ClubStatisticsModel) => {
    let response = null;

    if (!statistics || Object.keys(statistics).length === 0) {
        response = await HttpResponse.badRequest();
    } else {
        const data = await ClubRepository.findAndModifyClub(id, statistics);

        if (data === undefined) {
            response = await HttpResponse.notFound("Club not found.");
        } else {
            response = await HttpResponse.ok(data);
        }
    }

    return response;
};
