Hrithika Ravishankar
Render Link: https://a2-hrithikaravishankar-shortstack.onrender.com

Grocery List Web App
This is a simple two-tier web app that lets users add grocery items with a category and expiration date. It should show all current items, calculates how many days until expiration (done on the server), and allows deleting items.

How to use:
1. Enter the item name, category, and expiration date in the form
2. Click "Add Item" to add it to the list
3. See the updated list below the form with days until expiration
4. Click "Delete" to remove an item from the list


********************************************************************************************************
Resources I used:
- creating an HTML Form:
    https://www.w3schools.com/html/tryit.asp?filename=tryhtml_form_submit

- used this to find how to round to nearest integer:
    https://www.w3schools.com/jsref/jsref_ceil.asp 

- https://www.w3schools.com/jsref/jsref_trim_string.asp 

styling:
- https://www.w3schools.com/css/tryit.asp?filename=trycss_forms
- https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-columns 

AI Use: Used Copilot for general syntax questions for Javascript. Was having issues getting the delete button to work so I used it to debug for that as well. 

# ************************************
****** Design Achievements: ******
# ************************************

Color palette:
#fff8f5
#d88fa2
#ecb7c1
#f3d3da (for borders and lines)
#4a2c2a

Font: 
- imported the "Delius" font from Google Fonts

CSS Layout:
- used CSS Grid in the form container:
    * grid-template-columns with auto-fit to make the form more aesthetic/readable --> added gap as well
- used box shadows and border radius on the form and table to separate them from the background
- added hover effects on buttons

Design Achievement 1:
- user tested by a friend
- task given: add a new grocery item with expiration date; then delete an item from the list.
- task was done successfully!
- strange issue:
    * everytime the page refreshed, the table would disappear, but full table (with items added already) would reappear after an item was added.
- comments:
    * User said she liked it! She found the color scheme and overall set up aesthetic and easy to follow
    * would be nice to have an edit option


# ************************************
****** Technical Achievements: ******
# ************************************
- single page app: submits data → server calculates derived field (daysUntilExpiration) → returns updated data
- frontend uses JavaScript fetch to communicate with the server asynchronously for adding and deleting items
- CSS Grid is used for form layout.
- fonts are from Google Fonts (Delius)

