// 
//</div>
import { useState } from "react";
import { Plus,FileText } from "lucide-react"
import { ListGroup} from "react-bootstrap";
import { Link } from "react-router-dom";
function ClassRoomDetails(){
    const [showCreateMenu, setShowCreateMenu] = useState(false);
    
    return (<>
        <h2>ClassRoom Details</h2>
        
        
        
       
            
            <button
            type='button'
            onClick={() => setShowCreateMenu((prev) => !prev)}
             className="rounded-full text-sm btn btn-primary"
            >
            <Plus className="w-3 h-3" />
            Create
            </button>
            {showCreateMenu && (
                <div className="">
                    <ListGroup className="mt-2" style={{ width: '200px' }}>
                        <ListGroup.Item action as={Link} to="/assignments"> 
                            <FileText className="w-4 h-4" color='blue'/>
                            Assignment
                        </ListGroup.Item>
                        <ListGroup.Item action href="#material"> 
                            <FileText className="w-4 h-4 " color='green'/>
                            Matrerials
                        </ListGroup.Item>
                    </ListGroup>
                    
                </div>
            )}
       
        
    </>)
}
export default ClassRoomDetails