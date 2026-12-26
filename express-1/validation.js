function validateTitle( input ){

    if( typeof input.id  !== "number" ){
        return false;
    }

    if( input.title.trim().length === 0  ){
        return false;
    }

    return true;

}

function validateTask(data) {
    if (!data || typeof data !== "object" ) {
        return {
            valid: false,
            message: "Invalid task data"
        };
    }

    if (!validateTitle(data)) {
        return {
            valid: false,
            message: "Title is required or check id type"
        };
    }

    return {
        valid: true,
        message: "Valid task"
    };
}

const idandtitles = [
    {id : 1 , task: "task1"},
    {id : 2 , task: "task2"},
    {id : 3 , task: "task3"},
    {id : "myguy" , task: " "},
    {id : 234 , task: ""},
];

idandtitles.forEach( t => console.log(validateTask(t)) ) ;


module.exports = {validateTask};