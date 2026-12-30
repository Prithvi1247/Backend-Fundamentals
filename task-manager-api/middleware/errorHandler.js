

export default function handleError(err, req, res, next){

    const code = (err.statusCode ) ?? 500 ;
    
    console.log(err.message);

    return res.status(code).json({
        message: err.message
    })
}