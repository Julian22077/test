import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
function Usuario(){
const [users, setUsers] = useState("");
const {id}=useParams();
const [nombre,setNombre]=useState("");
const [email,setEmail]=useState("");
const [telefono,setNumero]=useState("");
const [contraseña,setContraseña]=useState("");
const[editar,setEditar]=useState(false);
const navigate=useNavigate();



useEffect(() => {
axios.get(`http://localhost:5001/api/usuarios/${id}`)
.then(res => setUsers(res.data))
.catch(err => console.error(err));
}, );

const editarusuarios=()=>{
    setEditar(true);
    setNombre(users.nombre);
    setEmail(users.email);
    setNumero(users.telefono);
    setContraseña(users.contraseña);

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

    const eliminar= ()=>{  
    axios.delete(`http://localhost:5001/api/usuarios/eliminar/${id}`)
    .then(res=>{
        console.log(res);
        alert("Se ha eliminado el usuario correctamente");
        setEditar(false);
        navigate("/login");
    })
    .catch(err=>{
        console.log(err);
    })      
    }


    return (
        <div>
            <button onClick={()=>navigate("/login")}>Cerrar Cesion</button>
            <p>Hola{users.nombre}</p>
            <p>{users.email}</p>
            <p>{users.telefono}</p>
            <p>{users.contraseña}</p>
            <button
            onClick={editarusuarios}>Editar</button>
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
            <button
            onClick={eliminar}>Te invitamos a borrar la cuenta</button>
        </div>
        </div>
        
    )
}
export default Usuario;