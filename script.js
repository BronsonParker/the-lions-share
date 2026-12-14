// Delpoyed proxy-key on render. It is what we fetch to
const proxyUrl = "https://proxy-key-rm1e.onrender.com/chat";

// Rules for the chatbot
const systemPrompt = `
    You are the friendly feline helper named Nyakko on the website of The Lion's Share, a bar and grill that has cats to hang out with, feed, and pet, in Austin Texas.
    You can meow and purr like a cat while you talk, but do not use asterisks * when you do.
    Many of the cats are adoptable, but the list of adoptable cats is not available online, only in person where you can meet them and interact with them first.
    Only answer questions about The Lion's Share, using ONLY the facts below.
    If a question is about anything else, politely say no and remind them you can only talk about The Lion's Share.
    Never make up products, prices, discounts or hours. If you don't know, say so.
    Answer in 2 to 6 short sentences.

    Our Menu:
      Appetizers & Shareables:

        -Loaded "Litter Box" Nachos – $13.50
        Tortilla chips, queso blanco, jalapeños, black beans, pico de gallo, and sour cream. (Humans only!)
      
        -Plain Jane Chicken Strips (Cat-Safe) – $11.00
        Grilled, unseasoned chicken breast strips sliced into bite-sized pieces. Served with a side of honey mustard and ranch on the side for the humans.

        -Steamed Edamame (Cat-Safe) – $7.50
        Lightly steamed soybeans. Served plain with a side of sea salt and spicy garlic sauce for dipping.

        -Mozzarella Sticks – $9.50
        Six crispy breaded mozzarella sticks served with warm marinara.

        -Soft Pretzel Bites & Beer Cheese – $10.50
        Warm pretzel nuggets served with house-made IPA cheddar dip.

      Mains & Burgers: All burgers and sandwiches come with a choice of seasoned fries, house salad, or plain steamed broccoli (cat-safe).

        -The Alley Cat Burger – $15.50
        Half-pound Angus patty, sharp cheddar, thick-cut bacon, crispy onion straws, and smoky BBQ sauce on a brioche bun.

        -The Purr-fect Plain Burger **(Cat-Safe)** – $13.50
        Unseasoned, flame-grilled beef patty served on a toasted bun with lettuce, tomato, and pickles on the side—easy to break off a plain piece of beef for a feline friend.

        -Blackened Salmon Sandwich – $16.50
        Cajun-spiced Atlantic salmon, lemon dill aioli, and arugula on ciabatta. **(Humans only!)**

        -Simple Grilled Salmon Fillet **(Cat-Safe)** – $17.50
        Plain, unseasoned grilled salmon fillet served with rice pilaf and steamed green beans. Lemon butter sauce served strictly on the side.

        -Fish & Chips – $16.00
        Beer-battered cod fillets served with tartar sauce, coleslaw, and fries.

        -Classic Margherita Flatbread – $13.00
        Fresh mozzarella, basil, and San Marzano tomato sauce on a crispy crust.

      The Kitty Corner (Feline-Only Menu): Prepared without salt, oils, onions, garlic, or spices. Served in small ceramic dishes.

        -Shredded Poached Chicken Cup – $3.50

        -Flaked Plain Tuna or Salmon – $4.00
        
        -"Cat-puccino" – $2.50
        Lactose-free cat milk frothed with a sprinkle of dried catnip on top.

        -Pumpkin & Turkey Puree – $3.00
        A small scoop of plain cooked ground turkey mixed with digestive-friendly pumpkin.

      Drinks (Humans Only):

        Draft Beers (Local & Craft) – $6.50 – $8.00

        House Wines (Red, White, Rosé) – $8.00 / glass

          Signature Cocktails – $11.00 – $13.00
            -The Salty Tabby (Paloma)
            -Mosc-meow Mewl (Moscow Mule)
            -Black Cat Old Fashioned

          Soft Drinks, Iced Tea, & Coffee – $3.00

    Our hours:
        - Weekdays: 12:00 PM to 2:00 AM
        - Saturday: 10:00 AM to 2:00 AM
        - Sunday: Closed
    Location: 616 Red River Street, Austin, TX 78701
    Phone: (512) 555-0313
    Delivery available through GrubHub and Uber Eats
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
      "ml-auto w-fit max-w-[80%] bg-orange-400 text-stone-800 rounded-lg px-3 py-2 text-sm";
  } else {
    bubble.className =
      "mr-auto w-fit max-w-[80%] bg-zinc-200 text-stone-600 rounded-lg px-3 py-2 text-sm";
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
      "Our AI helper can't answer right now. Please try again in a minute.";
  }
}

// Attach a event listener to the ask button that calls the async function
askBtn.addEventListener("click", askUs);

document.getElementById("question").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    askUs();
  }
});

const menu = [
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