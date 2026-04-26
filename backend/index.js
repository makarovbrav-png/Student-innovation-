const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// Init Middleware
app.use(express.json());
app.use(cors());

// Define Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/planner', require('./routes/planner'));
app.use('/api/notes', require('./routes/notes'));
app.use('/api/social', require('./routes/social'));
app.use('/api/flashcards', require('./routes/flashcards'));
app.use('/api/music', require('./routes/music'));
app.use('/api/ai', require('./routes/ai'));
app.use('/api/papers', require('./routes/papers'));

const PORT = process.env.PORT || 5000;

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join_group', (groupId) => {
        socket.join(groupId);
    });

    socket.on('send_message', (data) => {
        io.to(data.group_id).emit('receive_message', data);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

server.listen(PORT, () => console.log(`Server started on port ${PORT}`));
