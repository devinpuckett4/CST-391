import { execute } from '../Services/mysql.connector';
import { Artist } from './artists.model';
import { artistQueries } from './artists.queries';

export const readArtists = async (): Promise<Artist[]> => {
    return await execute<Artist[]>(artistQueries.readArtists);
};