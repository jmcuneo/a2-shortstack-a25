
---
Tiffany Semexant
https://a2-tiffanysemexant-a25.onrender.com

## Movie-Reviewer
This project allows the user to keep track of movies they've watched and their reviews of them. The user enters the name
of the movie, the year that it was released, their rating of the movie (based on a scale of 0 - 10 stars), and an optional review. Once they submit, the entry will be added to the table at the bottom of the page, and includes a ranking of the movie in relation to other entries they made. They can also edit their rating and/or review of the movie by entering the same information about the movie title and release year. Similary, they need to enter the name and year of a movie and then click delete in order to delete an existing entry. I used the CSS grid positioning. 

## Technical Achievements
- **Tech Achievement 1**: This part was quite challenging, mostly because I didn't fully understand the sample code. I didn't quite understand what to do with the handlePost() function. But once I got a general gist of what to do after rewatching the lectures from last week, I was able to make the submited data be stored in the server. I then had difficulties with getting the server data to appear properly on the page. I heavily consulted the HTML, CSS, and JavaScript tutorials on https://www.w3schools.com/. I created the form using html, edited it to look nice using css, and then created it's functionalities using javascript in both the server.improved.js and main.js files. I decided to create a derived field called "ranking" that was based off how high the entry was related in relation to the other entries in the server. This created an extra layer of challenge. If the user added, edited, or deleted an entry, then rankings would have to be recalculated each time by cycling through all the data on the server. 

### Design/Evaluation Achievements
- **Design Achievement 1**: 
1. Lee 
2. The student didn't seem to have any problems with my design aside from not knowing which entries were required and which were not. 
3. They said that it was pretty impressive how much I added and that I did more effort than I needed to. 
4. Based on their feedback, I should ammend the site so that it displays data based on the ranking of an entry. Based on watching them, I also think that I should make it clear when submiting or deleting doesnt' work based on user error, because for now, the table just stays the same. 