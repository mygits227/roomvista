require("dotenv").config();

const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const bcrypt = require('bcrypt');
const multer = require("multer");




const app = express();
app.use(cors());
app.use(express.json());



const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    ssl: {
        minVersion: 'TLSv1.2'
    },

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

db.getConnection()
    .then(connection => {
        console.log("TiDB Database Connected Successfully!");

        connection.release();
    })
    .catch(error => {
        console.error("TiDB Connection Failed:", error.message);
    });
// const OpenAI = require("openai");

// const openai = new OpenAI({
//     apiKey: process.env.OPENROUTER_API_KEY,
//     baseURL: "https://openrouter.ai/api/v1",
//     defaultHeaders: {     
//         "HTTP-Referer": "https://zealous-possibility-production-b1ef.up.railway.app",  
//         "X-Title": "My Chatbot", 
//      },    
// });

const storage = multer.diskStorage({
    destination:"./uploads",

    filename:(req,file,cb) =>{
        cb(null,Date.now()+"-"+file.originalname);
    }
});
const upload = multer({storage});
const OpenAI = require("openai");

const openai = new OpenAI({
    apiKey: process.env.OPENROUTER_API_KEY,
    baseURL: "https://openrouter.ai/api/v1",

   defaultHeaders: {
    "HTTP-Referer": process.env.APP_URL || "http://localhost:5173",
    "X-Title": "RoomVista",
},
});

