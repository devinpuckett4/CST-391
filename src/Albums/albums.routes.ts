import { Router } from 'express';
import * as AlbumsController from './albums.controller';

const router = Router();

//  Receives requests sent to /albums
// and sends them to the correct controller method.
router
    .route('/albums')
    .get(AlbumsController.getAlbums)
    .post(AlbumsController.createAlbum)
    .put(AlbumsController.updateAlbum);

//  Receives a delete request with an album ID in the URL.
router
    .route('/albums/:albumId')
    .delete(AlbumsController.deleteAlbum);

export default router;