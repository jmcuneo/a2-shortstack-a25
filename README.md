Brandon Yeu Assignment 2 - Short Stack: Basic Two-tier Web Application using HTML/CSS/JS and Node.js  
===
Deployment Link: https://guestlist-nnqa.onrender.com/

## Guestlist RSVP
This project is a skeleton for a larger project that I want to work on, which allows people to RSVP with their names to events. There's a large opportunity to promote other people's events, which supports guests by giving them exlusive offers and supports companies/venues by giving them customers, similar to how stores will send people coupons in return for signing up for their marketing newseltters to encourage customers to come spend. This project uses fixed and flex styling techniques.

On the home page, there is a form which takes a user's name, allows them to select an event, enter a number of guests that will come, give a phone number, and give an email. Once the user clicks the "Submit" button, their data will be recorded to the server's dataset. Users can view the full dataset in table form by clicking "Results" in the navigation bar. The Results page is intended for admins, but, here, a user can view, edit, update, and delete data from the server. Clicking "Edit" on a row will display a card in which the user can edit the respective row's data. Clicking "Delete" will delete the row. 

## Technical Achievements
- **Tech Achievement 1**: Used CSS for 28 selectors, styling qualities such as font, size, background color, text color, line color, text alignment, hover color, spacing, positioning, margins, z index, and more. 
- **Tech Achievement 2**: Maintained routes for 2 separate pages to separate the main form and the results, both accessible from all pages through the navigation bar
- **Tech Achievement 3**: Created a form for users to submit data (string, radio selection button, numbers)
- **Tech Achievement 4**: Created an easy way to view the server-side data in a tabular form (JavaScript get)
- **Tech Achievement 5**: Enable users to easily edit and delete the server's data (JavaScript post)
- **Tech Achievement 6**: Used Google Font Raleway
- **Tech Achievement 7**: Enhanced user focus by adding a hover effect when the user's cursor is over elements
- **Tech Achievement 8**: Created server logic to derive data field (total guests)
- **Tech Achievement 9**: Used flex and fixed elements

### Design/Evaluation Achievements
- **Design Achievement 1**: Used appealing color palette across site (shown below)
![Color Palette](ColorPalette.png)
- **Design Achievement 2**: Themed background image
- **Design Achievement 3**: Added shading when a user's cursor hovers over an element for focus
- **Design Achievement 4**: Made main elements centered on the screen (background transforms, table changes size, form card stays centered as viewport changes)
- **Design Achievement 5**: User Tests (See below)

### User Tests
- **Ryan Yeu**
1. Because the background is a few different colors, it can be a bit hard to see certain colors of text. You can write anything in the form inputs.
2. He is not a huge fan of the navigation bar. Although it's helpful to move around the website, it could look better with a hamburger menu.
3. I would change the navigation bar to a hamburger menu and change the background and add a filter over it so it's not as bright.

- **Laura Yeu**
1. The users filling out the form should not have access to the results. And they shouldn't be able to edit the data. It should be protected.
2. I was surprised that there were comments on the security/privacy of the site. 
3. I would make accounts for users and admins, to separate who can see the results page and edit data. 