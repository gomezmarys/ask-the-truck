const proxyUrl = "https://proxy-key-llfx.onrender.com/chat";

const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const statusText = document.getElementById("status");
const answer = document.getElementById("answer");

async function askTruck() {
  if (questionBox.value.trim() === "") {
    statusText.textContent = "Type your question first.";
    return;
  }
  answer.textContent = "";
  statusText.textContent = "Thinking.....";

  //This is for when the proxy is down they see a message instead of noting
  try {
    const response = await fetch(proxyUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: questionBox.value }),
    });
    const data = await response.json();
    console.log(data);

    //This is when the proxy is busy or says no etc
    if (!response.ok) {
      answer.textContent = data.reply;
      return;
    }
    //Ths is for when it works that old message gets cleared
    statusText.textContent = "";
    answer.textContent = data.reply;
  } catch (error) {
    statusText.textContent = "Proxy can't be reached. Try again in a minute";
  }
}

askButton.addEventListener("click", askTruck);
