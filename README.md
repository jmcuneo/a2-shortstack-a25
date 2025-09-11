Timothy Hutzley - https://a2-timothyhutzley.onrender.com

This project is a simple timing game where the player tries to stop the countdown timer as close to 0 seconds as possible 
without the timer reaching 0 seconds. Scores are saved to a leaderboard where each player can see their rank, entered name, time left until 0 seconds, and a calculated score based on their time left up to a total of 100.

## Technical Achievements

### Node.js Server
  - Implemented an HTTP server that manages a dataset of high scores entered each time a user successfully presses the stop button on time
  - Each row in the dataset has 4 fields defined earlier: 'name', 'timeMS', 'score' (which is derived from timeMS), and 'ts' (represents timestamp for ID)
  - The 'score' field is calculated using the following formula:
  
  $score = (5000 - timeMS) / 50$

### Showing Player Results
There is a highscore leaderboard table that displays all rows entered in the dataset which are fetched from */highscores* before being displayed in the table

### Form Entry
When a player successfully stops the timer before 0 seconds, a form appears for the user to enter their desired name which posts to */submit* 

### Editing/Removing Results
The table concatenates an actions column that has two buttons inside: One for editing the current rows entered name via */rename* where a new name can then be inputted right inside the table, and the other button is used to delete the current row via */delete*, where the row is entirely wiped from the dataset. 

### Frontend Display Using JS
Used the fetch() function to load, submit, delete, and edit scores and the timer used the function requestAnimationFrame() to make the countdown timer display smoothly.

### HTML
  - Used the \<form> tag with \<input> and \<button> to submit scores
  - Used the table tags \<table>, \<thead>, \<tbody>, \<tr>, and \<td> for the highscores
  - Used \<h1>, \<h2>, and \<p> for basic text

### CSS
  - Styled elements such as the table and headings directly similar to the body of the page
  - Used ID selectors such as #timer, #status, and #highscores
  - Used class selectors such as .app, .controls, .button, .board, and .nameEntry
  - Used flexboxes in .controls and .nameEntry
  - Changed the colors of the start, stop, and submit buttons to green, red, and dark blue to distinguish them better

## Design Achievements

Evaluation by Peter Czepiel:
  - Problem with the random bar under timer before it is started initially and the fact that all the text is white and kind've looks the same
  - Surprised me with the comment on the text color and how it feels very uniform
  - I would remove the random bar under the timer, possibly change it to a better placeholder and try to diversify how I present text on the site

Evaluation by Shawn Patel:
  - Problem with the random bar under timer beofer it is started initially and mentioned the table floating in the middle is a little strange when there are no scores currently in the table
  - Surprised me with the comment on the table and made me realize it is just floating there, espcially whne no scores have been logged yet.
  - I would move the highscores table to the side or present the timer in a way to where it fills up more space and makes the highscore table appear less random when no scores have yet to be entered.

### Google Font
I used the **Happy Monkey** font for the body text in my site