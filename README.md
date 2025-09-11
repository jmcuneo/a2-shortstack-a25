Assignment 2 - Short Stack: Basic Two-tier Web Application using HTML/CSS/JS and Node.js  
===

Website link: https://a2-matthewpapesh-v2.onrender.com/

## Project Summary:
The website is a software engineering job application portal. The user provides a record with fields for (1) their name, (2) preferred programming language, and (3) the amount of years they have been professionally working with that language. A user my submit more than one application for various developer roles, and they can be based on different programming languages specified on each submission. In addition to this, the name is a text field, the preferred programming language field is text, but with a drop down menu for choosing among the most popular answers, and the number of years of experience expects an integer. 

Upon submitting the form, a pop-up, smaller window will appear to confirm the successful receiving on the employer's end (server-side). This is seen with the pop-up saying: "ob App Completed!". HOWEVER, if the applicant / user submits and states that they have less than a year of experience (that field is zero or less), either the application is invalid (negative years), or the user is not yet experience enough for even an entry level position! In either case, the pop-up then states, "Not Qualified for Job :(" 

Then, the server determines what job to actually consider the user for. The server decides, for the employer, if the user is an entry level, junior level, or senior level dev, and should be considered as such in the application process, and assigns that level to them. This is the derived field for the data submission on the server-side. At least a year of experience is needed to be entry level, 2 to 4 years for junior level, or 5 or more years to be senior level. This data, for each applicant is stored in JSON format in appdata on the server-side. 

Then, someone is getting fired, because there is a "reveal applicant roster" button on the main application portal page! This button, on the user side, requests the appdata from the server and then displays the most recent version of it in a table on the job app portal! If the button is toggled, the table will go away (ssh!), but if the user toggles the table back up again, it will refresh if the table has seen any new submissions. 

---
## Technical Achievements
- First, a drop down was used for the CS Background field of the job app submission form. This was done with a datalist tag, that listed out all possible drop down items for the field. This was in index.html. "programming-langs" was the id it was given, at each item was enclosed in option tags. Since this list has an id, it could be assigned to the second input tag within the tagged form while also giving it an initial place holder. Each input tag specifies the type of expected input, among of which were text and numbers. 
### client-side:
- Second, the form runs a submit function in JS that queries the data from each field input tag, takes each field and parses into JSON to then POST onto the server. 
- Third, upon receiving a successful POST to the server on the form submission, a message is returned in the response and it is posted in the a pop-up window. If the window says that a user does not qualify for the job, then their submission does not get added to the server-side database. 
- When the "Show Applicants" button is used, the table created/or removed is done so within a specific div container that has an id. The table is created or removed base on if it is already found. This is determined by looking for the element by the id. If nothing is found, it is created, if it is found, it is removed to toggle the viewing by use of the one button. The table, upon creation, uses  <td> tags for containing data that are enclosed in <tr> tags for a given row. All rows are contained in a <tbody> tag. The body proceeds after the <thead> tag that contains the table header row of column names. This is a row enclosed by <tr> tags with each name enclosed in <th> tags. The head and body are enclosed in <table> tags. 
- Challenges for this section were learning of droplists for a drop down field on the submission in addition to tables and how to create a table from JSON data in JS. A final major challenge was learning that there is a direct close function that can be called from a button so that the pop-up window could be closed when clicking the pop-up Ok button. 
### server-side:
- Delegating server tasks based on the type of GET or POST request. When getting a POST request, the server understands to parse the data it is given. The server expects a json format. A challenge was parsing that format, to say an integer, to derive the job level (entry, junior, senior) from the submission form. Then, after this derived field is made, it in addition to the rest of the submission from the user are parsed into a new JSON entry into the server database known as the appdata JSON variable. A OK response is sent back to the user with a message of "Job App Completed!". This indicates the submission actually has been recorded. This was a challenge as to learn how to parse JSON and also handle http protocols for receiving GET and POST and sending statuses back to the user. 
- Upon handling a GET protocol from the user, the request url is viewed to see if it specified "/data" that indicates that we are not retrieving the website contents, like html, but that we want the data stored on the server this time. This was interesting so as to understand how the server not only keeps the website afloat, but distinguishes these kinds of requests from that of data handling. In the event of data handling, `appdata` is sent back in the response to be viewed in the client-side table. 

---
## Design Achievements
- First, the website was organized by divs to create a form container that would be grey and contrast with the white website background color. A div with a flex box would then, inside this container, house a bulleted list of headers describing the fields of the form, and on the right, the html form itself with the submission button. This margins were tuned to ensure the headers would align with the text boxs for giving input for each field. 

- Second, a custom Google font was used to add some spice to the title of the job application form so that prospective employees would get fired up for the future paperwork and office life to come. This font was also styled for all h3 text. 

- The submission for used an off-white color to contrast against the dark background of the actual form when it is displayed. This was also done for the toggled table of applicants that could be viewed, that was called "Show Applicants". This was so that the data would not be white text on a white background. 

