import {users} from './users';
import './UserCard.css';


function UserCard() {
    return (
        <div className="user-card-container">
            <div className="user-card">
                <h1>User Card</h1>
                {
                    users.map((user, index) => (
                        <div key={index} className="user">
                            {user.isOnline ? <p className="online">Online</p> : <p className="offline">Offline</p>}
                            {user.role === "admin" && <p>Admin</p>}
                            <p className="name">{user.name}</p>
                            {user.unReadCount > 0 && <p className="unread">Unread Messages: {user.unReadCount}</p>}
                        </div>
                    ))
                }
            </div>
            
        </div>
    );
}

export default UserCard