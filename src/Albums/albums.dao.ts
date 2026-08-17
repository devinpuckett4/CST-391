import { ResultSetHeader } from 'mysql2';
import { execute } from '../Services/mysql.connector';
import { Album } from './albums.model';
import { albumQueries } from './albums.queries';

// DAO: Gets every album from the MySQL database.
export const readAlbums = async (): Promise<Album[]> => {
    return await execute<Album[]>(albumQueries.readAlbums);
};

// DAO: Sends the album ID into the SQL query
// and returns the matching album from MySQL.
export const readAlbumsByAlbumId = async (
    albumId: number
): Promise<Album[]> => {
    return await execute<Album[]>(
        albumQueries.readAlbumsByAlbumId,
        [albumId]
    );
};

// Gets albums with an exact artist name.
export const readAlbumsByArtist = async (
    artist: string
): Promise<Album[]> => {
    return await execute<Album[]>(
        albumQueries.readAlbumsByArtist,
        [artist]
    );
};

// Gets albums when part of the artist name matches.
export const readAlbumsByArtistSearch = async (
    artist: string
): Promise<Album[]> => {
    return await execute<Album[]>(
        albumQueries.readAlbumsByArtistSearch,
        [`%${artist}%`]
    );
};

// Gets albums when part of the description matches.
export const readAlbumsByDescriptionSearch = async (
    description: string
): Promise<Album[]> => {
    return await execute<Album[]>(
        albumQueries.readAlbumsByDescriptionSearch,
        [`%${description}%`]
    );
};

// Creates an album and returns the new database ID.
export const createAlbum = async (
    album: Album
): Promise<number> => {
    const result = await execute<ResultSetHeader>(
        albumQueries.createAlbum,
        [
            album.title,
            album.artist,
            album.description,
            album.year,
            album.image
        ]
    );

    return result.insertId;
};

// Updates an existing album.
export const updateAlbum = async (
    album: Album
): Promise<void> => {
    await execute<ResultSetHeader>(
        albumQueries.updateAlbum,
        [
            album.title,
            album.artist,
            album.year,
            album.image,
            album.description,
            album.albumId
        ]
    );
};

// Deletes one album by ID.
export const deleteAlbum = async (
    albumId: number
): Promise<void> => {
    await execute<ResultSetHeader>(
        albumQueries.deleteAlbum,
        [albumId]
    );
};