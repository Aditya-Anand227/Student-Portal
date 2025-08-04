const MediaTypes = {
    MEDIA_TYPE_OPTIONS: {
      IMAGES: "images",
      VIDEOS: "videos",
    },
    GLOBAL_ALERT_TIMEOUT_VALUE: 500,
    GLOBAL_LOADER_TIMEOUT_VALUE: 100,
    GLOBAL_DIALOG_TIMEOUT_VALUE: 800,
    MAX_FILE_UPLOAD_VALUE: 25 * 1024 * 1024, //25mb
    MAX_IMAGE_UPLOAD_SIZE: 5 * 1024 * 1024, //5mb
    SEARCH_DEBOUNCE_TIMER: 1000,
    IMAGE_CLICK_TIMER: 550,
    EMPTY_DATA_IMAGE_LENGTH: 3, // Check ListEmpty Component
    WEIGHT_ASSESSMENT_STRING_ID: "weight",
    PASSCODE_TIMER: 5 * 60 * 1000, //For 5mins 5 * 60 * 1000 // Changed the inactive timer to 30 mins
    CAMERA_MODAL_TIMER: 550,
  };
  
  export default MediaTypes;