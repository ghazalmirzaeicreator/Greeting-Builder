function createGreeting(firstName, lastName, timeOfDay) {
    function formatName(firstName, lastName) {
       return `${firstName} ${lastName}`; 
    }
    function getGreeting(timeOfDay) {
        if (timeOfDay === 'morning') {
            return 'Good morning';
        } else if ( timeOfDay === 'afternoon') {
            return 'Good afternoon';
        } else {
            return 'Good evening';
        }
    }

const fullName = formatName(firstName, lastName);
const greeting = getGreeting(timeOfDay);

return `${greeting}, ${fullName}`;

}

console.log(createGreeting('Ava', 'Stone', 'morning'));
console.log(createGreeting('Noah', 'Kim', 'evening'));
console.log(createGreeting('Mina', 'Patel', 'afternoon'));