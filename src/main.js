import getJoke from "./joke.js";
import * as core from "@actions/core";

//We call the getJoke() function and follow up with core.setOutput() to set the joke output of your GitHub Action.
async function run() {
  const joke = await getJoke();
  console.log(joke);
  core.setOutput("joke", joke);
}

run();