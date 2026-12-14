# Mini RPG Battleground ⚔️🔥💧🌍
Build, select, and battle your characters to see who wins!  
A rudimentary proof of concept of a text-based, turn based, battle system, built with web development tools.  
*A.K.A*, the three primary languages:
- HTML + Bootstrap styling
- CSS for extra color _coding_
- JavaScript, the *brain*, the *mastermind*, for the mechanics (using ES modules)
##### *[(Skip to the chase, how do I run this?)](#how-to-play)*
## It includes:
- [Battle Console](#battle-console-top) 🖥️
- [Battle Selector](#battle-selector-left)🖱️
- - [Add Characters](#add-characters)🙎
- [Character List](#character-list)📃
- - [Save Characters](#save-roster)
--- 
# **DETAILS**
### **Battle Console (TOP)**
```
    [SYSTEM] Report system wide events
    [TURN] Or observe turn actions
    [BARS] Watch the health bar dynamically changes as the battle moves on
    [VICTORY] Look at who's the winner!
```
---
### **Battle Selector (LEFT)**
---
Pick the allies or enemies you wish to put against one another. 
#### Want to see...
- Who's stronger?
- How many can your ally take on? (individually)
- Who has the best advantage? 


> *"I have my own character, can I add them?"*
> \- you

Well fear not!  
You can also...
### **Add Characters**
---
Just press the add character button, then look down!  
**You can tweak:**
- Character name
- Alignment
- Elemental Advantage
- Health Points
- Attack Power  

*Unsure/Unconfident with your character?*  
Here let me give you an example!
- Name:         Adjak
- Alignment:    Ally
- Element:      Water
- Health:       150
- Attack:       20

*Still unsure about your characters?*  
Don't worry, have some **premade characters** in the...

### **Character List (RIGHT)**
---
But you aren't only able to *see* the list of characters, you can also:
- **`Filter`** : them by their alignment <sub>(no segregation intended)</sub>
- **`Select`** : which one to face each other
- **`Edit`** : the character traits to your liking
- **`Delete`** : a character if necessary <sub>(they go to a happy lil farm, I promise)</sub>

### **Save Roster**
---
Finally, when you feel proud of your characters, then you might want to _save_ it *don't ya?*  
Well ofcourse you can by simply pressing the button to **SAVE your ROSTER**

*(NOTE: Saving roster is still a work in progress, your character currently can't be saved due to a lack of **database**)*

# How To **PLAY**
## Getting Started 🚀

Eager to jump into the **Mini RPG Battle Arena**? Follow these quick steps to get the database, backend server, and frontend all running together!

### 1. Install Dependencies
Clone this repository, open the project folder in your terminal, and install everything you need:
```bash
npm install
```

### 2. Fire Up MySQL (XAMPP) & Create the Database
1. Open **XAMPP Control Panel** and hit **Start** on both **Apache** and **MySQL**.
2. Head over to `http://localhost/phpmyadmin` in your browser and create a fresh empty database named **`mini_rpg_db`**.

### 3. Set Up Your `.env` File
Duplicate `.env.example`, rename it to `.env`, and make sure your MySQL connection string matches your local setup:
```env
PORT=3000
DATABASE_URL="mysql://root:@localhost:3306/mini_rpg_db"
```
*(If your XAMPP MySQL `root` user has a password, just pop it in right after `root:`.)*

### 4. Migrate & Seed the Database
Let Prisma build your tables and populate the arena with starter characters and types (4 Character Types + 20 Fighters):
```bash
npx prisma migrate dev
npx prisma db seed
```

### 5. Start the Backend Server
Spin up the Express server in development mode (it'll auto-restart whenever you tweak the code):
```bash
npm run dev
```
Once you see `Server running at http://localhost:3000`, your API is live!

### 6. Launch the Frontend
1. Open this project folder in **Visual Studio Code**.
2. Right-click `frontend/index.html` and choose **Open with Live Server**.
3. Keep the backend terminal running in the background while you add, edit, delete, filter, and battle!

### 7. (Optional) Test Endpoints with Postman
Want to poke around the raw API first? Open **Postman**, click **Import**, and load **`postman_collection.json`** from the project root to test all `/api/fighters` and `/api/types` endpoints—including the error cases!
That's it, you're **golden**!!!

# `Finally :`
The code is **free** for anyone to modify or tweak, it is complete with partial comments to improve comprehensibility  
Let's keep the spirit to inspire future programmer and creatives at work!  
Sincerely,  
\- Jharsen "jhen" Haryanto - Class 9 TPM BE