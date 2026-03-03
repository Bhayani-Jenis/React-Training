import { useEffect } from "react"
import { useState } from "react"

const UserViewer = () => {
    const [inputref, setInputref] = useState(0)
    const [userId, setUserId] = useState(0)
    const [user, setUser] = useState()
    useEffect(() => {
        let isActive = true
        async function fetching() {
            try {
                const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
                const data = await res.json()
                if (isActive) {
                    setUser(data)
                }
            } catch (error) {
                console.log(error);

            }
        }
        fetching();
        return () => { isActive = false }

    }, [userId])


    useEffect(() => {
        console.log(user);
    }, [user]);
    return (
        <>
            <input type="text" onChange={(e) => setInputref(e.target.value)} />
            <button onClick={() => setUserId(Number(inputref))}>Fetch User</button>
            {user?.id && (
                <>
                    <p>User Id:{user.id}</p>
                    <p>Name:{user.name}</p>
                </>
            )}


        </>
    )
}

export default UserViewer