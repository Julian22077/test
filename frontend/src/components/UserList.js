import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function UserList() {
const [users, setUsers] = useState([]);
const [nombre,setNombre]=useState("");
const [email,setEmail]=useState("");
const [telefono,setNumero]=useState("");
const [contraseña,setContraseña]=useState("");
const [id,setID]=useState(0);
const[editar,setEditar]=useState(false);
const navigate=useNavigate();

useEffect(() => {
axios.get('http://localhost:5001/api/usuarios')
.then(res => setUsers(res.data))
.catch(err => console.error(err));
},);

const editarusuarios=(u)=>{
    setEditar(true);
    setNombre(u.nombre);
    setEmail(u.email);
    setNumero(u.telefono);
    setContraseña(u.contraseña);
    setID(u.id);

}

const actualizar=()=>{   
    axios.put('http://localhost:5001/api/usuarios/actualizar',{
    id:id,
    telefono:telefono,
    nombre:nombre,
    email:email,
    contraseña:contraseña      
    })
    .then(res=>{
        console.log(res);
        alert("informacion actualizada");
        setEditar(false);
    })
    .catch(err=>{
        console.log(err);
    })    
    }

    const eliminar= (u)=>{  
    axios.delete(`http://localhost:5001/api/usuarios/eliminar/${u.id}`)
    .then(res=>{
        console.log(res);
        alert("Se ha eliminado el usuario correctamente");
        setEditar(false);
        
    })
    .catch(err=>{
        console.log(err);
    })      
    }


return (
<div style={{ padding: "20px" }}>
<button onClick={()=>navigate("/login")}>Cerrar Cesion</button>
<h2>User List</h2>
<table border="1" cellPadding="10">
<thead>
<tr>
<th>ID</th><th>Name</th><th>Email</th>

</tr>
</thead>
<tbody>
{users.map(u => (
<tr key={u.id}>
<td>{u.id}</td>
<td>{u.nombre}</td>
<td>{u.email}</td>
 <button
onClick={()=>editarusuarios(u)}>Editar</button>
<button
onClick={()=>eliminar(u)}>Te invitamos a borrar la cuenta</button>
</tr>
))}
</tbody>
</table>
<div className="usuarios">
            <label>Nombre:<input value={nombre}
            onChange={(e)=>{
                setNombre(e.target.value)
            }}
            type="text"/></label>
            <label>Email:<input value={email}
            onChange={(e)=>{
                setEmail(e.target.value)
            }}
            type="text"/></label>
            <label>Numero:<input value={telefono}
            onChange={(e)=>{
                setNumero(e.target.value)
            }}
            type="text"/></label>
            <label>Contraseña:<input value={contraseña}
            onChange={(e)=>{
                setContraseña(e.target.value)
            }}
            type="password"/></label>
            <button
            onClick={actualizar}>Editar</button>
        </div>
</div>
);
}

export default UserList;