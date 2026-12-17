//src/joke.js file to hold the logic for fetching a joke from the icanhazdadjoke.com API
import request from "request-promise";

const options = {
  method: "GET",
  uri: "https://icanhazdadjoke.com/",
  headers: {
    Accept: "application/json",
    "User-Agent": "Writing JavaScript action GitHub Skills exercise.",
  },
  json: true,
};

//The getJoke function makes an HTTP GET request to the icanhazdadjoke.com API and returns a random dad joke.
async function getJoke() {
  const res = await request(options);
  return res.joke;
}

//We export the getJoke function so it can be used in other files.
export default getJoke; 
