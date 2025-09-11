Assignment 2 - Short Stack: Basic Two-tier Web Application using HTML/CSS/JS and Node.js  
===

Due: Monday, September 10, 2025, by 11:59 PM.
Grace Mahoney

## Expense Tracker
https://a2-gracemahoney.onrender.com

This project is a basic expense tracker that takes in the name of the expense, the amount (either positive or negative), and its date. Upon submission, the amount will transform into its absolute value and a new field "type" will be set to either "positive" or "negative" based on the inputted amount and sums all of the amounts. The results populate a table, showing each field. The color of the type will be either green or red based on its value (positive or negative, respectively).

HTML (12 pts):
There is one form that inputs a text, number, and date. The result is a table that displays on same page as the form. All pages validate based on the given link:
    https://validator.w3.org/

CSS (16 pts):
I used font Roboto Mono and created my own color scheme:
(https://github.com/gracm0/a2-gracemahoney/blob/color-scheme.png?raw=true)
I customized the expenses table: changing the header background color, alternating row background, type color (red/green), and border size.

Resources:
https://www.w3schools.com/css/css_form.asp
https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Your_first_form
https://www.w3schools.com/tags/ref_httpmethods.asp


## Technical Achievements
- **Tech Achievement 1**: A single-page app was created. The current data constantly shows at the bottom of the page and updates as the user submits the form. The "expenses_table" is updated through the function "renderExpenses" in the main.js file.

### Design/Evaluation Achievements
Test 1:
1. Boyer (my roomate - not in our class)
2. User had issues inputting the wrong amount occasionally.
3. They said that the amount input field is hard to understand that they need to add a negative sign.
4. I would add more instructions to the page.

Test 2:
1. Wolfe (cs student - not in our class)
2. The amount field was slightly unclear.
3. He said there default input values were a little distracting.
4. I would make the labels brighter and the default inputs less opaque.