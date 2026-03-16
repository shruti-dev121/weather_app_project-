const apiKey = "YOUR_API_KEY";

document.getElementById("getWeatherBtn").addEventListener("click", function () {

    const city = document.getElementById("cityInput").value;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
    .then(response => response.json())
    .then(data => {

        const temp = data.main.temp;
        const weather = data.weather[0].description;

        document.getElementById("weatherResult").innerHTML =
        `<h3>${city}</h3>
         <p>Temperature: ${temp} °C</p>
         <p>Weather: ${weather}</p>`;

    })
    .catch(error => {
        console.log("Error:", error);
    });

});