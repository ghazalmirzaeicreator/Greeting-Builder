# Greeting Builder

A JavaScript project that builds formatted greeting messages using reusable string functions. It combines a person's first and last name with a greeting based on the time of day.

## Project Page URL
https://roadmap.sh/projects/js-greeting-builder

## Project Structure
- index.js - Main JavaScript file containing the greeting logic and test calls.
- index.html - Optional HTML file (if used to preview/run in browser).

## Functions Overview

### createGreeting(firstName, lastName, timeOfDay)
The main function that generates the final greeting string. It uses two helper functions internally:

- **formatName(firstName, lastName)**: Combines the first and last name into a full name string (e.g., Ava Stone).
- **getGreeting(timeOfDay)**: Returns the appropriate greeting prefix based on the time of day:
  - 'morning' → 'Good morning'
  - 'afternoon' → 'Good afternoon'
  - Any other value (e.g., 'evening') → 'Good evening'

Finally, createGreeting returns the formatted string: `` ${greeting}, ${fullName} ``.

## Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine to run the JavaScript file in the terminal.

## How to Run the Project

1. Clone the repository:
   `bash
   git clone https://github.com/ghazalmirzaeicreator/Greeting-Builder.git

