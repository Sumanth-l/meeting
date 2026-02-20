let meetings=[]

function allocateMeeting(){
    let name=document.getElementById("name").value;
    let topic=document.getElementById("meeting").value;
    let date=document.getElementById("date").value;
    let time=document.getElementById("time").value;

    if(name==="" || topic==="" || date==="" || time===""){
        alert("Please fill all the fields");
        return;
    }


    let meeting={name,topic,date,time};
    meetings.push(meeting);

    displayMeetings();

    document.getElementById("name").value="";
    document.getElementById("meeting").value="";
    document.getElementById("date").value="";
    document.getElementById("time").value="";
}


function displayMeetings(){
let meetingsList=document.getElementById("meetingsList");
meetingsList.innerHTML="";

meetings.forEach((meet,index)=>{
    meetingsList.innerHTML+=`
    <tr>
    <td>${meet.name}</td>
    <td>${meet.topic}</td>
    <td>${meet.date}</td>
    <td>${meet.time}</td>
    <td><button onclick="deleteMeeting(${index})">Delete</button></td>
    </tr>
    `;
});

}

function deleteMeeting(index){
    meetings.splice(index,1);
    displayMeetings();
}