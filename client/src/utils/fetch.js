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