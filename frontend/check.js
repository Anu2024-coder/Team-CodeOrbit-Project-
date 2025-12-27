import fetch from "node-fetch";

const API_KEY = "AIzaSyAyGcWu5I-fZhZeQIV-jTmhRKKMPe0p-jA";

async function listModels() {
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`
    );
    const json = await res.json();
    console.log(JSON.stringify(json, null, 2));
  } catch (error) {
    console.error("Error listing models:", error);
  }
}

listModels();
