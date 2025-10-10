# Aishwarya Silam - Habit Tracker
## Assignment 2 - Short Stack: Basic Two-tier Web Application using HTML/CSS/JS and Node.js  

## Render link: https://a2-aishwaryasilam.onrender.com

This application is a simple full-stack webpage that allows users to add, edt, and delete personal habits. Each habit can be logged with a name/description, frequency (in days), and the "next due date" of the habit. This uses a custom Node.js server to handle the static file serving and a REST APIL to manage the habits.

To add a habit you can type in the necessary information that is requested to be provided at the top of the screen and the habit will be added onto the list below. 

To delete a habit select the "Delete" button on the habit you would like to delete.

To edit a habit select the "Edit" button on the habit you would like to edit. At the top of the screen the textbox and frequency selector will be updated with the sleected habit information, allowing the user to make any necessary changes and select "Update Habit" to see their changes implemented in the list. 

## Technical Achievements
- **1: Single-Page App Behavior**: The interface for the habit tracker is single-page, meaning the form to add adn the form to edit habits and the resulting habit table are all on the same page. When the user submits a new habit or edits an existing habit the frontend fetches the updated data and updates the table dynamically without hacing to reload the page to update. It was importnat for me to keep in mind the user side of the habit table had to be in sync with the server to make sure any changes being made to the habit table were updateing properly.

- **2: Editing A Habit Function**: Instead of simply adding and deleting a habit, the user can edit existing habits. When the "Edit" button is selected the form to udpate is pre-filled with existing information and resubmitting the form sends a PUT request to the server which updates the field. This was a little tricky for me to manage the Add/Edit differences in the form.

- **3: Overdue Habits Highlighted**: For user accessibility I automated the habits that are past the next due date to be automatically highlighted in red in the main table. This is computing dynamically every time the table is rendered based on the current date.

### Design/Evaluation Achievements
- **1: UI Simple**: I maintained a simple and visually clean interface. Since this is a habit tracker it cna get cluttered very quickly based on how detialed the user would like to be with their descriptions and just how many habits they are tracking. I wanted to make sure the webpage didn't feel overwhelming at any point and kept it to a very simple color palette, font formatting, etc. To make it more convenient and pop out ot he user I wanted to make sure overdue habits pop out by color, allowing it to grab the users attention immediately. 
- **2: User Testing (Very Informal)**: I briefly asked a few of my classmates to naviagete the webpage with no guidance from me. It seemed the wording and button placement was very intuitive. One small issue with my interface that I noticed was pretty reoccuring was when the Edit button was selected for a habit. Most of my peers assumed they would be able to edit their habit info directly on the chart, so I think I would try to visually create a distinction to avoid the confusion of editign the habit and adding the habit in the same location. Either by color or changign the location of where the user edits the habit.