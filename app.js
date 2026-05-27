let btn =document.querySelector("button");
btn.addEventListener("click", async () => {
    let fact=await getFacts();
    console.log(fact);
    let p=document.querySelector("#result");
    p.textContent=fact;
    let imgUrl=await getDogImage();
    console.log(imgUrl);
    let img=document.querySelector("#imag");
    img.src=imgUrl;
    //img.setAttribute("src",imgUrl);
});

let url2="https://dog.ceo/api/breeds/image/random";

let url ="https://catfact.ninja/fact";

async function getFacts(){
    try{
        let response = await axios.get(url);
        // let data = await response.json();
        // console.log(data);
        return response.data.fact;
    }catch(error){
        console.log(error);
        return "An error occurred while fetching the cat fact.";
    }
}
async function getDogImage(){
    try{
        let response = await axios.get(url2);
        // let data = await response.json();
        // console.log(data);
        return response.data.message;
    }catch(error){
        console.log(error);
        return "An error occurred while fetching the dog image.";
    }
}