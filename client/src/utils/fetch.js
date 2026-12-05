import { get } from "svelte/store";
import { BASE_URL } from "../stores/environtmentStore.js";
const baseUrl = get(BASE_URL);
export async function fetchGet(domain, options){
    console.log(baseUrl)
    let url = `${baseUrl}/api/${domain}`;
    if(options){
        if(options.pathParameter){
            url += `/${options.pathParameter}`;
        }
    }
    let response;
    try{
        response = await fetch(url, {
            credentials: "include"
        });
    }catch(err){
        console.log(err);
        throw "Some of the core features of the website are down. Please come back later and try again";
    }
    if(!response.ok){
        let errorMessage = "Website did not respond as expecetd. Please try agian later.";
        if(response.status === 429){
            errorMessage = "The webiste has been recieved to manny request from your device. Please try again in 15 minutes.";
        }else if(response.status === 401){
            errorMessage = "Please login to see this content.";
        }else if(response.status === 500){
            errorMessage = "Something went wrong. Please try again";
        }
        throw errorMessage;
    }
    const result = await response.json();
    return result.data;
}

export async function fetchPost(domain, body, options) {
    const requestOptions = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({data: body})
    }
    if(options){
        if(options.withCredentials){
            requestOptions.credentials = "include"
        }
    }
    const response = await fetch(`${baseUrl}/api/${domain}`, requestOptions);
    const result = await response.json();
    return result;
}