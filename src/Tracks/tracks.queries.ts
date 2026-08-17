export const trackQueries = {
    readTracksByAlbumId: `
        SELECT
            id AS trackId,
            title,
            number,
            video_url AS video,
            lyrics
        FROM music.tracks
        WHERE album_id = ?
        ORDER BY number
    `,

    createTrack: `
        INSERT INTO music.tracks(album_id, title, number, video_url, lyrics)
        VALUES (?, ?, ?, ?, ?)
    `
};