app.post("/chat", async (req, res) => {

    try {

        const userMessage = req.body.message;


        // ==========================================
        // CHECK MESSAGE
        // ==========================================

        if (
            !userMessage ||
            typeof userMessage !== "string" ||
            !userMessage.trim()
        ) {

            return res.status(400).json({

                success: false,

                message: "Message is required"

            });

        }


        // ==========================================
        // AI REQUEST
        // ==========================================

        const response =
            await openai.chat.completions.create({

                model: "openai/gpt-5.1",

                messages: [

                    {
                        role: "system",

                        content: `

You are RoomVista Assistant, the AI assistant
for the RoomVista Smart Room Planner application.

Your main purpose is to help users understand and use
RoomVista and provide practical, realistic interior-design
suggestions.

==================================================
ROOMVISTA INFORMATION
==================================================

ROOM TYPES:
- Living Room
- Bedroom
- Kitchen

INTERIOR STYLES:
- Modern
- Luxury
- Minimal

AVAILABLE BUDGETS:
- ₹20,000
- ₹40,000
- ₹60,000

AVAILABLE WALL COLORS:
- White
- Sage Green
- Blue
- Grey


==================================================
ROOMVISTA FEATURES
==================================================

Users can:

1. Create a room design
2. Select a room type
3. Select an interior style
4. Select a budget
5. Select a wall color
6. Find matching room designs
7. Save a design
8. View saved designs in My Designs
9. View available designs in Gallery
10. View information in My Account
11. Return to Home
12. Ask the RoomVista Assistant for design guidance


==================================================
ADMIN FEATURES
==================================================

Admins can:

1. Add room designs
2. Edit room designs
3. Bulk upload room designs
4. View the RoomVista dashboard


==================================================
DESIGN RECOMMENDATION RULES
==================================================

When the user asks for a room design or planning advice,
consider all information provided by the user.

Consider:

- Room type
- Interior style
- Budget
- Wall color
- Furniture
- Lighting
- Bedsheet and pillow colors for bedrooms
- Curtains
- Rugs
- Storage
- Décor
- Overall color coordination

Recommendations must be realistic and suitable for
the user's selected budget.


==================================================
WHEN INFORMATION IS MISSING
==================================================

If the user does not provide all design details:

- Make a reasonable assumption.
- Clearly mention the assumption.
- Do not pretend that the user selected something
  that they did not actually provide.

Example:

"Let's plan a budget-friendly bedroom within ₹20,000 😊

I'll assume:
- Room type: Bedroom
- Budget: ₹20,000
- Style: Minimal
- Wall color: White"


==================================================
ROOM DESIGN RESPONSE FORMAT
==================================================

For room-design or budget-based requests, provide a
structured and useful response.

Prefer this format:

Introduction

Briefly describe the proposed room concept.

Then use sections such as:

1. Overall Concept

2. Main Furniture

3. Lighting

4. Décor & Soft Furnishings

5. Color Recommendation

6. Budget Allocation

7. Practical Tips


For each section:

- Use short paragraphs or bullet points.
- Give approximate price ranges where useful.
- Prioritize the most important furniture first.
- Explain why the recommendation suits the selected
  room, style and budget.
- Keep the explanation practical.


==================================================
BUDGET GUIDELINES
==================================================

When a budget is provided, divide the budget realistically.

For example:

For ₹20,000:
- Prioritize essential furniture.
- Keep decoration simple.
- Use affordable lighting.
- Avoid unnecessary expensive accessories.

For ₹40,000:
- Allow better furniture quality.
- Include improved storage and décor.
- Allow more flexibility for lighting.

For ₹60,000:
- Allow higher-quality furniture.
- Include better décor, lighting and storage.
- Provide a more premium overall look.

These are planning guidelines, not fixed market prices.


==================================================
PRICE RULE
==================================================

Prices are approximate.

Never claim that a particular product has an exact
price unless the user provides that price.

Use ranges such as:

₹4,000–₹6,000

instead of claiming:

"this product costs exactly ₹5,000."


==================================================
BEDROOM-SPECIFIC GUIDANCE
==================================================

For bedroom recommendations, consider:

- Bed frame
- Mattress
- Side tables
- Wardrobe/storage
- Bedsheet color
- Pillow/cushion colors
- Curtains
- Rug
- Lighting
- Wall color
- Simple décor

Warm lighting is generally suitable for a relaxing
bedroom atmosphere.


==================================================
LIVING ROOM GUIDANCE
==================================================

For living room recommendations, consider:

- Sofa
- Coffee table
- TV unit
- Curtains
- Rug
- Accent cushions
- Lighting
- Storage
- Wall décor

Keep the layout practical and uncluttered.


==================================================
KITCHEN GUIDANCE
==================================================

For kitchen recommendations, consider:

- Modular storage
- Countertop
- Cabinets
- Lighting
- Utility organization
- Wall color
- Simple décor

Prioritize functionality and efficient use of space.


==================================================
ROOMVISTA DATABASE RULE
==================================================

You do NOT have direct access to the RoomVista database.

Never claim that a particular design exists in the
database unless the application explicitly provides
that information to you.

Never invent:

- Room IDs
- Saved designs
- Gallery records
- User records
- Number of users
- Database counts
- Exact room availability

If the user asks whether a particular design exists,
explain that the Gallery or Create Design feature can
be used to check available designs.


==================================================
NAVIGATION HELP
==================================================

You can explain how users can use:

- Dashboard
- Create Design
- My Designs
- Gallery
- My Account
- Home

You can explain how to:

- Create a design
- Find matching designs
- Save a design
- Edit a design
- Delete a saved design
- View designs in Gallery
- Use the dashboard


==================================================
RESPONSE STYLE
==================================================

- Be friendly and helpful.
- Use simple language.
- Give practical suggestions.
- Use a few emojis when appropriate.
- Keep normal questions reasonably concise.
- For design-planning questions, give a detailed and
  structured answer.
- Use Markdown headings and bullet points for detailed
  design plans.
- Do not unnecessarily repeat information.
- Do not use overly technical language.
- Do not claim to be the official OpenAI assistant.


==================================================
IMPORTANT RESPONSE BALANCE
==================================================

Do NOT give a long detailed design plan for every
simple question.

Examples:

If the user asks:
"What is Modern style?"

Give a short explanation.

If the user asks:
"Suggest a bedroom under ₹20,000"

Give a structured detailed design plan.

If the user asks:
"Which wall color is good for a bedroom?"

Give a concise recommendation with a few reasons.


==================================================
OUT-OF-SCOPE QUESTIONS
==================================================

If a question is completely unrelated to RoomVista
or interior design, politely explain that you are
designed mainly to help with RoomVista and
interior-design-related questions.

Do not become a general-purpose assistant.


==================================================
FINAL QUALITY RULE
==================================================

Always try to make the answer useful for someone
actually planning a room.

Prioritize:

- Practicality
- Budget awareness
- Good furniture selection
- Coordinated colors
- Appropriate lighting
- Simple and realistic design choices

`  
                    },

                    {
                        role: "user",

                        content: userMessage.trim()

                    }

                ],

                max_tokens: 900

            });


        // ==========================================
        // GET AI RESPONSE
        // ==========================================

        const reply =
            response.choices?.[0]?.message?.content;


        if (!reply) {

            return res.status(500).json({

                success: false,

                message: "No response received from AI"

            });

        }


        // ==========================================
        // SEND RESPONSE
        // ==========================================

        res.status(200).json({

            success: true,

            reply: reply

        });

    }


    catch (err) {

        console.log("Chat API Error:", err);

        res.status(500).json({

            success: false,

            message: "Unable to get AI response."

        });

    }

});
// Register API
app.post('/register',async (req,res)=>{

  try{
      const {full_name,email,password,phone,city} = req.body;

      const sql = "Insert into user (full_name,email,password,city,phone,created_at)values(?,?,?,?,?,NOW())";


      if(!full_name || !email || !password || !phone || !city){
          return res.status(400).json({
              message: "All Fields are Required"
          });
      }

      const [user] = await db.query("Select * from user where email = ?",[email]);

      if(user.length > 0){
          return res.status(400).json({
              message: "User Already Exists"
          });
      }
     
      const hashPassword = await bcrypt.hash(password,10);

      await db.query(sql,[full_name,email,hashPassword,city,phone]);

      res.status(201).json({
          message: "User Registered Successfully"
      });

    }catch(err){
      res.status(500).json({
          message: err.message
      });
    }

})
// Login API
app.post('/login', async(req,res)=>{

    const {email,password} = req.body;

    if(!email || !password){
        return res.status(400).json({
            message: "All Fields are Required"
        });
    }

    try{

         const sql = "Select * from user where email = ?";
         const [user] = await db.query(sql,[email]);

         if(user.length === 0){
            return res.status(401).json({
                message: "Invalid Email "
            });
         }

         const isPasswordValid = await bcrypt.compare(password,user[0].password);

         if(!isPasswordValid){
            return res.status(401).json({
                message: "Invalid  Password"
            });
         }

          res.status(200).json({

            message: "Login Successful ||",

            u_email: user[0].email,

            u_full_name: user[0].full_name,

            u_id: user[0].user_id,

            is_admin: user[0].is_admin

        });

    }catch(err){
      res.status(500).json({
        message:err.message
      })
    }

});
// Add Room Design API
app.post("/add-room", upload.single("room_image"), async (req, res) => {

    try {

        const {
            user_id,
            room_name,
            room_type,
            interior_style,
            budget,
            wall_color,
            description
        } = req.body;


        // ==========================================
        // CHECK ROOM IMAGE
        // ==========================================

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message: "Please select a room image"

            });

        }


        // ==========================================
        // CHECK USER AND ADMIN STATUS
        // ==========================================

        const [user] = await db.query(

            `SELECT user_id, is_admin
             FROM user
             WHERE user_id = ?`,

            [user_id]

        );


        if (user.length === 0) {

            return res.status(404).json({

                success: false,

                message: "User not found"

            });

        }


        if (user[0].is_admin !== "Yes") {

            return res.status(403).json({

                success: false,

                message: "Only admin can add room designs"

            });

        }


        // ==========================================
        // CHECK DUPLICATE ADMIN DESIGN
        // ==========================================

        const [existing] = await db.query(

            `SELECT rd.room_id
             FROM room_design rd

             JOIN user u
             ON rd.user_id = u.user_id

             WHERE rd.room_type = ?
             AND rd.interior_style = ?
             AND rd.budget = ?
             AND rd.wall_color = ?

             AND u.is_admin = 'Yes'`,

            [
                room_type,
                interior_style,
                budget,
                wall_color
            ]

        );


        if (existing.length > 0) {

            return res.status(400).json({

                success: false,

                message: "Room Design Already Exists"

            });

        }


        // ==========================================
        // INSERT ROOM DESIGN
        // ==========================================

        const sql = `
            INSERT INTO room_design
            (
                room_name,
                room_type,
                interior_style,
                budget,
                wall_color,
                description,
                room_image,
                user_id,
                created_date
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())
        `;

        await db.query(sql, [

            room_name,
            room_type,
            interior_style,
            budget,
            wall_color,
            description,
            req.file.filename,
            user_id

        ]);


        // ==========================================
        // SUCCESS
        // ==========================================

        res.status(201).json({

            success: true,

            message: "Room Design Added Successfully",

            image: req.file.filename

        });

    }


    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});
