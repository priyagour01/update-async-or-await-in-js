// async / await:

async function fetchData() {
    let response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    let data = await response.json();

     // Console me output
        console.log(data);

    document.getElementById('result').innerHTML =
    "Title:" + data.title + "<br>" +
    "Body:" + data.body ;
    
}