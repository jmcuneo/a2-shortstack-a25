Assignment 2 - Short Stack: Basic Two-tier Web Application using HTML/CSS/JS and Node.js  
===


Your application is required to implement the following functionalities (4 pts each, total 20 pts):
- a `Server` which not only serves files, but also maintains a tabular dataset with 3 or more fields related to your application
- a `Results` functionality which shows the entire dataset residing in the server's memory
- a `Form/Entry` functionality which allows a user to add or delete data items residing in the server's memory
- a `Server Logic` which, upon receiving new or modified "incoming" data, includes and uses a function that adds at least one additional derived field to this incoming data before integrating it with the existing dataset
- the `Derived field` for a new row of data must be computed based on fields already existing in the row. 
For example, a `todo` dataset with `task`, `priority`, and `creation_date` may generate a new field `deadline` by looking at `creation_date` and `priority`

Your application is required to demonstrate the use of the following concepts:

HTML (4 pts each, total 16 pts):
- One or more [HTML Forms](https://developer.mozilla.org/en-US/docs/Learn/HTML/Forms), with any combination of form tags appropriate for the user input portion of the application
- A results page displaying all data currently available on the server. You will most likely use a `<table>` tag for this, but `<ul>` or `<ol>` could also work and might be simpler to work with. Alternatively, you can create a single-page app (see Technical Acheivements) but this is not a requirement.
- All pages should [validate](https://validator.w3.org)
- If your app contains multple pages, they should all be accessible from the homepage (index.html)

CSS (4 pts each, total 16 pts):
- CSS styling of the primary visual elements in the application
- Various CSS Selector functionality must be demonstrated:
    - Element selectors
    - ID selectors
    - Class selectors
- CSS positioning and styling of the primary visual elements in the application:
    - Use of either a CSS grid or flexbox for layout
    - Rules defining fonts for all text used; no default fonts! Be sure to use a web safe font or a font from a web service like [Google Fonts](http://fonts.google.com/)
- CSS defined in a maintainable, readable form, in external stylesheets 

JavaScript (4 pts):
- At minimum, a small amount of front-end JavaScript to get / fetch data from the server; a sample is provided in this repository.

Node.js (4 pts):
- An HTTP Server that delivers all necessary files and data for the application, and also creates the required `Derived Fields` in your data. 
A starting point is provided in this repository.

Deliverables
5. (5 pts) Ensure that your project at least starts with the proper naming scheme `a2-FirstnameLastname` so we can find it.

Acheivements
---

Below are suggested technical and design achievements. You can use these to help customize the assignment to your personal interests. These are recommended acheivements, but feel free to create/implement your own... just make sure you thoroughly describe what you did in your README and why it was challenging. ALL ACHIEVEMENTS MUST BE DESCRIBED IN YOUR README IN ORDER TO GET CREDIT FOR THEM. Remember, the highest grade you can get on any individual assignment is a 100%.

*Technical*
- (5 points) Create a single-page app that both provides a form for users to submit data and always shows the current state of the server-side data. To put it another way, when the user submits data, the server should respond sending back the updated data (including the derived field calculated on the server) and the client should then update its data display.

- (5 points) In addition to a form enabling adding and deleting data on the server, also add the ability to modify existing data.


---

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

