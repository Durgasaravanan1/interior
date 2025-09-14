import Feed from "./Feed";
import Sidebar from "./Sidebar";
import Suggestions from "./Suggestions";

export default function App(){
  return(
    <div className="d-flex vh-100">
      <div className="side"><Sidebar/></div>
      <div className="w-50"><Feed/></div>
      <div className="sugg bg-primary"><Suggestions/></div>

    </div>
  )
}

//w-25,w-50,w-75,w-100