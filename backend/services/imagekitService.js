const ImageKit = require('imagekit');
const dotenv = require('dotenv'); 

dotenv.config();

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});
const uploadImage = (file) => {
  return new Promise((resolve, reject) => {
    imagekit.upload(
      {
        file: file.buffer.toString('base64'),
        fileName: file.originalname,
      },
      (error, result) => {
  if (error) reject(error);
  else resolve({ url: result.url, fileId: result.fileId });
      }
    );
  });
};

const deleteImage = (imageId) => {
  return new Promise((resolve, reject) => {
    imagekit.deleteFile(imageId, (error, result) => {
      if (error) reject(error);
      else resolve(result);
    });
  });
};

module.exports = { uploadImage, deleteImage };
