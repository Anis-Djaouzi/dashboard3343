export const userColumns = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'user', headerName: 'User', width: 230, renderCell : (params) => {
        return (
            <div className ="cellWithImg">
                <img className="cellImg" src={params.row.img} alt ="avatar" />
                {params.row.username}
            </div>
        )
    } },
    {field : "email" , headerName :"Email" , width : 230},
    {field : "age" , headerName :"Age" , width : 100},
    {field : "status" , headerName :"Status" , width : 160, renderCell : (params) => {
        return(
            <div className={`cellWithStatus ${params.row.status}`}>{params.row.status}</div>
        )
    }},
    
]




// temporary data
export const userRows = [
  {
    id: 1,
    username: "Snow",
    img: "https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg",
    email: "1snow@gmail.com",
    status: "active",
    age: 35,
  },
  {
    id: 2,
    username: "Jamie Lannister",
    img: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
    email: "2snow@gmail.com",
    status: "passive",
    age: 42,
  },
  {
    id: 3,
    username: "Lannister",
    img: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
    email: "3snow@gmail.com",
    status: "pending",
    age: 45,
  },
  {
    id: 4,
    username: "Stark",
    img: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
    email: "4snow@gmail.com",
    status: "active",
    age: 16,
  },
  {
    id: 5,
    username: "Targaryen",
    img: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg",
    email: "5snow@gmail.com",
    status: "passive",
    age: 22,
  },
  {
    id: 6,
    username: "Arya",
    img: "https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg",
    email: "6snow@gmail.com",
    status: "active",
    age: 19,
  },
  {
    id: 7,
    username: "Bran",
    img: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg",
    email: "7snow@gmail.com",
    status: "pending",
    age: 28,
  },
  {
    id: 8,
    username: "Cersei",
    img: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg",
    email: "8snow@gmail.com",
    status: "active",
    age: 38,
  },
  {
    id: 9,
    username: "Daenerys",
    img: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg",
    email: "9snow@gmail.com",
    status: "passive",
    age: 27,
  },
  {
    id: 10,
    username: "Robert",
    img: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
    email: "10snow@gmail.com",
    status: "active",
    age: 31,
   }
];