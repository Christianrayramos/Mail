# CS50 Mail
## A Django-based email client with a dynamic frontend powered by JavaScript.

### Overview
This project is part of Harvard’s CS50 Web Programming with Python and JavaScript course.
It implements a full webmail interface using Django on the backend and asynchronous JavaScript on the frontend to load and update mailboxes without page reloads.

### Features 
- User registration, authentication, and session handling
- View inbox, sent mail, and archived mail
- Compose and send emails
- Reply to existing messages with prefilled fields
- Archive and unarchive emails
- Dynamic mailbox rendering using JavaScript and the Fetch API
- RESTful API endpoints for all mail operations

## How to Run this Application
- Clone the repository to your local machine and navigate into the project directory
- Install dependencies listed in the requirements.txt file by running pip install -r requirements.txt.
- Apply database migrations using python manage.py makemigrations followed by python manage.py migrate.
- Start the development server by running python manage.py runserver.
- Open your browser and go to http://127.0.0.1:8000/ to access the app.