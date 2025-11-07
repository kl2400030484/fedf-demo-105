const axios = require("axios");

axios.get("https://jsonplaceholder.typicode.com/posts/1")
  .then(response => {
    console.log("Data using axios:", response.data);
  })
  .catch(error => {
    console.error("Error with axios:", error);
  });
