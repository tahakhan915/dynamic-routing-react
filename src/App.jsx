// import React from 'react'
// import Routes from './utils/routes'
// import {BrowserRouter} from 'react-router-dom'
// const App = () => {
//     return(
//         <BrowserRouter>
//             <Routes/>
//         </BrowserRouter>
        
//     )
// }

// export default App



// const App = () => {

//   const inputRef = useRef(null);

//   const [inputState, setInputState] = useState('');
//   const [users, setUsers] = useState(data);

//   const handleSubmit = () => {
//     console.log(inputRef.current);
//     inputRef.current.style.border = '2px solid red';
//   };

//   useEffect(() => {
//     const filtered = users?.filter((item) => {
//       return item?.userName?.toLowerCase()?.includes(inputState.toLowerCase());
//     });
//     filtered && setUsers(filtered);
//   }, [inputState]);

//   return (
//     <>
//       <input
//         type="text"
//         value={inputState}
//         onChange={(e) => setInputState(e.target.value)}
//         style={{
//           outline: "none"
//         }}
//         ref={inputRef}
//       // id='input-el'
//       />
//       <button onClick={handleSubmit}> Submit </button>

//       <ul>
//         {
//           users?.map((user, index) => {
//             return (
//               <li key={index}> {user.userName} </li>
//             )
//           })
//         }
//       </ul>
//     </>
//   );
// };

// export default App;


import React, { useEffect } from 'react'
import { useState } from 'react'

const App = () => {
    const [inputEl, setInputEl] = useState('') 
    const [filteredUser, setFilteredUser] = useState('')

    const users = [
        {
            id: 1,
            userName: 'Taha'

        },
        {

            id: 2,
            userName: 'Ahsan'

        },
        {

            id: 3,
            userName: 'Riyaz'

        },
        {

            id: 4,
            userName: 'Tariq'

        },
        {

            id: 5,
            userName: 'Waqas'

        },
        {

            id: 6,
            userName: 'Ahmer'

        }
        
        
    ]

    useEffect(() => {
        const filteredUsers = users.filter((item) => {
            return(
                item?.userName.toLowerCase().startsWith(inputEl.toLowerCase())

            )
        }) 
        setFilteredUser(filteredUsers)

    }, [inputEl])
  return (
    <>
        <input type="text" 
        onChange={(e) => {
            setInputEl(e.target.value)
            
        }}
        value={inputEl}
        />
        <button>Submit</button>

        {
            (filteredUser.length > 0 || inputEl.length > 0)
            ?
            (<ul>
            {filteredUser?.map((item, index) => {
                return(
                    <li key={index}>{item.userName}</li>
                )

            })}
            <>{filteredUser.length == 0 && <div>no element found</div> }</>
        </ul>
        )
            :
            (
                <ul>
            {users?.map((item, index) => {
                return(
                    <li key={index}>{item.userName}</li>
                )

            })}
        </ul>
            )
        }
        


    
    </>
  )
}

export default App