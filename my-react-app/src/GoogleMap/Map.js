import React, { useEffect } from 'react';
import logo from './Logo.png';
import './StyleMap.css';


const Map = () => 
{
    let map, directionsService, directionsDisplay, currentLocation;

    function initMap() 
    {
        currentLocation = { lat: 0, lng: 0 };
        map = new window.google.maps.Map(document.getElementById('map'), {
            center: currentLocation,
            zoom: 18
        });
        directionsService = new window.google.maps.DirectionsService();
        directionsDisplay = new window.google.maps.DirectionsRenderer();
        directionsDisplay.setMap(map);

        navigator.geolocation.getCurrentPosition(function (position) {
            currentLocation = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
            };

            map.setCenter(currentLocation);

            var marker = new window.google.maps.Marker({
                position: currentLocation,
                map: map,
                title: 'Current Location'
            });
        });
    }
    function loadScript(url, callback) {
        const script = document.createElement('script');
        script.src = url;
        script.onload = callback;
        script.onerror = () => {
            console.error(`Error loading script: ${url}`);
        };
        document.body.appendChild(script);
    }

    useEffect(() => {
        loadScript(`https://maps.googleapis.com/maps/api/js?key=AIzaSyDfJ4KrjD_b0b5wKUMKZFTQU6Erac6Hq10&callback=initMap`, () => {
            initMap();
        });

        loadScript(`https://maps.googleapis.com/maps/api/js?key=AIzaSyDfJ4KrjD_b0b5wKUMKZFTQU6Erac6Hq10&libraries=places&callback=initAutocomplete`, () => {
            // Initialize autocomplete after the script loads
            initAutocomplete();
        });
    }, []);

    function calculateAndDisplayRoute(directionsService, directionsRenderer, start, end) {
        directionsService.route({
            origin: start,
            destination: end,
            travelMode: window.google.maps.TravelMode.DRIVING
        }, (response, status) => {
            if (status === "OK") {
                directionsRenderer.setDirections(response);
                showTurns(response);
            } else {
                window.alert("Directions request failed due to " + status);
            }
        });
    }


    function initAutocomplete() {
        const searchInput = document.getElementById('destination');
        const autocomplete = new window.google.maps.places.Autocomplete(searchInput);
    }

    function calculateRoute() {
        var destination = document.getElementById('destination').value;
        var request = {
            origin: currentLocation,
            destination: destination,
            travelMode: 'DRIVING',
            drivingOptions: {
                departureTime: new Date(Date.now()),
            }
        };

        directionsService.route(request, function (result, status) {
            if (status === 'OK') {
                directionsDisplay.setDirections(result);
                showTravelTime();
                calculateAndDisplayRoute(directionsService, directionsDisplay, currentLocation, destination);
            }
        });
    }
    function showTravelTime() {
        var dest = document.getElementById('destination').value;

        var request = {
            origin: map.getCenter(),
            destination: dest,
            travelMode: 'DRIVING'
        };

        directionsService.route(request, function (result, status) {
            if (status === 'OK') {
                var route = result.routes[0];
                var duration = route.legs[0].duration.text;

               // document.getElementById('travelTime').innerHTML = "Estimated Travel Time: " + duration;
            }
        });
    }
  
    function showTurns(response) {
        const allCoordinates = [];
        const selectedRoute = response.routes[0];
        const steps = response.routes[0].legs[0].steps;
    
        selectedRoute.legs.forEach(leg => {
            leg.steps.forEach(step => {
                step.path.forEach(point => {
                    allCoordinates.push({
                        lat: point.lat(),
                        lng: point.lng()
                    });
                });
            });
        });
        const directionsContainer = document.getElementById("directions-container");
        let html = "";
        const instructions = [];
        for (let i = 0; i < steps.length; i++) {
          const instruction = steps[i].maneuver; // Corrected the typo
          const distance = steps[i].distance.value; // Get the distance in meters
          instructions.push({ maneuver: instruction, distance: distance });
            // Add the direction word and distance in meters to the HTML
            html += `<p>${instruction} (${distance} meters)</p>`;
        }
// המרת המערך לפורמט של Query String
const queryString = instructions.map(obj => {
    return Object.keys(obj).map(key => {
      return encodeURIComponent(key) + '=' + encodeURIComponent(obj[key]);
    }).join('&');
  }).join('&');
  
  // בניית ה-URL עם הנתונים שתשלחו
  const url = 'http://localhost:54000/sendCoordinates?' + queryString;
console.log("aaa")
fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  })
  .then(response => {
    if (!response.ok) {
      throw new Error('Failed to send coordinates to the server');
    }
    console.log('Coordinates sent successfully');
  })
  .catch(error => {
    console.error('Error:', error);
  });

}        
   
   
    return (
        <>
     <div className="centered-container">
            <div className="centered-content">
                <img src={logo} alt="Logo" style={{ width: 'auto', height: 'auto' }} />
                <div>
                    <label htmlFor="destination" className="color-text">Enter Destination:</label>
                    <input className="color-text" type="text" id="destination" placeholder="Search places..." />
                    <button className="color-text" onClick={calculateRoute}>Calculate Route</button>
                </div>
                <div id="directions-container" className="color-text"></div>
                {/* <div id="travelTime" className="color-text" ></div> */}
                <div id="map" ></div>
   
            </div>
        </div>
        </>
    );
};

export default Map;