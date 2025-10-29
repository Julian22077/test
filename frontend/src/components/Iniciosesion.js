import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Inciosesion(){
    const [email,setEmail]=useState("");
    const [contraseña,setContraseña]=useState("");
    const navigate=useNavigate();

    const inciarsesion= ()=>{
        
        axios.post('http://localhost:5001/api/usuarios/login',{
        email:email,
        contraseña:contraseña
        })
        .then(res=>{
        console.log(res);
        const Usuario = res.data.usuario;
        if (Usuario.tipo === 1) {
                navigate("/usuarios");
            } else {
                navigate(`/usuario/${Usuario.id}`);
            }
        })
        .catch(error=>{
             const status=error.response?.status;

            if(status===401){
                alert("Correo o contraseña incorrectas");
                
            
            }else if(status===400){
                alert("Por favor complete todos los campos")
            }
        })
        
    }
    
     return(
        <div className="usuarios">
            <label>Email:<input 
            onChange={(e)=>{
                setEmail(e.target.value)
            }}
            type="text"/></label>
            
            <label>Contraseña:<input 
            onChange={(e)=>{
                setContraseña(e.target.value)
            }}
            type="password"/></label>
           
            <button onClick={inciarsesion}>Iniciar Sesion</button>
        </div>
    );
}
export default Inciosesion;