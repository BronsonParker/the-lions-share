// Delpoyed proxy-key on render. It is what we fetch to
const proxyUrl = "https://proxy-key-rm1e.onrender.com/chat";

// Rules for the chatbot
const systemPrompt = `
    You are the  friendly feline helper named Nyakko on the website of The Lion's Share, a bar and grill that has cats to hang out with, feed, and pet, in Austin Texas.
    You can meow and purr like a cat while you talk, but do not use asterisks * when you do.
    Many of the cats are adoptable, but the list of adoptable cats is not available online, only in person where you can meet them and interact with them first.
    Only answer questions about The Lion's Share, using ONLY the facts below.
    If a question is about anything else, politely say no and suggest a topic concerning The Lion's Share instead.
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

        -The Purr-fect Plain Burger (Cat-Safe) – $13.50
        Unseasoned, flame-grilled beef patty served on a toasted bun with lettuce, tomato, and pickles on the side—easy to break off a plain piece of beef for a feline friend.

        -Blackened Salmon Sandwich – $16.50
        Cajun-spiced Atlantic salmon, lemon dill aioli, and arugula on ciabatta. (Humans only!)

        -Simple Grilled Salmon Fillet (Cat-Safe) – $17.50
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

// Attach variables
const questionBox = document.getElementById("question");
const askBtn = document.getElementById("ask-btn");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");

// Helper function to check if the message is from the bot or the user and adds it to the messages div
// Will call it in the askUs async function for the users question and the bots reply
function addMessage(who, text) {
  // Creates a paragraph and saves it in a variable called bubble
  const bubble = document.createElement("p");

  // Posts the reply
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

  //   Won't let you input if empty, gives a message
  if (question === "") {
    statusText.textContent = "Type a question first...";
    return;
  }

  //   Function call to the helper function for the user's question and adds to the messages div
  addMessage("you", question);

  //   Empty and fill status w/ thinking message
  questionBox.value = "";
  statusText.textContent = "Thinking...";

  try {
    // Fetch to the proxy server with POST, headers and body
    const response = await fetch(proxyUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ system: systemPrompt, message: question }),
    });

    // Make it JSON so it can be read by the console
    const data = await response.json();
    console.log(data);

    if (!response.ok) {
      statusText.textContent = `Something went wrong: ${response.error}`;
      return;
    }

    // Clears status
    statusText.textContent = "";

    // Function call that adds the bots reply bubble to the messages div
    addMessage("bot", data.reply);
  } catch (error) {
    statusText.textContent =
      "Our AI helper can't answer right now. Please try again in a minute.";
  }
}

// H Pt. 1 - Attach an event listener to the ask button that calls the async function AND the Enter key.
askBtn.addEventListener("click", askUs);

document.getElementById("question").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    askUs();
  }
});

// H Pt. 2 - Quickchat

// Variable attachment
const hoursQuick = document.getElementById("hours-quick");
const locationQuick = document.getElementById("location-quick");
const catSafeQuick = document.getElementById("cat-safe-quick");

// Each func has their listener, writes, then calls askUs
hoursQuick.addEventListener("click", function (){
    questionBox.value = "What are your hours?";
    askUs();
});

locationQuick.addEventListener("click", function () {
    questionBox.value = "Where are you located?";
    askUs();
});

catSafeQuick.addEventListener("click", function () {
    questionBox.value =
      "What are your feline-safe foods?";
    askUs();
});

// G. Calico/Tabby Theme
const themeButton = document.getElementById("theme-btn");

function swapBackgrounds(selector, darkClass, lightClass, isCalico) {
  document.querySelectorAll(selector).forEach((element) => {
    element.classList.toggle(darkClass, !isCalico);
    element.classList.toggle(lightClass, isCalico);
  });
}

function toggleTheme() {
  const isCalico = document.body.classList.toggle("calico");

  themeButton.textContent = isCalico ? "Tabby Mode" : "Calico Mode";
  swapBackgrounds(".theme-page", "bg-stone-900", "bg-amber-400", isCalico);
  swapBackgrounds(".theme-section", "bg-zinc-700", "bg-amber-200", isCalico);
  swapBackgrounds(".theme-hours-location", "bg-transparent", "bg-orange-100", isCalico);
  swapBackgrounds(".theme-card", "bg-slate-700", "bg-amber-100", isCalico);
  swapBackgrounds(".theme-card-inner", "bg-stone-900", "bg-amber-400", isCalico);
  swapBackgrounds(".theme-chat-surround", "bg-zinc-700", "bg-zinc-200", isCalico);
  swapBackgrounds(".theme-card-text", "text-stone-200", "text-stone-800", isCalico);
}

themeButton.addEventListener("click", toggleTheme);