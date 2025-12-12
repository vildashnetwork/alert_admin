// OwnerDashboard.js
import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import axios from 'axios';

const OwnerDashboard = ({ ownerId }) => {
    const [reports, setReports] = useState([]);
    const [connections, setConnections] = useState(0);

    useEffect(() => {
        // Connect Socket.IO
        const socket = io('http://localhost:3000');

        socket.emit('join_owner', ownerId);

        socket.on('owner_connection_count', count => setConnections(count));

        socket.on('new_report', (report) => {
            setReports(prev => [report, ...prev]);
        });

        // Fetch recent reports
        axios.get(`http://localhost:3000/api/owner/${ownerId}/reports`)
            .then(res => {
                if (res.data.ok) setReports(res.data.reports);
            });

        return () => {
            socket.emit('leave_owner', ownerId);
            socket.disconnect();
        };
    }, [ownerId]);

    return (
        <div style={{ padding: '20px' }}>
            <h2>Owner Dashboard</h2>
            <p>Connected Users: {connections}</p>
            <h3>Recent Reports:</h3>
            <ul>
                {reports.map(r => (
                    <li key={r._id}>
                        <strong>{r.reporterName}</strong> ({r.reporterPhone})<br />
                        Address: {r.address || 'N/A'}<br />
                        Location: {r.location?.lat}, {r.location?.lng}<br />
                        {r.imageUrl && <img src={r.imageUrl} alt="report" width={100} />}
                        <hr />
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default OwnerDashboard;
