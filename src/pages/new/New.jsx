import Navbar from "../../compenents/navbar/Navbar";
import SideBar from "../../compenents/sidebar/Sidebar";
import DriveFolderUploadOutlinedIcon from '@mui/icons-material/DriveFolderUploadOutlined';
import "./new.scss"
import { useState } from "react";

const New = ({inputs , title}) => {
  const [file, setFile] = useState("")
  console.log(file)
  return (
    <div className='new'>
      <SideBar/>
      <div className="newContainer">
        <Navbar />
        <div className="top">
          <h1>{title}</h1>
        </div>
        <div className="bottom">
          <div className="left">
            <img src={file ? URL.createObjectURL(file) : "https://t4.ftcdn.net/jpg/04/70/29/97/360_F_470299797_UD0eoVMMSUbHCcNJCdv2t8B2g1GVqYgs.jpg"} alt="" />
          </div>
          <div className="right">
            <form>
              <div className="formInput">
                <label >Image :<DriveFolderUploadOutlinedIcon className="icon"/></label>
                <input type="file" id="file" onChange={e => setFile(e.target.files[0])}  />
              </div>
              {inputs.map((input) => (
                <div className="formInput" key = {input.id}>
                  <label>{input.label}</label>
                  <input type={input.type} placeholder={input.placeholder}/>
                </div>
              ))}
              
              
              <button>Send</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default New ;

       