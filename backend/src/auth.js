module.exports = (app, db) => {
    // Export a function that receives the Express app and database connection.
    // This keeps route definitions separate from app setup.

    // Sign up route: store new user credentials in plaintext as requested.
    app.post("/signup", (req, res) => {
        const { fullName, email, password } = req.body;

        if (!fullName || !email || !password) {
            return res.status(400).json({
                message: "fullName, email, and password are required"
            });
        }

        // First, check if email already exists
        db.query("SELECT Email FROM users WHERE Email=?", [email], (err, results) => {
            if (err) {
                return res.status(500).json({
                    message: "Database error",
                    error: err.message
                });
            }

            // If email already exists, return error
            if (results.length > 0) {
                return res.status(409).json({
                    message: "Email already registered. Please use a different one or log in."
                });
            }

            // Email doesn't exist, proceed with registration
            const sql = "INSERT INTO users(`Full Name`, Email, Password) VALUES (?, ?, ?)";
            
            db.query(sql, [fullName, email, password], (err, result) => {
                if (err) {
                    return res.status(500).json({
                        message: "Database error",
                        error: err.message
                    });
                }

                res.status(201).json({
                    message: "User Created."
                });
            });
        });
    });

    // Login route: compare plaintext password directly.
    app.post("/login", (req, res) => {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        db.query("SELECT * FROM users WHERE Email=?", [email], (err, results) => {
            if (err) {
                return res.status(500).json({
                    message: "Database error",
                    error: err.message
                });
            }

            if (!results.length) {
                return res.status(404).json({
                    message: "User not found."
                });
            }

            const user = results[0];
            if (password === user.Password) {
                return res.json({
                    message: "Login Successful",
                    fullName: user["Full Name"]
                });
            }

            return res.status(401).json({
                message: "Wrong password"
            });
        });
    });
};