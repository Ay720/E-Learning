import multer from "multer" //for uploading files
import {v4 as uuid} from 'uuid' //for generate different id beacuse we dont want to give same name to any two courses
const storage = multer.diskStorage({
    destination(req,file,cb){
        cb(null,"uploads")
    },
    filename(req,file,cb)
    {
        const id = uuid()

        const exttName = file.originalname.split(".").pop(); //from this we get the extension of file like png jpg

        const fileName = `${id}.${exttName}`;
        cb(null,fileName);
    }
})

export const uploadFiles = multer({storage}).single("file");