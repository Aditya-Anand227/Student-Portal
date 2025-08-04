import * as mime from "react-native-mime-types";


export const getFileData = (obj: any) => {
    let uri = obj.uri;
  
    let arr = uri.split("/");
    let fileName = arr[arr.length - 1];
  
    let extArr = fileName.split(".");
    let extention = extArr[extArr.length - 1];
  
    return {
      uri: uri,
      name: fileName,
      type: mime.lookup(fileName),
      size: obj?.fileSize ?? obj?.filesize,
    };
  };
  
  export const getDocumentData = (obj: any) => {
    return {
      uri: obj.uri,
      name: obj.name,
      type: obj.mimeType ? obj.mimeType : obj.type,
      size: obj?.size ?? obj?.fileSize ?? obj?.filesize ?? obj.file_size,
    };
  };

export const validateEmail = (email: string): boolean => {
  // Simple email regex
  return /^\S+@\S+\.\S+$/.test(email);
};

export const validatePhone = (phone: string): boolean => {
  // Accepts 10-15 digits, allows optional + at start
  return /^\+?\d{10,15}$/.test(phone);
};