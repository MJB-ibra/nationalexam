require("dotenv").config();

const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const bcrypt = require("bcrypt");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const app = express();


// =====================
// Middleware
// =====================

app.use(express.json());

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
    })
);

app.use(cookieParser());


// =====================
// Session
// =====================

app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            secure: false,
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000,
        },
    })
);


// =====================
// Database Connection
// =====================

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

db.connect((err) => {
    if (err) {
        console.log("Database Error:", err);
    } else {
        console.log("Database Connected");
    }
});

app.post("/departments", (req, res) => {
    console.log(req.body); // CHECK THIS

    const { DepartName } = req.body;

    db.query(
        "INSERT INTO depart (DepartName) VALUES (?)",
        [DepartName],
        (err) => {
            if (err) {
                console.log(err);
                return res.status(500).json(err);
            }

            res.json({ message: "Added" });
        }
    );
});



// =====================
// Register User
// =====================

app.post("/register", async (req, res) => {
    try {
        const { UserName, Password } = req.body;

        const hashedPassword = await bcrypt.hash(Password, 10);

        const sql =
            "INSERT INTO Users(UserName, Password) VALUES(?,?)";

        db.query(
            sql,
            [UserName, hashedPassword],
            (err, result) => {
                if (err) {
                    return res.status(500).json(err);
                }

                res.json({
                    success: true,
                    message: "User Registered Successfully",
                });
            }
        );
    } catch (error) {
        res.status(500).json(error);
    }
});

app.get("/dashboard-stats", (req, res) => {
    const data = {};

    const sql1 = "SELECT COUNT(*) AS total FROM Employee";
    const sql2 = "SELECT COUNT(*) AS total FROM depart";
    const sql3 = "SELECT COUNT(*) AS total FROM Positions";
    const sql4 = "SELECT COUNT(*) AS total FROM Employee WHERE EmpStatus='On Leave'";

    db.query(sql1, (err, emp) => {
        if (err) return res.status(500).json(err);

        data.employees = emp[0].total;

        db.query(sql2, (err, dep) => {
            if (err) return res.status(500).json(err);

            data.departments = dep[0].total;

            db.query(sql3, (err, pos) => {
                if (err) return res.status(500).json(err);

                data.positions = pos[0].total;

                db.query(sql4, (err, rep) => {
                    if (err) return res.status(500).json(err);

                    data.reports = rep[0].total;

                    res.json(data);
                });
            });
        });
    });
});

// =====================
// Login
// =====================

app.post("/login", (req, res) => {
    const { UserName, Password } = req.body;

    const sql = "SELECT * FROM Users WHERE UserName=?";

    db.query(sql, [UserName], async (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        if (result.length === 0) {
            return res.status(401).json({
                message: "Invalid Username",
            });
        }

        const validPassword = await bcrypt.compare(
            Password,
            result[0].Password
        );

        if (!validPassword) {
            return res.status(401).json({
                message: "Invalid Password",
            });
        }

        req.session.user = {
            UserID: result[0].UserID,
            UserName: result[0].UserName,
            EmpID: result[0].EmpID,
        };

        res.json({
            success: true,
            message: "Login Successful",
            user: req.session.user,
        });
    });
});

// =====================
// Check Login
// =====================

app.get("/check-auth", (req, res) => {
    if (req.session.user) {
        return res.json({
            loggedIn: true,
            user: req.session.user,
        });
    }

    res.json({
        loggedIn: false,
    });
});

// =====================
// Logout
// =====================

app.get("/logout", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ message: "Logout failed" });
        }

        res.clearCookie("connect.sid"); // session cookie
        res.json({ message: "Logged out successfully" });
    });
});

// =====================
// GET Positions
// =====================

app.get("/positions", (req, res) => {
    const sql = "SELECT * FROM positions";

    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);

        res.json(result);
    });
});


// =====================
// ADD Position
// =====================

app.post("/positions/add", (req, res) => {
    const { PosName, RequiredQualification } =
        req.body;

    const sql =
        "INSERT INTO Positions(PosName, RequiredQualification) VALUES (?, ?)";

    db.query(
        sql,
        [PosName, RequiredQualification],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({
                success: true,
                message: "Position Added",
            });
        }
    );
});


// =====================
// UPDATE Position
// =====================
app.put("/positions/:id", (req, res) => {
  const { id } = req.params;
  const { PosName, RequiredQualification } = req.body;

  const sql =
    "UPDATE positions SET PosName = ?, RequiredQualification = ? WHERE PosID = ?";

  db.query(sql, [PosName, RequiredQualification, id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Position updated successfully" });
  });
});


// =====================
// DELETE Position
// =====================

app.delete("/positions/:id", (req, res) => {
    const id = req.params.id;

    const sql =
        "DELETE FROM Positions WHERE PosID=?";

    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({
            success: true,
            message: "Position Deleted",
        });
    });
});


