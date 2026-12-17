export interface ClubModel {
    id: number;
    name: string;
    country: string;
    city: string;
    league: string;
    stadium: string;
    founded: number;
    statistics: {
        Overall: number;
        Attack: number;
        Midfield: number;
        Defense: number;
    };
}
