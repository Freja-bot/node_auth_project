export async function fetchGet(domain, options){
    let url = `http://localhost:8080/api/${domain}`;
    if(options){
        if(options.pathParameter){
            url += `/${options.pathParameter}`;
        }
    }
    const response = await fetch(url, {
        credentials: "include"
    });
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
    console.log(requestOptions.body)
    if(options){
        if(options.withCredentials){
            requestOptions.credentials = "include"
        }
    }
    console.log(requestOptions.body)
    const response = await fetch(`http://localhost:8080/api/${domain}`, requestOptions);
    const result = await response.json();
    return result;
}