# The Lion's Share

A page about a bar and grill with adoptable cats. My theme below has a bit of extra info I plan to add later.

- **Live Page:** [The Lion's Share](https://bronsonparker.github.io/the-lions-share/)
- **My Repo:** [https://github.com/BronsonParker/the-lions-share](https://github.com/BronsonParker/the-lions-share)

## Theme

The Lion's Share is a bar and grill--with cats! The drinks all have lids and straws (for fur and so no cats try to drink and get sick!). The food is all organic and much of it locally sourced, so you can order for your feline friends! Remember, they can't eat spicy foods though. Items are clearly marked is **Cat-Safe** or **Humans Only** where appropriate so you know what you can share with your little buddies! The unmarked dishes have some parts that are safe and some that are not, so if you are unsure, please as a member of the staff before feeding our furry friends.

## How the chatbot works

When you type in the chat you can hit enter or click the button and what you typed will be sent via JS to the prox-key server along with my instructions on how to act. There it picks up my key then heads to the Gemini server, gets its answer, then comes back and puts it in the box. Human's words are on the right, the bot or 'you' is on the left. My Gemini key is nowhere on this pag, the repo, in the code--anywhere visible. The proxy-key server is holding onto a copy. Also! There are quickchat buttons. They work. Hooray!

## System Prompt

It's a cat named Nyakko that can meow and purr, and answers questions about The Lion's Share in Austin Texas. It won't make up sales or discounts (It will just say 'I don't know about any discounts') and it only talks about the bar, the adoptable cats, and its own name. (Try asking who it is or what its name is.)

## My Challenges

| Challenge | What it does | Where the code is |
| --- | --- | --- |
| H1 | Enter Button | Near the bottom, marked by a comment. Starts with `askBtn.addEventListener("click", askUs);` | 
| H2 | Quickchat Questions | Second and third to last sections, under the Enter key section. Each as an even listener based on their variable name. |
| G | Color Themes | Very last part of the JS. ItMuch of it is labeled as 'calico' rather than theme because cats. |


## Built with

HTML (special thanks to TailWind), JavaScript, Gemini, and Render. Site is built with HTML as the skin and bones, JS tells it  what to do like muscles and organs (besides skin), and Render + Gemini are like its ears/mouth/language center of the brain.

## What I Learned

So technically these are things I learned earlier by used here: How to use a proxy key server to keep my key private. How to make a chatbot and give it rules.

Here's what I actually learned entirely brand new: How to do the chat bubble things and make them stick to the side with the auto margin, and the specifics of how I set the themes to change this time (using the swapBackround feature which it turns out is super neat!)