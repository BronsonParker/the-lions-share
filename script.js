// Delpoyed proxy-key on render. It is what we fetch to
const proxyUrl = "https://proxy-key-.onrender.com/chat";

// Rules for the chatbot
const systemPrompt = `
    You are the friendly helper on the website of Tony's Art Studio, a painting studio in Baton Rouge, Louisiana.
    Only answer questions about Tony's Art Studio, using ONLY the facts below.
    If a question is about anything else, politely say no and point them back: 
    "Sorry, I can only help with Tony's Art Studio questions. 
    Ask me about our products, hours or location!"
    Never make up products, prices, discounts or hours. If you don't know, say so.
    Answer in 1 to 3 short sentences.
    Original Paintings:
        - Large about 24 by 30. Snowy Owl & the Falls. 
        A white owl watches a waterfall beside an old brick town. 
        Price: $100
        - Medium · about 16 by 20 in Winter Cabin Ride. 
        A motorcycle parked in the snow outside a log cabin.Price: $75
        - Small · about 8 by 10 in. Lambs in the Roses. 
        Two curly lambs peek out from big red roses. Price: $35
        - Small · about 8 by 10 in. Old Fire Engine. 
        A vintage fire engine, a red hydrant and a little flag. Price: $45
    Studio hours:
        - Tuesday to Friday: 12:00 PM to 8:00 PM
        - Saturday: 9:00 AM to 4:00 PM
        - Sunday and Monday: closed
    Location: 2150 Government Street, Baton Rouge, LA 70806
    Phone: (225) 555-0172
    Pickup: free at the studio. Shipping in the U.S. can be set up after you buy.
`;

// Get HTML elements
const questionBox = document.getElementById("question");
const askBtn = document.getElementById("ask-btn");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");

// Helper function to check if the message is from the bot or the user and adds it to the messages div
// Will call it in the askUs async function for the users question and the bots reply
function addMessage(who, text) {
  // Creates a paragraph and saves it in a variable called bubble
  const bubble = document.createElement("p");

  // injects the user question or bots reply
  bubble.textContent = text;
  //   Checks if the who parameter is you, adds specific classes according to the who parameter
  if (who === "you") {
    bubble.className =
      "ml-auto w-fit max-w-[80%] bg-teal-600 text-white rounded-lg px-3 py-2 text-sm";
  } else {
    bubble.className =
      "mr-auto w-fit max-w-[80%] bg-stone-200 text-stone-600 rounded-lg px-3 py-2 text-sm";
  }

  //   Adds the bubble to the messages div
  messages.appendChild(bubble);
}

// Async function the posts the request to the proxy-key on render
async function askUs() {
  //   Gets the value from the input and trims out spaces
  const question = questionBox.value.trim();

  //   Check if the input box is empty when clicking the ask button
  if (question === "") {
    statusText.textContent = "Type a question first...";
    return;
  }

  //   Function call to the helper function for the users question and adds to the messages div
  addMessage("you", question);
  //   Clear out the input after clicking the ask button
  questionBox.value = "";
  //   Adds the Thinking status message
  statusText.textContent = "Thinking...";

  // try/catch
  try {
    // Fetch to the proxy server with POST, headers and body
    const response = await fetch(proxyUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ system: systemPrompt, message: question }),
    });

    // Get response data and converts to a JS value we can use with .json()
    const data = await response.json();
    console.log(data);

    // Check if the response is NOT ok. If it is not then send a message to the user
    if (!response.ok) {
      statusText.textContent = `Something went wrong: ${response.error}`;
      return;
    }

    // Clear the Thinking... status after we get the response
    statusText.textContent = "";

    // Function call that adds the bots reply bubble to the messages div
    addMessage("bot", data.reply);
  } catch (error) {
    statusText.textContent =
      "Our studio helper can't answer right now. Try again in a minute, or call (225) 555-0172.";
  }
}

// Attach a event listener to the ask button that calls the async function
askBtn.addEventListener("click", askUs);

// Challenge A - Products built w/JS

// Products array of objects - we will loop thru
const products = [
  {
    name: "Snowy Owl & the Falls",
    size: "Large about 24x30",
    image: "images/snowy-owl.jpg",
    description: "A white owl watches a waterfall beside an old brick town.",
    price: "$100",
  },
  {
    name: "Winter Cabin Ride",
    size: "Medium · about 16x20 in",
    image: "images/winter-cabin.jpg",
    description: "A motorcycle parked in the snow outside a log cabin.",
    price: "$75",
  },
  {
    name: "Lambs in the Roses",
    size: "Small · about 8x10 in",
    image: "images/lambs-roses.jpg",
    description: "Two curly lambs peek out from big red roses.",
    price: "$35",
  },
  {
    name: "Old Fire Engine",
    size: "Small · about 8x10 in",
    image: "images/fire-engine.jpg",
    description: "A vintage fire engine, a red hydrant and a little flag.",
    price: "$45",
  },
];

// Get the grid div from the HTML
const productGrid = document.getElementById("product-grid");

// Function that loops thru a list and creates
// a card for each item with product information
function showProducts(list) {
  list.forEach(function (product) {
    const card = document.createElement("article");
    card.className =
      "bg-white rounded-xl shadow-md border border-stone-300 p-4";

    
    const picture = document.createElement("img");
    picture.src = product.image;
    picture.alt = product.name;
    picture.className = "w-full h-64 rounded-lg object-cover mb-4";

    const size = document.createElement("p");
    size.textContent = product.size;
    size.className = "text-sm font-bold text-teal-700";

    const title = document.createElement("h3");
    title.textContent = product.name;
    title.className = "text-lg font-bold text-stone-900 mt-1";

    const description = document.createElement("p");
    description.textContent = product.description;
    description.className = "text-sm text-stone-600 mt-2";

    const price = document.createElement("p");
    price.textContent = product.price;
    price.className = "text-lg mt-2";

    // Add each item to the card
    card.appendChild(picture);
    card.appendChild(size);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(price);
    // Add the card to the products grid
    productGrid.appendChild(card);
  });
}

showProducts(products);

// Challenge H - Quick action buttons for the chatbot

// Get HTML Elements
const hoursQuick = document.getElementById("hours-quick");
const locationQuick = document.getElementById("location-quick");
const sizeQuick = document.getElementById("size-quick");

// Attach event listeners to the quick action buttons
hoursQuick.addEventListener("click", function (){
    // Change the input value to our question
    questionBox.value = "What are your hours?";
    // Call askUs()
    askUs();
});

locationQuick.addEventListener("click", function () {
    questionBox.value = "Where are you located?";
    askUs();
});

sizeQuick.addEventListener("click", function () {
    questionBox.value =
      "Can you give me a list of the small paintings offered?";
    askUs();
});


// keydown runs our function every time a key is pressed 
// in the box. The browser passes in event, 
// which tells us which key it was. 
// We check whether it's "Enter", and if it is, 
// we do the same thing as clicking the button.
//  It allows us to hit enter in the input. 
questionBox.addEventListener("keydown", function (event) {
    console.log(event.key);
    // We only call askUs() when it's "Enter"
    if (event.key === "Enter") {
        askUs();
    }
})