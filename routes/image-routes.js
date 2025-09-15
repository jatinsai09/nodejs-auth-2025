const express = require('express');
const authMiddleware = require('../middleware/auth-middleware');
const adminMiddleware = require('../middleware/admin-middleware');
const uploadMiddleware = require('../middleware/upload-middleware');
const { uploadImageController,
    fetchImagesController,
    deleteImageController } = require('../controllers/image-controller');

const router = express.Router();

// upload the image
router.post('/upload', 
    authMiddleware, 
    adminMiddleware, 
    uploadMiddleware.single('image'), 
    uploadImageController
);

//to get all the images
router.get('/get', 
    authMiddleware, 
    fetchImagesController
);

// delete image route
//68b5d400e2e864e3fb890f66
router.delete('/:id', 
    authMiddleware, 
    adminMiddleware, 
    deleteImageController
);

module.exports = router;