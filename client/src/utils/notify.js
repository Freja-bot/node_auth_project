import toastr from 'toastr';

export function sendNotification(message, type){
    switch(type){
        case "warning":
            toastr.warning(message);
            break;
        case "info":
            toastr.info(message);
            break;
        default:
            toastr.error(message);
            break;
    }
}