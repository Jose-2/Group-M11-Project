
try{
    let myForm = document.querySelector('#myForm');
    let myName = document.querySelector('#name');
    let myEmail = document.querySelector('#email');
    let message = document.querySelector('#message');
    //let confirmMessage = document.querySelector('.confirmMessage');
    if(myForm){
    myForm.addEventListener('submit', (e)=>{
        e.preventDefault();
        
        const formBody = {
            name:myName.value,
            email:myEmail.value,
            message:message.value
        };
        

    
        const requestHeaders = {
            "Content-Type" : "application/json"
        };
        fetch('/contact', {
            method: 'POST',
            headers: requestHeaders,
            body: JSON.stringify(formBody)
        })
        .then(response => response.json())
        .then((responsedata) => {
            console.log("reidrect url is:",responsedata.redirect);
            window.location.href = responsedata.redirect;
            
    
        });
    


    });
    }
   
}
    catch(err){
    console.log(err.name);
}
//google.charts.load('current', {'packages':['corechart']});
//google.charts.setOnLoadCallback(drawChart);

//function drawChart() {

// Set Data
//const data = google.visualization.arrayToDataTable([
//  ['Sector', 'Mhl'],
//  ['Industry 1',54.8],
//  ['Industry 2',48.6],
//  ['Industry 3',44.4],
//  ['Industry 4',23.9],
//  ['Industry 5',14.5]
//]);

// Set Options
//const options = {
//  title:'Share in Industry'
//};

// Draw
//const chart = new google.visualization.PieChart(document.getElementById('plotIndustry'));
//chart.draw(data, options);

//}


