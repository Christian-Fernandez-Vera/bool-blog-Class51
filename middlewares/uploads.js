import multer from "multer";

// Setup dello storage per multer
const storage = multer.diskStorage({
  destination: './public/uploads',
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`
    cb(null, uniqueName);
  },
});



// Definizione middleware upload

const upload = multer({
  storage,
});

export default upload;

