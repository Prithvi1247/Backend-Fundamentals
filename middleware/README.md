Express Middleware
CRUD completed
This is an important concept for backend interviews and real-world API development.

3. What is middleware?
Middleware is simply a function that executes during the request-response cycle.

Imagine a request coming into your server:
Client request

Middleware 1 — Logging
Log incoming requests

Middleware 2 — Authentication
Verify user identity
Route handler
Execute business logic
HTTP response


Middleware can:
- Execute code.
- Access and modify req and res.
- End the request-response cycle.
- Pass control to the next middleware using next().

4. Your first custom middleware

Add this to your existing application:
function logger(req, res, next) {
    console.log(`${req.method} ${req.url}`);

    next();
}

app.use(logger);


Now every incoming request will be logged.

Example:
GET /
GET /alltasks
POST /createTask
PATCH /tasks/1
DELETE /tasks/2


What does next() do?

It tells Express to continue to the next middleware or matching route handler.

Without next() or sending a response, the request will remain hanging.

5. Three middleware types to know
Type	Purpose	Example

 - Application-level - Applied to the application	app.use(logger)

 - Router-level - Applied to a specific router	router.use(auth)

 - Error-handling	Handles application errors	(err, req, res, next)

You've already used built-in middleware:
app.use(express.json());


It parses incoming JSON request bodies.