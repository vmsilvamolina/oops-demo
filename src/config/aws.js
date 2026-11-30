const AWS = require('aws-sdk');

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: 'us-east-1',
});

const BUCKET_NAME = 'store-api-images-prod';

async function uploadImage(file, key) {
  const params = {
    Bucket: BUCKET_NAME,
    Key: key,
    Body: file.buffer,
    ContentType: file.mimetype,
    ACL: 'public-read',
  };
  const result = await s3.upload(params).promise();
  return result.Location;
}

async function deleteImage(key) {
  await s3.deleteObject({ Bucket: BUCKET_NAME, Key: key }).promise();
}

module.exports = { s3, uploadImage, deleteImage };
