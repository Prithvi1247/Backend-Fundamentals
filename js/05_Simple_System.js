const users = [
    { id: 1, name: "Alex", age: 22, active: true },
    { id: 2, name: "John", age: 17, active: false },
    { id: 3, name: "Sarah", age: 25, active: true },
    { id: 4, name: "David", age: 19, active: false },
    { id: 5, name: "Emma", age: 30, active: true }
];

// Return only users whose active property is true.

function getActiveUsers(users){
    return users.filter( u =>u.active );
}

console.log(getActiveUsers(users));
console.log((users));


// Search by name without case sensitivity
function getUserByName(users, name){
    if ( typeof name != "string") return {success : false, message: "invalid name type"};
    if( name.trim().length === 0) return {success : false, message: "empty name"};

    return users.find( t => t.name.toLowerCase().includes( name.toLowerCase() ) );
}

console.log( getUserByName(users, "Sarah") )

// Return the average age of all users.
function getAverageAge(users){
    // let sum = 0 ; 
    
    // for(const user of users){
    //     sum += user.age;
    // }
    // return sum / users.length;

    if (users.length === 0) return 0;

    const total = users.reduce(
        (sum, user) => sum + user.age,
        0
    );

    return total / users.length;

}

console.log(getAverageAge(users));


// Return a new array where the specified user's active property becomes false. Don't mutate the original array.
function deactivateUser(users, id){
    if( typeof id !== 'number') return {success:false, message: "Invalid id type"};
    
    return users.map( u => u.id === id ? {...u, active:false} : u );
    
}


console.log(deactivateUser( users,3 ).find(t => t.id ===3 ).active === users.find(t=>t.id ===3).active);
console.log(users);

function validateTitle( input ){

    if( typeof input.id  !== "number" ){
        return false;
    }

    if( input.name.trim().length === 0  ){
        return false;
    }

    return true;

}

function validateUser(user) {
    if (!user || typeof user !== "object" || Array.isArray(user)) {
        return {
            valid: false,
            message: "Invalid user object"
        };
    }

    if (typeof user.name !== "string" || user.name.trim().length === 0) {
        return {
            valid: false,
            message: "Invalid name"
        };
    }

    if (!Number.isInteger(user.age) || user.age < 18 || user.age > 100) {
        return {
            valid: false,
            message: "Age must be between 18 and 100"
        };
    }

    if (typeof user.active !== "boolean") {
        return {
            valid: false,
            message: "Active must be boolean"
        };
    }

    return { valid: true };
}
//getUserById

function getUserById(users, id){
    for( const u of users){
        if( u.id === id) return true;
    }
    return false;
}
//create User
let idCount = 6; 
function createUser(users,  user ){

    const newuser =  {
        id: idCount++,
        ...user
    };

    const newusers = [...users , newuser];

    return {
        success: true,
        data: newusers
    };
}

// Combining everything
function registerUser(users, newUser){
    if (!validateUser(newUser).valid){
        return validateUser(newUser).valid;
    }
    if( getUserByName(users, newUser.name) ){
        console.log("User already Present!")
    }
    const newusers= createUser(users,newUser);
    console.log("new array created ? :" + newusers.data.length !== users.length);

    return {success: true, data : newusers};

}   

console.log( registerUser(users, { name: "prithvi", age: 30,}).data )