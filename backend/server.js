import express from 'express';
import multer from 'multer';
import { fileURLToPath } from 'url';
import fs from 'fs';
import path from 'path';
const app = express();

//get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "/public")));

const uploadDir = path.join(__dirname, '/uploads')
//create a storage configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname))
    }
})
//initialize multer
const upload = multer({ storage: storage });
//file upload route for single file
// app.post('/upload',upload.single('photo'),(req,res)=>{
//     if(!req.file){
//         return res.send("No file uploaded")
//     }
//     console.log(req.file);
//     res.send("file uploaded successfully")
// })

// file upload route for multiple file
app.post('/upload_multiple', upload.array('photos', 5), (req, res) => {

    console.log(req.file);
    res.send("file uploaded successfully")
})

app.listen(3000, () => {
    console.log("server running at http://localhost:3000")
})