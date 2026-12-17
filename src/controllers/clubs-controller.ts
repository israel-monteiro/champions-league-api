import { Request, Response } from "express";
import * as Service from "../services/clubs-service";
import { ClubStatisticsModel } from "../models/club-statistics-model";

interface ClubParams {
    id: string;
}

export const getClubs = async (req: Request, res: Response) => {
    const httpResponse = await Service.getClubService();

    res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const getClubById = async (req: Request<ClubParams>, res: Response) => {
    const id = parseInt(req.params.id);
    const httpResponse = await Service.getClubByIdService(id);

    res.status(httpResponse.statusCode).json(httpResponse.body);
};


export const postClub = async (req: Request, res: Response) => {
    const bodyValue = req.body;
    const httpResponse = await Service.createClubService(bodyValue);

    if (httpResponse) {
        res.status(httpResponse.statusCode).json(httpResponse.body);
    }
};

export const deleteClub = async (req: Request<ClubParams>, res: Response) => {
    const id = parseInt(req.params.id);
    const httpResponse = await Service.deleteClubService(id);

    res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const updateClub = async (req: Request<ClubParams>, res: Response) => {
    const id = parseInt(req.params.id);
    const bodyValue: ClubStatisticsModel = req.body;
    const httpResponse = await Service.updateClubService(id, bodyValue);

    res.status(httpResponse.statusCode).json(httpResponse.body);
};
