import { execute } from '../Services/mysql.connector';
import { Track } from './tracks.model';
import { trackQueries } from './tracks.queries';

export const readTracksByAlbumId = async (
    albumId: number
): Promise<Track[]> => {
    return await execute<Track[]>(
        trackQueries.readTracksByAlbumId,
        [albumId]
    );
};

export const createTrack = async (
    albumId: number,
    track: Track
): Promise<void> => {
    await execute(
        trackQueries.createTrack,
        [
            albumId,
            track.title,
            track.number,
            track.video,
            track.lyrics
        ]
    );
};