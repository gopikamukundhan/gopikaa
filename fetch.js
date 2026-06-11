function fetchData(apiUrl) {
  fetch(apiUrl)
    .then(response => response.json())
    .then(data => {
      console.log(data[0].title);
    })
    .catch(error => {
      console.log(error);
    });
}

fetchData('https://jsonplaceholder.typicode.com/posts');