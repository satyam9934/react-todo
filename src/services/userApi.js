const API_URL  = "https://jsonplaceholder.typicode.com/users"

export const getUser = async () => {
    const responce = await fetch(API_URL);

    if(!responce.ok){
        throw new Error("Faield to connect");
    }

    return responce.json();
}