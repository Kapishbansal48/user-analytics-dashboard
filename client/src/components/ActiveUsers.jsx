import { useEffect, useState } from 'react';
import socket from '../socket/socket';

function ActiveUsers() {
    const [activeUsers, setActiveUsers] = useState(0);
    const [connected, setConnected] = useState(false);

    useEffect(() => {
        const handleConnect = () => {
            setConnected(true);
        };

        const handleDisconnect = () => {
            setConnected(false);
        };

        const handleActiveUsers = (count) => {
            setActiveUsers(count);
        };

        socket.on('connect', handleConnect);
        socket.on('disconnect', handleDisconnect);
        socket.on('active-users', handleActiveUsers);

        socket.connect();

        return () => {
            socket.off('connect', handleConnect);
            socket.off('disconnect', handleDisconnect);
            socket.off('active-users', handleActiveUsers);
            socket.disconnect();
        };
    }, []);

    return (
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
            <span className="relative flex h-3 w-3">
                {connected && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                )}
                <span className={`relative inline-flex h-3 w-3 rounded-full ${connected ? 'bg-green-500' : 'bg-red-500'}`} />
            </span>

            <div>
                <p className="text-sm text-slate-500">
                    {connected ? 'Live Active Users' : 'Connecting...'}
                </p>
                <p className="text-2xl font-bold text-slate-900">
                    {activeUsers}
                </p>
            </div>
        </div>
    );
}

export default ActiveUsers;