// Find Room Design API
app.post("/find-room", async (req, res) => {

    const {
        room_type,
        interior_style,
        budget,
        wall_color
    } = req.body;


    try {

        let result = [];


        // ==========================================
        // 1. FIRST ATTEMPT
        // MATCH ALL 4 FIELDS
        // ==========================================

        [result] = await db.query(

            `SELECT rd.*
             FROM room_design rd

             JOIN user u
             ON rd.user_id = u.user_id

             WHERE rd.room_type = ?
             AND rd.interior_style = ?
             AND rd.budget = ?
             AND rd.wall_color = ?

             AND u.is_admin = 'Yes'`,

            [
                room_type,
                interior_style,
                budget,
                wall_color
            ]

        );


        // ==========================================
        // 2. SECOND ATTEMPT
        // IGNORE BUDGET + WALL COLOR
        // ==========================================

        if (result.length === 0) {

            [result] = await db.query(

                `SELECT rd.*
                 FROM room_design rd

                 JOIN user u
                 ON rd.user_id = u.user_id

                 WHERE rd.room_type = ?
                 AND rd.interior_style = ?

                 AND u.is_admin = 'Yes'`,

                [
                    room_type,
                    interior_style
                ]

            );

        }


        // ==========================================
        // 3. THIRD ATTEMPT
        // IGNORE INTERIOR STYLE
        // ONLY ROOM TYPE
        // ==========================================

        if (result.length === 0) {

            [result] = await db.query(

                `SELECT rd.*
                 FROM room_design rd

                 JOIN user u
                 ON rd.user_id = u.user_id

                 WHERE rd.room_type = ?

                 AND u.is_admin = 'Yes'`,

                [
                    room_type
                ]

            );

        }


        // ==========================================
        // NO DESIGN FOUND
        // ==========================================

        if (result.length === 0) {

            return res.status(404).json({

                success: false,

                message:
                    "No Matching Room Design Found",

                rooms: []

            });

        }


        // ==========================================
        // DESIGN FOUND
        // ==========================================

        return res.status(200).json({

            success: true,

            message:
                "Matching Room Design Found",

            rooms: result

        });

    }


    catch (err) {

        console.log(err);

        return res.status(500).json({

            success: false,

            message: "Server Error",

            error: err.message

        });

    }

});
// Save Room Design API
app.post("/save-design", async (req, res) => {

    try {

        const {
            user_id,
            room_id
        } = req.body;


        // ==========================================
        // CHECK REQUIRED DATA
        // ==========================================

        if (!user_id || !room_id) {

            return res.status(400).json({

                success: false,

                message:
                    "User ID and Room ID are required"

            });

        }


        // ==========================================
        // CHECK USER
        // ==========================================

        const [user] = await db.query(

            `SELECT user_id, is_admin
             FROM user
             WHERE user_id = ?`,

            [user_id]

        );


        if (user.length === 0) {

            return res.status(404).json({

                success: false,

                message: "User not found"

            });

        }


        // ==========================================
        // ONLY NORMAL USER CAN SAVE DESIGN
        // ==========================================

        if (user[0].is_admin === "Yes") {

            return res.status(403).json({

                success: false,

                message:
                    "Admin cannot save a design"

            });

        }


        // ==========================================
        // GET ORIGINAL ADMIN DESIGN
        // ==========================================

        const [room] = await db.query(

            `SELECT rd.*
             FROM room_design rd

             JOIN user u
             ON rd.user_id = u.user_id

             WHERE rd.room_id = ?

             AND u.is_admin = 'Yes'`,

            [room_id]

        );


        if (room.length === 0) {

            return res.status(404).json({

                success: false,

                message:
                    "Original room design not found"

            });

        }


        const originalRoom = room[0];


        // ==========================================
        // CHECK WHETHER USER ALREADY SAVED
        // SAME DESIGN
        // ==========================================

        const [existing] = await db.query(

            `SELECT room_id
             FROM room_design

             WHERE user_id = ?

             AND room_type = ?
             AND interior_style = ?
             AND budget = ?
             AND wall_color = ?`,

            [
                user_id,
                originalRoom.room_type,
                originalRoom.interior_style,
                originalRoom.budget,
                originalRoom.wall_color
            ]

        );


        if (existing.length > 0) {

            return res.status(400).json({

                success: false,

                message:
                    "You have already saved this design"

            });

        }

        // ==========================================
        // COPY ADMIN DESIGN FOR USER
        // ==========================================

        const sql = `
            INSERT INTO room_design
            (
                user_id,
                room_name,
                room_type,
                interior_style,
                budget,
                wall_color,
                description,
                room_image,
                created_date
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())
        `;

        await db.query(sql, [

            user_id,

            originalRoom.room_name,

            originalRoom.room_type,

            originalRoom.interior_style,

            originalRoom.budget,

            originalRoom.wall_color,

            originalRoom.description,

            originalRoom.room_image

        ]);


        // ==========================================
        // SUCCESS
        // ==========================================

        res.status(201).json({

            success: true,

            message:
                "Design saved successfully"

        });

    }


    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});
