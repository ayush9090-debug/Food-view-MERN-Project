const ImageKit = require("imagekit");

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

async function uploadFile(buffer, fileName) {
  try {
    const base64 = buffer.toString("base64");

    const result = await imagekit.upload({
      file: `data:video/mp4;base64,${base64}`,
      fileName: `${fileName}.mp4`,
      folder: "/videos",
      useUniqueFileName: true,
    });

    return result;
  } catch (error) {
    throw error;
  }
}

module.exports = { uploadFile };
