import { Request, Response } from 'express';
import * as ArtistsDao from './artists.dao';

export const getArtists = async (req: Request, res: Response) => {
    try {
        const artists = await ArtistsDao.readArtists();

        res.status(200).json(artists);
    } catch (error) {
        console.error('Unable to get artists:', error);

        res.status(500).json({
            message: 'Unable to retrieve artists from the database.'
        });
    }
};