app.put("/departments/:id", (req, res) => {
    const { id } = req.params;
    const { DepartName } = req.body;

    const sql = "UPDATE depart SET DepartName = ? WHERE DepartID = ?";

    db.query(sql, [DepartName, id], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({ message: "Department updated" });
    });
});


// =====================
// DELETE Department
// =====================

app.delete("/departments/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM depart WHERE DepartID = ?";

    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({ message: "Department deleted" });
    });
});



app.get("/employees", (req, res) => {
    const sql = `
    SELECT e.*, d.DepartName, p.PosName
    FROM employee e
    JOIN depart d ON e.DepartID=d.DepartID
    JOIN positions p ON e.PosID=p.PosID
  `;

    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);

        res.json(result);
    });
});

app.get("/employees/:id", (req, res) => {
    const id = req.params.id;

    const sql =
        "SELECT * FROM Employee WHERE EmpID=?";

    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json(result);
    });
});

app.post("/employees", (req, res) => {
    const {
        EmpFirstName,
        EmpLastName,
        EmpDateOfBirth,
        EmpGender,
        EmpAddress,
        EmpTelephone,
        EmpEmail,
        EmpHireDate,
        EmpStatus,
        DepartID,
        PosID,
    } = req.body;

    const sql = `
  INSERT INTO Employee(
    EmpFirstName,
    EmpLastName,
    EmpDateOfBirth,
    EmpGender,
    EmpAddress,
    EmpTelephone,
    EmpEmail,
    EmpHireDate,
    EmpStatus,
    DepartID,
    PosID
  )
  VALUES(?,?,?,?,?,?,?,?,?,?,?)
  `;

    db.query(
        sql,
        [
            EmpFirstName,
            EmpLastName,
            EmpDateOfBirth,
            EmpGender,
            EmpAddress,
            EmpTelephone,
            EmpEmail,
            EmpHireDate,
            EmpStatus,
            DepartID,
            PosID,
        ],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({
                success: true,
                message: "Employee Added",
            });
        }
    );
});

app.put("/employees/:id", (req, res) => {
    const id = req.params.id;

    const {
        EmpFirstName,
        EmpLastName,
        EmpDateOfBirth,
        EmpGender,
        EmpAddress,
        EmpTelephone,
        EmpEmail,
        EmpHireDate,
        EmpStatus,
        DepartID,
        PosID,
    } = req.body;

    const sql = `
  UPDATE Employee SET
  EmpFirstName=?,
  EmpLastName=?,
  EmpDateOfBirth=?,
  EmpGender=?,
  EmpAddress=?,
  EmpTelephone=?,
  EmpEmail=?,
  EmpHireDate=?,
  EmpStatus=?,
  DepartID=?,
  PosID=?
  WHERE EmpID=?
  `;

    db.query(
        sql,
        [
            EmpFirstName,
            EmpLastName,
            EmpDateOfBirth,
            EmpGender,
            EmpAddress,
            EmpTelephone,
            EmpEmail,
            EmpHireDate,
            EmpStatus,
            DepartID,
            PosID,
            id,
        ],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({
                success: true,
                message: "Employee Updated",
            });
        }
    );
});

app.delete("/employees/:id", (req, res) => {
    const id = req.params.id;

    const sql =
        "DELETE FROM Employee WHERE EmpID=?";

    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({
            success: true,
            message: "Employee Deleted",
        });
    });
});

// =====================
// Search Employee
// =====================

app.get("/employees/search/:keyword", (req, res) => {
    const keyword = `%${req.params.keyword}%`;

    const sql = `
    SELECT *
    FROM Employee
    WHERE EmpFirstName LIKE ?
    OR EmpLastName LIKE ?
  `;

    db.query(
        sql,
        [keyword, keyword],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json(result);
        }
    );
});

app.get("/departments/geet", (req, res) => {
    const sql = "SELECT * FROM depart";

    db.query(sql, (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ message: "Error fetching departments" });
        }

        res.json(result);
    });
});

// =====================
// Employees On Leave Report
// =====================

app.get("/reports/onleave", (req, res) => {
    const sql = `
  SELECT
  d.DepartName,
  e.EmpFirstName,
  e.EmpLastName,
  e.EmpStatus
  FROM Employee e
  JOIN Depart d
  ON e.DepartID=d.DepartID
  WHERE e.EmpStatus='On Leave'
  ORDER BY d.DepartName
  `;

    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);

        res.json(result);
    });
});

app.get("/reports/onleave/count", (req, res) => {
    const sql = `
  SELECT COUNT(*) AS TotalOnLeave
  FROM Employee
  WHERE EmpStatus='On Leave'
  `;

    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);

        res.json(result[0]);
    });
});

app.listen(process.env.PORT, () => {
    console.log(
        `Server Running On Port ${process.env.PORT}`
    );
});