import { get } from "svelte/store";
import { BASE_URL } from "../stores/environtmentStore.js";
const baseUrl = get(BASE_URL);
export async function fetchGet(domain, options){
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
        throw {messages: ["Some of the core features of the website are down. Please come back later and try again"]};
    }
    if(!response.ok){
        const error = {messages: ["Website did not respond as expected. Please try agian later."]}
        if(response.status === 429){
            error.messages = ["The webiste has been recieved to manny request from your device. Please try again in 15 minutes."];
        }else if(response.status === 401){
            error.messages = ["Please login to see this content."];
            error.type = "warning";
        }else if(response.status === 500){
            error.messages = ["Something went wrong. Please try again"];
        }
        throw error;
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
    let response;
    try{
        response = await fetch(`${baseUrl}/api/${domain}`, requestOptions);
    }catch(err){
        throw {messages: ["Some of the core features of the website are down. Please come back later and try again"]};
    }
    if(!response.ok && response.status !== 401){
        const error = {messages: ["Website did not respond as expected. Please try agian later."]}
        if(response.status === 429){
            error.messages = ["The webiste has been recieved to manny request from your device. Please try again in 15 minutes."];
        }else if(response.status === 409){
            error.messages = ["A user with that name already exists"];
            error.type = "warning";
        }else if(response.status === 500){
            error.messages = ["Something went wrong. Please try again"];
        }
        throw error;
    }
    const result = await response.json();
    return result;
}