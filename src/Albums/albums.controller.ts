import { Request, Response } from 'express';
import { Album } from './albums.model';
import * as AlbumsDao from './albums.dao';
import * as TracksDao from '../Tracks/tracks.dao';

// Adds the related tracks onto each album before sending the response.
const addTracksToAlbums = async (albums: Album[]): Promise<Album[]> => {
    for (const album of albums) {
        album.tracks = await TracksDao.readTracksByAlbumId(album.albumId);
    }

    return albums;
};

// CONTROLLER: Handles GET /albums and the album search options.
export const getAlbums = async (req: Request, res: Response) => {
    try {
        // Reads values from the URL query string.
        const albumId = parseInt(req.query.albumId as string);
        const artist = req.query.artist as string;
        const artistSearch = req.query.artistSearch as string;
        const descriptionSearch = req.query.descriptionSearch as string;

        let albums: Album[];

        // Sends the album ID to the DAO to get one album from MySQL.
        if (!Number.isNaN(albumId)) {
            albums = await AlbumsDao.readAlbumsByAlbumId(albumId);
        } else if (artist) {
            albums = await AlbumsDao.readAlbumsByArtist(artist);
        } else if (artistSearch) {
            albums = await AlbumsDao.readAlbumsByArtistSearch(artistSearch);
        } else if (descriptionSearch) {
            albums = await AlbumsDao.readAlbumsByDescriptionSearch(descriptionSearch);
        } else {
            albums = await AlbumsDao.readAlbums();
        }

        // Adds the tracks before returning the albums.
        const albumsWithTracks = await addTracksToAlbums(albums);

        // Sends the album data back to Postman as JSON.
        res.status(200).json(albumsWithTracks);
    } catch (error) {
        console.error('Unable to get albums:', error);

        res.status(500).json({
            message: 'Unable to retrieve albums from the database.'
        });
    }
};

// CONTROLLER: Creates a new album from the JSON sent in Postman.
export const createAlbum = async (req: Request, res: Response) => {
    try {
        const album = req.body as Album;

        const newAlbumId = await AlbumsDao.createAlbum(album);

        for (const track of album.tracks || []) {
            await TracksDao.createTrack(newAlbumId, track);
        }

        res.status(201).json({
            message: 'Album created successfully.',
            albumId: newAlbumId
        });
    } catch (error) {
        console.error('Unable to create album:', error);

        res.status(500).json({
            message: 'Unable to create album.'
        });
    }
};

// CONTROLLER: Updates an existing album from the JSON sent in Postman.
export const updateAlbum = async (req: Request, res: Response) => {
    try {
        const album = req.body as Album;

        await AlbumsDao.updateAlbum(album);

        res.status(200).json({
            message: 'Album updated successfully.'
        });
    } catch (error) {
        console.error('Unable to update album:', error);

        res.status(500).json({
            message: 'Unable to update album.'
        });
    }
};

// CONTROLLER: Deletes one album using the album ID from the URL.
export const deleteAlbum = async (req: Request, res: Response) => {
    try {
        const albumId = parseInt(String(req.params.albumId));

        if (Number.isNaN(albumId)) {
            res.status(400).json({
                message: 'A valid album ID is required.'
            });
            return;
        }

        await AlbumsDao.deleteAlbum(albumId);

        res.status(200).json({
            message: 'Album deleted successfully.'
        });
    } catch (error) {
        console.error('Unable to delete album:', error);

        res.status(500).json({
            message: 'Unable to delete album.'
        });
    }
};