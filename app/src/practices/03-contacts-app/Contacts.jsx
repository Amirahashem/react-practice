import './Contacts.css';
import { useState } from 'react';

function Contacts() {
    const [contacts, setContacts] = useState([
        { id: 1, name: "John Doe", email: "john@example.com" },
        { id: 2, name: "Jane Smith", email: "jane@example.com" }
    ]);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const handleAddContact = (e) => {
        e.preventDefault();
        const newContact = {
            id: Date.now(),
            name: name,
            email: email
        };

        setContacts([...contacts, newContact]);
        setName('');
        setEmail('');
    };

    const handleDeleteContact = (id) => {
        const updatedContacts = contacts.filter(contact => contact.id !== id);
        setContacts(updatedContacts);
    }
    return (
        <div className="contacts-container">
            <h2 className="contacts-title">Contacts List</h2>
            {/* add Contact */}
            <form className="add-contact-form">
                <input type="text" placeholder="Name" className="contact-input" value={name} onChange={(e) => setName(e.target.value)} />
                <input type="email" placeholder="Email" className="contact-input" value={email} onChange={(e) => setEmail(e.target.value)} />
                <button type="submit" className="add-button" onClick={handleAddContact}>Add Contact</button>
            </form>
            {/* Read Contacts */}
            <ul className="contacts-list">
                {
                    contacts.map((contact) => (
                        <li key={contact.id} className="contact-item">
                            <p># {contact.id}</p>
                            <p>{contact.name}</p>
                            <p>{contact.email}</p>
                            <button className="delete-button" type="button" onClick={() => handleDeleteContact(contact.id)}>Delete</button>
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}


export default Contacts