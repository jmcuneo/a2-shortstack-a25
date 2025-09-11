# Fridge Management
This project is a fridge manager web app. Users can add ingredients with units to their fridge, it adds an expiration date, and then you can, delete or update them. 

CSS Positioning Technique: I primarily used flexbox for layout, laying out the buttons comfortably in each form. Margin was used to center the sections.

https://a2-alexanderkraemling.onrender.com/

## Technical Achievements
- Live updates:
When the user submits new ingredients, or deletes them, the server responds with the updated fridge data. The client immediately refreshes the display without needing a page reload.

- Modify data:
When the user adds an already existing ingredient, it updates the existing ingredient and adds the new amount to the old amount.

## Design Achievements
1. Fang
2. She did not like that you had to delete and entire ingredient, and not just modify an amount down.
3. She said she liked the styling.
4. I would add modification in the form.

1. Kurtz
2. He did not like that there were so few options for units
3. He liked that it updated automatically
4. I would add some more unit options

## HTML 
- Used a form to input new ingredients
- Automatically shows table results from the db
- No errors
- No other pages. Single page

## CSS
- Used story script font
- Used sections to make easy parts. One section for the input, one section for showing fridge
  - Also added rounded borders and shadows to make it pop better
- Selected by section, by button, by .delete button class
- Used flex to separate the boxes in the ingredient form
  - Used margin and gap to keep some distances
  - Use space between to space the add button at the end
- CSS is in a separate .css sheet

## JavaScript
- Handles requests

## Node.js
- Javascript included, used to send requests, add expiration date, etc. Also to add units and use units from the db.
