import "./datatable.scss"
import { DataGrid } from '@mui/x-data-grid';
import { userColumns, userRows } from "../../datatablesource";
// import { textDefaultProps } from "recharts/types/c
// omponent/Text";
import { Link } from "react-router-dom";
import { useState } from "react";



const Datatable = () => {
  const[data, setData] = useState(userRows);

    const handleDelete=(id)=>{
      setData(data.filter(item => item.id !== id))
    }
  const actionColumn = [
    {field : "action", headerName : "Action", width: 200, renderCell:(params)=>{
      return(
        <div className="cellAction" style={{display:"flex" ,justifyContent:"space-around",alignItems:"center"}}>
          <Link to="/users/test" style={{textDecoration:"none"}}>
            <div className="viewButton" >View</div>
          </Link>
          <div className="deleteButton"onClick={()=>handleDelete(params.row.id)}  >Delete</div>
        </div>
      )
    }}
  ]
  return (
    <div className='datatable'>
      <div className="datatableTitle">
        Add New User
        <Link to="/users/new" className="link" style={{textDecoration:"none"}}>
          Add New
        </Link>
      </div>
        <DataGrid
        className="dataGrid"
            rows={data}
            columns={userColumns.concat(actionColumn)}
            pageSize ={10}
            pageSizeOptions={[10]}
            checkboxSelection
            sx={{ border: 0 }}
        />
    </div>
  )
}

export default Datatable ;
