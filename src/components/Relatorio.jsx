// import './App.css'                        
// import { useState } from 'react';

// function Relatorio() {

//   const [email, setEmail] = useState('');
//   const [userEmail, setUserEmail] = useState('')
//   const [cpf, setCpf] = useState('');
//   const [userCpf, setUserCpf] = useState('')
//   const [data, setData] = useState('');
//   const [userData, setUserData] = useState('')
//   const [nome, setNome] = useState('');
//   const [userNome, setUserNome] = useState('')
//   const [senha, setSenha] = useState('');
//   const [userSenha, setUserSenha] = useState('')





//   function enviarInformaçoes(e) {
//     e.preventDefault();
//     setUserEmail(email)
//     console.log("Email enviado: ", email);

//     e.preventDefault();
//     setUserCpf(cpf)
//     console.log("cpf definida: ", cpf);

//     e.preventDefault();
//     setUserData(data)
//     console.log("Data de nascimento definida: ", data);

//     e.preventDefault();
//     setUserNome(nome)
//     console.log("Nome definido: ", nome);

//     e.preventDefault();
//     setUserSenha(senha)
//     console.log("Senha definida: ", senha);

//   }


//   function limparInformacoes(){
//       setUserEmail('')
//       setUserSenha('')
//       setUserCpf('')
//       setUserData('')
//       setUserNome('')
// }

//   return (
//     <div>
//       <h2>Cadastre seu email: </h2>
//       <form>
//         <input 
//           type="email" 
//           placeholder="Digite seu email" 
//           onChange={(e) => setEmail(e.target.value)} 
//           value={email}
//         />
//         <h2>Digite seu Cpf: </h2>
//                 <input
//                     type="number"
//                     placeholder="Digite seu cpf:"
//                     onChange={(e) => setCpf(e.target.value)}
//                     value={cpf}
//                 />
//         <h2>Digite sua data de nascimento: </h2>
//                 <input
//                     type="date"
//                     placeholder="Digite sua data de nascimento:"
//                     onChange={(e) => setData(e.target.value)}
//                     value={data}
//                 />
//         <h2>Digite seu Nome e sobrenome: </h2>
//                 <input
//                     type="text"
//                     placeholder="Digite seu nome:"
//                     onChange={(e) => setNome(e.target.value)}
//                     value={nome}
//                 />
//         <h2>Crie sua senha: </h2>
//         <input 
//           type="password" 
//           placeholder="Digite sua senha:" 
//           onChange={(e) => setSenha(e.target.value)} 
//           value={senha}
//         />
        
//         <button type="submit" onClick={enviarEmail, userCpf }>Enviar </button>
//         {userEmail,userCpf, userData, userNome, userSenha && (
//             <div>
//                 <p>O nome do usuario é: {userNome}</p>
//                 <p>O email do usuario é: {userEmail}</p>
//                 <p>A senha do usuario é: {userSenha}</p>
//                 <p>A data de nascimento do usuario é: {userData}</p>
//                 <p>O CPF do usuario é: {userCpf}</p>
//                 <button onClick={limparInformacoes}> limpar </button>


//             </div>
//         )}
//       </form>
//     </div>
//   );
// }

// function Cpf() {

//     function enviarCpf(e) {}
//     function limparCpf() {
//         setCpf('')
//     }

//     return (
//         <div>
            
               
//                 {userCpf && (
//                     <div>
//                         <p>Cpf: {userCpf}</p>
//                         <button onClick={limparCpf}> limpar </button>
//                     </div>
//                 )}
            
//         </div>
//     );
// }

// function DtNasc() {

//     function enviarData(e) {
        
//     }
//     function limparData() {
//         setData('')
//     }

//     return (
//         <div>
            
//                 <button type="submit" onClick={enviarData,}>Enviar </button>
//                 {userData && (
//                     <div>
//                         <p>Data de nascimento: {userData}</p>
                       
//                     </div>
//                 )}
          
//         </div>
//     );
// }

// function Nome() {

    


//     function enviarNome(e) {
//         e.preventDefault();
//         setUserNome(nome)
//         console.log("Nome definido: ", nome);
//     }
//     function limparNome() {
//         setNome('')
//     }

//     return (
//         <div>
           
//                 <button type="submit" onClick={enviarNome}>Enviar </button>
//                 {userNome && (
//                     <div>
//                         <p>Nome: {userNome}</p>
//                         <button onClick={limparNome}> limpar </button>
//                     </div>
//                 )}
          
//         </div>
//     );
// }

// function Senha() {
//   function enviarSenha(e) {
//     e.preventDefault();
//      setUserSenha(senha)
//     console.log("Senha definida: ", senha);
//   }
//   function limparSenha(){
//     setSenha('')
//   }

//   return (
//     <div>
      
//         <button type="submit" onClick={enviarSenha}>Enviar </button>
//         {userSenha && (
//             <div>
//                 <p>Sua senha é: {userSenha}</p>
//                 <button onClick={limparSenha}> limpar </button>
//             </div>
//         )}
     
//     </div>
//   );
// }

// function enviarDados(){
   
//     <button type="submit" onClick={enviarCpf}>Enviar </button>

    
// }

// export default Relatorio