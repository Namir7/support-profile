const { readFileSync } = require("fs");

const main = async (event, context) => {
  const response = {
    statusCode: 200,
    headers: {
      "Content-Type": "text/html",
      "Access-Control-Allow-Origin": "*",
    },
    body: "",
  };

  try {
    const html = readFileSync("index.html", { encoding: "utf-8", flag: "r" });

    response.body = html;
  } catch (err) {
    console.log(err);
    return err;
  }

  return response;
};

exports.handler = main;
