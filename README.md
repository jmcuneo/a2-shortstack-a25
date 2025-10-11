# Skate Trick Tracker  
===

https://a2-nathanielschneider.onrender.com/
By: Nathaniel Schneider

---

The **Skate Trick Tracker** is a two-tier web application designed to help skateboarders log the tricks they've landed. Users can enter a trick's name, the date they landed it, and the stances they've accomplished (Regular, Fakie, Switch, Nollie). It then shows you all of your accomplished tricks and the calculated days since you have first landed the trick.

The application uses CSS Flexbox for a responsive layout that works on both desktop and mobile. The core of the project is a dynamic, single-page interface built with vanilla HTML, CSS, and JavaScript on the front-end, powered by a Node.js server on the back-end. All trick data is managed in memory on the server.

Core Features
- Add a Trick: Users can submit new tricks through a simple, intuitive form.
- View All Tricks: A clean, organized table displays the entire list of submitted tricks.
- Edit Existing Tricks: Users can click an "Edit" button to populate the form with a trick's existing data, make changes, and submit the update.
- Delete Tricks: Tricks can be removed from the list.
- Derived Data Field: When a new trick is submitted or an existing one is updated, the Node.js server calculates a new field: daysSince. This field computes the number of days that have passed since the trick was first landed and is sent back to be displayed in the "Landed" column.

# Technical Achievements
Single-Page Application: The entire application runs on a single page. When a user adds, edits, or deletes a trick, the front-end JavaScript communicates with the server via fetch requests. The server responds with the complete, updated list of tricks, and the client-side code dynamically rebuilds and displays the table without requiring a page refresh!

Modify Existing Data: The application implements  Create, Read, Update, Delete functionality. The "Edit" button populates the form with existing data, and the submit function then will change and update the corresponding trick in the trick table.

# DesignAchievements
(This is a sample section. You should replace it with the actual feedback you received.)

User Testers: Ryan Addeche, Grace Robinson

What problems did the user have with your design?
    One tester thought to maybe give the table a shadow to make it pop more. Both of them enjoyed the color scheme and the look and feel.
    They also said I could possibly put the form and the table side by side to fill up the space better.

What comments did they make that surprised you?
    I had to explain why a skate trick tracker might be useful, cause one of them wasn't familiar with technical skateboarding at first!

What would you change about the interface based on their feedback?
    I think I would try to make the table with data "pop" more so it doesn't look like its flat on the screen compared to the form that seems to stick out more.
    I also thought about the use of my space and putting the elements side by side, but for now I like how it is.
