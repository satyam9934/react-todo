import { useState, useEffect } from "react";
import { getUser} from "./services/userApi";
import UserCard from "./components/UserCard";
// import { TodoList } from "./components/TodoList";
import TodoNew from "./components/TodoNew"
import Timer from "./components/Timer"
import ProgressBar from "./components/ProgressBar"




function App() {

const [user, setUser] = useState([]);
const [loading, setLoading] = useState(true)
const [error, setError] = useState("");


useEffect(() => {
  const fetchUsers = async () =>{
    try{
      const data = await getUser();
      setUser(data);
    }catch(err){
      setError(err.message);
    }finally{
      setLoading(false);
    }
  };
  fetchUsers();
}, []);

if (loading) return <h2>Loading users....</h2>
if (error) return <h2>{error}</h2>



  return (
    <div className="container" >
      {/* <TodoList /> */}
      <TodoNew />
      <Timer />
      <ProgressBar />

<h1>User List</h1>
<div className="Cards" >
  {user.map((user) =>(
    <UserCard key={user.id} user={user} />
  ) )  }

</div>

    </div>
  
  )
}

export default App
