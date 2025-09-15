import { useState } from 'react'


function CreateCard(props) {

    return (
        <div id="left">
        <p className="input-p" >Name</p>
        <input onChange={(e) => props.props.setName(e.target.value)} />
        <p className="input-p" >Role</p>
        <input onChange={(e) => props.props.setRole(e.target.value)} />
        <p className="input-p" >ID</p>
        <input onChange={(e) => props.props.setId(e.target.value)} />
        <p className="input-p" >Email</p>
        <input onChange={(e) => props.props.setEmail(e.target.value)} />
        <p className="input-p" >Phone</p>
        <input onChange={(e) => props.props.setPhone(e.target.value)} />
        <p className="input-p" >Company</p>
        <input onChange={(e) => props.props.setCompanyName(e.target.value)} />
        <p className="input-p" >Blood</p>
        <input onChange={(e) => props.props.setBlood(e.target.value)} />
        </div>
    )
}

function DisplayCard(props) {
    return (
        <div id="right">
        <p className="output-p"> {props.props.name}</p>
        <p className="output-p"> {props.props.role}</p>
        <p className="output-p"> {props.props.id}</p>
        <p className="output-p"> {props.props.email}</p>
        <p className="output-p"> {props.props.phone}</p>
        <p className="output-p"> {props.props.companyName}</p>
        <p className="output-p"> {props.props.blood}</p>
        </ div>
    )
}


function App() {
    const [name, setName] = useState('');
    const [role, setRole] = useState('');
    const [id, setId] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [companyName, setCompanyName] = useState('');
    const [blood, setBlood] = useState('');

    const props1 = {
        setName: setName,
        setRole: setRole,
        setId: setId,
        setEmail: setEmail,
        setPhone: setPhone,
        setCompanyName: setCompanyName,
        setBlood: setBlood,
    }

    const props2 = {
        name: name,
        role: role,
        id: id,
        email: email,
        phone: phone,
        companyName: companyName,
        blood: blood,
    }

    return (
        <div id="main">
            <CreateCard props={props1}/>
            <DisplayCard props={props2}/>
        </div>
    )
}

export default App;
