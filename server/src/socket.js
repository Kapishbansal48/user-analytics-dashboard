const { Server } = require('socket.io');

const activeUsers = new Set();

const initializeSocket = (httpServer) => {
    const io = new Server(httpServer, {
        cors: {
            origin: process.env.CLIENT_URL || 'http://localhost:5173',
            methods: ['GET', 'POST'],
        },
    });

    io.on('connection', (socket) => {
        console.log('Visitor connected:', socket.id);

        activeUsers.add(socket.id);

        // Broadcast active visitor count
        io.emit('active-users', activeUsers.size);

        socket.on('disconnect', () => {
            console.log('Visitor disconnected:', socket.id);

            activeUsers.delete(socket.id);

            io.emit('active-users', activeUsers.size);
        });
    });

    return io;
};

module.exports = initializeSocket;