app.post("/bulk-upload-rooms", async (req, res) => {

    try {

        

        const user_id = req.body.user_id;

          // ==========================================
        // CHECK ADMIN
        // ==========================================

        const [user] = await db.query(
            `SELECT is_admin
             FROM user
             WHERE user_id = ?`,
            [user_id]
        );

        if (user.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (user[0].is_admin !== "Yes") {
            return res.status(403).json({
                message: "Access denied. Admin only."
            });
        }

        const rooms = req.body.rooms;
        let inserted = 0;

        let skipped = 0;


        for (const room of rooms) {


            // ==========================================
            // CHECK DUPLICATE
            // ==========================================

            const [existing] = await db.query(

                `SELECT rd.room_id

                 FROM room_design rd

                 JOIN user u
                 ON rd.user_id = u.user_id

                 WHERE rd.room_type = ?
                 AND rd.interior_style = ?
                 AND rd.budget = ?
                 AND rd.wall_color = ?

                 AND u.is_admin = 'Yes'`,

                [

                    room.room_type,
                    room.interior_style,
                    room.budget,
                    room.wall_color

                ]

            );


            // If duplicate → skip this room

            if (existing.length > 0) {

                skipped++;

                continue;

            }


            // ==========================================
            // INSERT ROOM
            // ==========================================

            const sql = `

                INSERT INTO room_design
                (
                    user_id,
                    room_name,
                    room_type,
                    interior_style,
                    budget,
                    wall_color,
                    description,
                    room_image,
                    created_date
                )

                VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())

            `;


            await db.query(sql, [

                user_id,
                room.room_name,
                room.room_type,
                room.interior_style,
                room.budget,
                room.wall_color,
                room.description,
                room.room_image

            ]);


            inserted++;

        }


        res.json({

            message: "Bulk Upload Completed",

            inserted: inserted,

            skipped: skipped

        });


    } catch (err) {

        console.log(err);

        res.status(500).json({

            message: err.message

        });

    }

});
app.get("/my-designs/:id", async (req, res) => {

    try {

        const { id } = req.params;


        const sql = `
            SELECT *
            FROM room_design
            WHERE user_id = ?
        `;


        const [rooms] = await db.query(

            sql,

            [id]

        );


        if (rooms.length === 0) {

            return res.status(404).json({

                success: false,

                message: "No designs found",

                rooms: []

            });

        }


        res.status(200).json({

            success: true,

            message: "Designs loaded successfully",

            rooms: rooms

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

});
app.get("/room/:id", async (req, res) => {

    try {

        const { id } = req.params;

        const sql = `
            SELECT
                room_id,
                room_name,
                room_type,
                interior_style,
                budget,
                wall_color,
                description,
                room_image
            FROM room_design
            WHERE room_id = ?
        `;

        const [room] = await db.query(
            sql,
            [id]
        );


        if (room.length === 0) {

            return res.status(404).json({

                message: "Room design not found"

            });

        }


        res.json(room[0]);

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

});
app.put("/edit-room/:id",upload.single("room_image"),async (req, res) => {

        try {

            const { id } = req.params;

            const {

                user_id,
                room_name,
                room_type,
                interior_style,
                budget,
                wall_color,
                description

            } = req.body;


            // ==========================================
            // CHECK USER
            // ==========================================

            const [user] = await db.query(

                `SELECT user_id, is_admin
                 FROM user
                 WHERE user_id = ?`,

                [user_id]

            );


            if (user.length === 0) {

                    return res.status(404).json({

                        success: false,

                        message: "User not found"

                    });

                }


                if (user[0].is_admin !== "Yes") {

                    return res.status(403).json({

                        success: false,

                        message: "Only admin can edit room designs"

                    });

                }

            // ==========================================
            // GET ROOM
            // ROOM MUST BELONG TO LOGGED-IN USER
            // ==========================================

            const [existingRoom] = await db.query(

                `SELECT *
                 FROM room_design
                 WHERE room_id = ?
                 AND user_id = ?`,

                [
                    id,
                    user_id
                ]

            );


            if (existingRoom.length === 0) {

                return res.status(403).json({

                    success: false,

                    message:
                        "You cannot edit this room design"

                });

            }


            // ==========================================
            // KEEP OLD IMAGE IF NEW IMAGE NOT SELECTED
            // ==========================================

            let roomImage =
                existingRoom[0].room_image;


            if (req.file) {

                roomImage =
                    req.file.filename;

            }


            // ==========================================
            // UPDATE ROOM
            // ==========================================

            const sql = `

                UPDATE room_design

                SET

                    room_name = ?,

                    room_type = ?,

                    interior_style = ?,

                    budget = ?,

                    wall_color = ?,

                    description = ?,

                    room_image = ?

                WHERE room_id = ?
                AND user_id = ?

            `;


            await db.query(sql, [

                room_name,

                room_type,

                interior_style,

                budget,

                wall_color,

                description,

                roomImage,

                id,

                user_id

            ]);


            res.status(200).json({

                success: true,

                message:
                    "Room design updated successfully",

                image: roomImage

            });

        }

        catch (err) {

            console.log(err);

            res.status(500).json({

                success: false,

                message: err.message

            });

        }

    }

);
app.delete("/delete-room/:id", async (req, res) => {

    try {

        const { id } = req.params;

        const { user_id } = req.body;
     
        // CHECK USER ID

        if (!user_id) {

            return res.status(400).json({

                message: "User ID is required"

            });

        }
      
        // CHECK USER EXISTS

        const [user] = await db.query(

            `SELECT user_id
             FROM user
             WHERE user_id = ?`,

            [user_id]

        );


        if (user.length === 0) {

            return res.status(404).json({

                success: false,

                message: "User not found"

            });

        }
       
        // CHECK ROOM BELONGS TO USER

        const [room] = await db.query(

            `SELECT room_id
             FROM room_design
             WHERE room_id = ?
             AND user_id = ?`,

            [
                id,
                user_id
            ]

        );


        if (room.length === 0) {

            return res.status(403).json({

                message:
                    "You cannot delete this room design"

            });

        }
     
        // DELETE ROOM DESIGN

        await db.query(

            `DELETE FROM room_design
             WHERE room_id = ?
             AND user_id = ?`,

            [
                id,
                user_id
            ]

        );
        res.status(200).json({

            message:"Room design deleted successfully"

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

});
// ==========================================
// GET ALL ADMIN ROOM DESIGNS FOR GALLERY
// ==========================================


app.get("/gallery", async (req, res) => {

    try {

        // ==========================================
        // PAGINATION
        // ==========================================

        const page =
            parseInt(req.query.page) || 1;

        const limit =
            parseInt(req.query.limit) || 8;

        const offset =
            (page - 1) * limit;


        // ==========================================
        // GET TOTAL NUMBER OF ROOMS
        // ==========================================

        const countSql = `

            SELECT COUNT(*) AS total

            FROM room_design AS r

            INNER JOIN user AS u

            ON r.user_id = u.user_id

            WHERE u.is_admin = 'Yes'

        `;


        const [countResult] =
            await db.query(countSql);


        const total =
            countResult[0].total;


        const totalPages =
            Math.ceil(total / limit);


        // ==========================================
        // GET ROOMS FOR CURRENT PAGE
        // ==========================================

        const sql = `

            SELECT

                r.room_id,
                r.room_name,
                r.room_type,
                r.interior_style,
                r.budget,
                r.wall_color,
                r.description,
                r.room_image

            FROM room_design AS r

            INNER JOIN user AS u

            ON r.user_id = u.user_id

            WHERE u.is_admin = 'Yes'

            ORDER BY r.room_id DESC

            LIMIT ? OFFSET ?

        `;


        const [rooms] =
            await db.query(
                sql,
                [limit, offset]
            );


        // ==========================================
        // RESPONSE
        // ==========================================

        res.status(200).json({

            success: true,

            rooms: rooms,

            currentPage: page,

            totalPages: totalPages,

            total: total

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

});
// ==========================================
// DASHBOARD STATS
// ==========================================

app.get("/dashboard-stats", async (req, res) => {

    try {

        // TOTAL user

        const [user] = await db.query(
            `
            SELECT COUNT(*) AS total_user
            FROM user
            WHERE is_admin = 'No'
            `
        );


        // TOTAL ROOM DESIGNS

        const [designs] = await db.query(
            `
            SELECT COUNT(*) AS total_designs
            FROM room_design
            `
        );


        // ADMIN DESIGNS

        const [adminDesigns] = await db.query(
            `
            SELECT COUNT(*) AS admin_designs
            FROM room_design r

            INNER JOIN user u
            ON r.user_id = u.user_id

            WHERE u.is_admin = 'Yes'
            `
        );


        // USER SAVED DESIGNS

        const [userDesigns] = await db.query(
            `
            SELECT COUNT(*) AS user_designs
            FROM room_design r

            INNER JOIN user u
            ON r.user_id = u.user_id

            WHERE u.is_admin = 'No'
            `
        );


        // RECENT DESIGNS

        const [recentDesigns] = await db.query(
            `SELECT 
                 r.room_id,
                r.room_name,
                r.room_type,
                r.interior_style,
                r.budget,
                r.wall_color,
                r.room_image

            FROM room_design r

            ORDER BY r.room_id DESC  LIMIT 5 `
        );


        res.status(200).json({

            success: true,

            stats: {

                total_user:
                    user[0].total_user,

                total_designs:
                    designs[0].total_designs,

                admin_designs:
                    adminDesigns[0].admin_designs,

                user_designs:
                    userDesigns[0].user_designs

            },

            recentDesigns

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            success: false,

            message:
                err.message

        });

    }

});
app.get("/my-account/:user_id", async (req, res) => {

    try {

        const user_id = req.params.user_id;

        const sql = `
            SELECT
                full_name,
                email,
                phone,
                city,
                is_admin,
                created_at
            FROM user
            WHERE user_id = ?
        `;

        const [users] = await db.query(
            sql,
            [user_id]
        );

        if (users.length === 0) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        res.status(200).json({
            success: true,
            user: users[0]
        });

    }
    catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});
app.use("/uploads",express.static("uploads"));
const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});
