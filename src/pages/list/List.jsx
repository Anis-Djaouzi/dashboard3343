import Datatable from "../../compenents/datatable/Datatable";
import Navbar from "../../compenents/navbar/Navbar";
import SideBar from "../../compenents/sidebar/Sidebar";
import "./list.scss"

const List = () => {
  return (
    <div className='list'>
      <SideBar />
      <div className="listContainer">
        <Navbar />
        <Datatable />
      </div>
    </div>
  )
}

export default List ;
