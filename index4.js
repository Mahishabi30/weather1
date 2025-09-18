function getWeather(){
    let city=document.getElementById("city")
    showWeather(city.value)
}
async function showWeather(city){
   const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
        'x-rapidapi-key': '420709976dmshfd8e0e5b98480bfp19b6d7jsn45ffae1c7ebe',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	if(!response.ok){
        throw new Error("weather not suppoted")
    }
    const result = await response.json();
	getdata(result)
} catch (error) {
	console.error(error);
}
}
function getdata(result){
    let item=document.getElementById("main")
    item.innerHTML=`
    <p>city:${result.name}</p>
    <p>temparature:${result.main.temp}</p>`;
}