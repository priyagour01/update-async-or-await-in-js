// 
async function fetchData() {
    let res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    let data = await res.json()

    console.log(data);

    document.getElementById('result1').innerHTML = 
    "Title : " + data.title + "<br>" +
    "Body : " + data.body ;
    
}