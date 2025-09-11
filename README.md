Anime Tracker

This is a basic application which allows users to keep track of their anime series and episodes as well as progress and categories. The application showcases the use of HTML, CSS, JavaScript and Node.js in a client-server setting and performs real time calculations to derive fields such as progress and category.

Features

Add anime: save new anime by entering the title, the no. of episodes, episodes watched and status.

Delete anime: use the Delete button to remove anime.

Derived fields: the server calculates fields such as:

progress: % of episodes watched.

category: based on total episodes as “Short”, “Medium”, or “Long.”

Dynamic processing: the table is updated without the need to refresh the page.


To view, go visit the page on render: https://a2-guillermowiandt-a25.onrender.com

Folder Structure

project/
│
├─ public/
│   ├─ index.html
│   ├─ css/
│   │   └─ main.css
│   └─ js/
│       └─ main.js
│
└─ server.improved.js


Technical Achievements

Dynamic client server Communication: used to add and delete anime entries on the fly using the Fetch API with Json.

Derived Fields on Server: progress and category sent to clients are calculated on the server.

Single Page App.

