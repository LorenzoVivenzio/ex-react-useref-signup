import { useState, useMemo, useRef } from 'react'
import './App.css'

function App() {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [description, setDescription] = useState("")


  const refName = useRef();
  const refExp = useRef();
  const refSpecializzazione = useRef();

  const letters = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";

  
  const isValidUsername = useMemo(() => {
    if (!username.trim()) return false;

    const charValid = username.split("").every((char) => {
      return (
        letters.includes(char.toLowerCase()) || 
        numbers.includes(char)
      );
    });

    return charValid && username.trim().length > 6;
  }, [username]);



  const isValidPassword = useMemo(() => {

    return(
      password.trim().length > 8 &&
      password.split("").some((pass) => (letters.includes(pass))) &&
      password.split("").some((pass) => (numbers.includes(pass)))
    )
  }, [password])



  const isValidDescription = useMemo(() => {
    return (
      description.trim().length > 100 &&
      description.trim().length < 1000
    )
  }, [description])




  function handlerSubmit(event) {
    event.preventDefault();

    const name = refName.current.value
    console.log(name)
    const ageExp = refExp.current.value;
    const specializzazione = refSpecializzazione.current.value;

    if (
      !name.trim() ||
      !isValidUsername || 
      !password.trim() ||
      !isValidPassword ||
      ageExp <= 0 || 
      !specializzazione.trim() ||
      !description.trim() || 
      !isValidDescription
    ) {
      alert("Compila tutti i campi correttamente.Lo username deve essere alfanumerico e > 6 caratteri.");
      return;
    }

    console.log({
      username,
      name,
      password,
      specializzazione,
      ageExp,
      description
    });
    
    alert("Form inviato con successo!");
  }

  return (
    <>
      <form onSubmit={handlerSubmit}>
        <div>
          <div>
            <label>Nome</label>
            <input
              type="text"
              ref={refName}
              placeholder='inserisci il nome completo'
            />
          </div>

          <div>
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder='inserisci Username'
            />
            {username.trim() && (
              <p style={{ color: isValidUsername ? "green" : "red" }}>
                {isValidUsername ? "Username valido" : "Username non valido (usa solo lettere/numeri, min 7 caratteri)"}
              </p>
            )}
          </div>

          <div>
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder='inserisci password'
            />
            {
              password.trim() && (
                <p style={{color : isValidPassword ? "green" : "red"}}>
                  {isValidPassword ? "Password valida" : "devi inserire...."}
                </p>
              )
            }
          </div>
        </div>

        <div>
          <div>
            <label>Anni esperienza</label>
            <input
            ref={refExp}
              type="number"
            />
          </div>

          <div>
            <label>Specializzazione</label>
            <select
            ref={refSpecializzazione}
            >
              <option value="">Select</option>
              <option value="Full stack">Full stack</option>
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
            </select>
          </div>

          <div>
            <label>Descrizione esperienza</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder='inserisci qui la tua esperienza'>
            </textarea>
            {
              description.trim() && 
              (<p style={{color : isValidDescription ? "green" : " red"}}>

                {isValidDescription ? 
                "Descrizione valida" :
                ` Deve avere tra 100 e 1000 caratteri (${description.trim().length})`}

              </p>)
            }
          </div>
        </div>

        <button type="submit">conferma</button>
      </form>
    </>
  )
}

export default App
