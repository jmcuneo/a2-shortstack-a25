Assignment 2 - Short Stack: Basic Two-tier Web Application using HTML/CSS/JS and Node.js  
Marie Hearst
===
https://a2-mariehearst-a25.onrender.com/
The render project doesnt accurately show the data but I am unable to fix it now. I used the node server and localhost to rest

## Library Book Return
My project is a library book return system where a librarian can input the name of who took the book out, the name of the book, the day it was checked out, and the day it was returned. They can remove and input new data and the table will update to match it. I accomplished this by checking how data was sent and recieved and making a new asynchronous function called updateTable that will make sure the table always matches the appdata in the server. To delete from the table, I made a new post handler for delete and made a function that removes the indexed data from appdata when the user presses its associated button. 

For a derived field, I put in the days the book was checked out. If the book doesnt have a return date, the field will instead show that the book has yet to be returned.

## Technical Achievements
- **Tech Achievement 1**: Using a new asynchronous function called updateTable, I created a single page that always shows the information in the servers appData, thus completing the requirements for the suggested first tech achievement. It updates when any new data is added or deleted, all with the derived field being handled properly.

### Design/Evaluation Achievements
- **Design Achievement 1**: I tested my interface with two students. I asked them to add the data of a new user with a name of their choice, who checked a bok of their choice on a date of their choice. They can also decide if the book has been returned or not and on what day. Then they are to delete any record they wish.

Song - Song found the experience to be very straightforeword. She did not have any notes on how to improve the UX design as it was a very simple process. One thing I noticed is that she did not see the calender that date fields can be inputed with and instead opted to type the date in. She ended up having "Lemon Pop" check out "Crime and Punishment" in the year 3111, which had yet to be returned. Deleting this entry was also simple for her. Based on her feedback, I think that I would need to add more interactivity to the table itself, so that if someone accidentally put in the year 3111, they could edit it instead of deleting it and starting over.

Augustine - Augustine also had a very straightforeward process in adding a new log. He added "Will Treaty" who took out the book "Rangers Apprentice" on "2025-04-20" and returned it on "2025-04-30". Similar to song, he did not see the calender could be clicked to add dates that way. He also did not find any of the of the exceptions for the derived field as his dates were properly inputted.


