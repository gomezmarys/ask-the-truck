# ask-the-truck

# Ask the Truck

A page where you can ask my food truck, Irie Seoul, a question and get an answer from AI.

## How it works

1. You type a question and my page sends it to my proxy-key server on Render (POST /chat)
2. The proxy adds my secret API key and passes the question to Gemini
3. Gemini answers, the proxy sends back only the reply, and my page shows it

## Where the key is

My key is saved as an environment variable on Render (GEMINI_API_KEY)
It is not in this repo, not in my page, and not in the browser.
I checked twice: I searched this repo for "AIza" and found nothing, and the Network tab in DevTools only shows my question and the answer when I clicked on chat then when to request headers

## Links

- Live site: https://gomezmarys.github.io/ask-the-truck/
- proxy-key: https://proxy-key-llfx.onrender.com
