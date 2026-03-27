import Chart from "../../compenents/chart/Chart";
import Table from "../../compenents/table/Table";
import Navbar from "../../compenents/navbar/Navbar";
import SideBar from "../../compenents/sidebar/Sidebar";
import "./single.scss"

const Single = () => {
  return (
    <div className='single'>
      <SideBar />
      <div className="singleContainer">
        <Navbar/>
        <div className="top">
          <div className="left">
            <div className="editButton">Edit</div>
            <h1>Information</h1>
            <div className="item">
              <img src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg" alt="" className="itemImg" />
              <div className="details">
                <h1 className="itemTitle">Jane Doe</h1>
                <div className="detailItem">
                  <span className="itemKey">Email :</span>
                  <span className="itemValue">janedoe@gmail.com</span>
                </div>
                <div className="detailItem">
                  <span className="itemKey">Phone :</span>
                  <span className="itemValue">+ 2313 12 31</span>
                </div>
                <div className="detailItem">
                  <span className="itemKey">Address :</span>
                  <span className="itemValue">Elton St. 234 Garden Yd. NewYork</span>
                </div>
                <div className="detailItem">
                  <span className="itemKey">Country :</span>
                  <span className="itemValue">USA</span>
                </div>
              </div>
            </div>
            
          </div>
          <div className="right">
            <Chart aspect={3 / 1} title={"User Spending ( Last 6 Months )"}/>
          </div>
        </div>
        <div className="bottom">
          <div className="title">Last Transactions</div>
          <Table />
        </div>
      </div>
    </div>
  )
}

export default Single ;
