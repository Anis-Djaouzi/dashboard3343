import Chart from "../../compenents/chart/Chart";
import Featured from "../../compenents/featured/Featured";
import Navbar from "../../compenents/navbar/Navbar";
import SideBar from "../../compenents/sidebar/Sidebar";
import Table from "../../compenents/table/Table";
import Widget from "../../compenents/widget/Widget";
import "./home.scss"

const Home = () => {
  return (
    <div className='home'>
      <SideBar />
      <div className="homeContainer">
        <Navbar />
        <div className="widgets">
          <Widget type ="user" />
          <Widget type ="order" />
          <Widget type ="earning" />
          <Widget type ="balance" />
        </div>
        <div className="charts">
          <Featured />
          <Chart title={"Last 6 Months (Revenue)"}/>
        </div>
        <div className="listContainer">
          <div className="listTitle">Latest Transcition</div>
          <Table />
        </div>

      </div>
    </div>
  )
}

export default Home ;
