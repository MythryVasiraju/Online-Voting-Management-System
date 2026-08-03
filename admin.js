// Global chart variables
let pieChart;
let barChart;

// Read votes from localStorage
function getVotes() {
    return {
        BJP: Number(localStorage.getItem("BJP")) || 0,
        Congress: Number(localStorage.getItem("Congress")) || 0,
        BRS: Number(localStorage.getItem("BRS")) || 0
    };
}

// Load dashboard data
function loadDashboard() {

    const votes = getVotes();

    const total = votes.BJP + votes.Congress + votes.BRS;

    document.getElementById("bjpVotes").innerHTML = votes.BJP;
    document.getElementById("congressVotes").innerHTML = votes.Congress;
    document.getElementById("brsVotes").innerHTML = votes.BRS;

    document.getElementById("totalVotes").innerHTML = total;

    let bjpPercent = 0;
    let congressPercent = 0;
    let brsPercent = 0;

    if(total > 0){

        bjpPercent = ((votes.BJP / total) * 100).toFixed(1);
        congressPercent = ((votes.Congress / total) * 100).toFixed(1);
        brsPercent = ((votes.BRS / total) * 100).toFixed(1);

    }

    document.getElementById("bjpPercent").innerHTML = bjpPercent + "%";
    document.getElementById("congressPercent").innerHTML = congressPercent + "%";
    document.getElementById("brsPercent").innerHTML = brsPercent + "%";

    document.getElementById("bjpBar").style.width = bjpPercent + "%";
    document.getElementById("congressBar").style.width = congressPercent + "%";
    document.getElementById("brsBar").style.width = brsPercent + "%";

    let winner = "Tie";

    if(votes.BJP > votes.Congress && votes.BJP > votes.BRS){

        winner = "BJP";

    }

    else if(votes.Congress > votes.BJP && votes.Congress > votes.BRS){

        winner = "Congress";

    }

    else if(votes.BRS > votes.BJP && votes.BRS > votes.Congress){

        winner = "BRS";

    }

    document.getElementById("winner").innerHTML = winner;

    updateCharts(votes);
}

// Create / Update Charts
function updateCharts(votes){

    const pieData = [votes.BJP, votes.Congress, votes.BRS];

    if(!pieChart){

        pieChart = new Chart(document.getElementById("voteChart"),{

            type:"pie",

            data:{

                labels:["BJP","Congress","BRS"],

                datasets:[{

                    data:pieData,

                    backgroundColor:[
                        "#FF9933",
                        "#007BFF",
                        "#FF4DA6"
                    ]

                }]

            }

        });

    }

    else{

        pieChart.data.datasets[0].data = pieData;
        pieChart.update();

    }

    const barCanvas = document.getElementById("barChart");

    if(barCanvas){

        if(!barChart){

            barChart = new Chart(barCanvas,{

                type:"bar",

                data:{

                    labels:["BJP","Congress","BRS"],

                    datasets:[{

                        label:"Votes",

                        data:pieData,

                        backgroundColor:[
                            "#FF9933",
                            "#007BFF",
                            "#FF4DA6"
                        ]

                    }]

                },

                options:{
                    responsive:true,
                    scales:{
                        y:{
                            beginAtZero:true
                        }
                    }
                }

            });

        }

        else{

            barChart.data.datasets[0].data = pieData;
            barChart.update();

        }

    }

}

// Refresh every second
loadDashboard();

setInterval(loadDashboard,1000);

// Logout
function logout(){

    window.location.href="index.html";

}

// Download Results
function downloadResults(){

    const votes = getVotes();

    const total = votes.BJP + votes.Congress + votes.BRS;

    const result = `
ONLINE VOTING MANAGEMENT SYSTEM

Election Results

----------------------------

BJP : ${votes.BJP}

Congress : ${votes.Congress}

BRS : ${votes.BRS}

----------------------------

Total Votes : ${total}

Generated Successfully
`;

    const blob = new Blob([result],{type:"text/plain"});

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "ElectionResults.txt";

    link.click();

}