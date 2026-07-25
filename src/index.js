async function run() {
  console.log(`lets create a way to collect freshly landed npm packages`);

  const url = new URL(`https://replicate.npmjs.com/_changes`);
  try {
    let response = await fetch(url, {
      method: "GET",
      headers: {
        accept: "application/json",
        "user-agent": "npm-stash/1.0",
      },
    });
    if (response.ok) response = await response.json();
    else throw new HttpError(response.status, url);
    console.log(JSON.stringify(response));
  } catch (error) {
    console.log(`error: ${error}`);
  }
}

await run();
