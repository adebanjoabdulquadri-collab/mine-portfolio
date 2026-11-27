// ================================================
// map.js - shows "Epe, Lagos, Nigeria" on the map
// ================================================

// STEP 1: The place we want to show. Change this text to show a different place.
const placeName = "Epe";
const placeAddress = "Epe, Lagos, Nigeria";

// STEP 2: Grab the 4 elements on the page that we will change.
// We find each one by the id we gave it in contact.html.
const mapFrame = document.getElementById("map-frame");      // the map
const nameText = document.getElementById("place-name");     // "Epe"
const addressText = document.getElementById("place-address"); // "Epe, Lagos, Nigeria"
const openMapsLink = document.getElementById("open-maps");  // the "Open in Maps" button

// STEP 3: A function that puts a location on the page.
// It needs a latitude (lat) and a longitude (lon).
function showMap(lat, lon) {
  // Put the place name and address in the black info box
  nameText.textContent = placeName;
  addressText.textContent = placeAddress;

  // Point the map at the coordinates. "output=embed" lets Google Maps appear inside an iframe.
  mapFrame.src = "https://maps.google.com/maps?q=" + lat + "," + lon + "&z=12&output=embed";

  // Make the "Open in Maps" button open the same spot on the full Google Maps site
  openMapsLink.href = "https://www.google.com/maps/search/?api=1&query=" + lat + "," + lon;
}

// STEP 4: A function that asks the internet where Epe is.
// "async" lets us use "await" to wait for the answer from fetch.
async function loadMap() {
  try {
    // Build the web address of the free OpenStreetMap search API.
    // encodeURIComponent makes the text safe to put in a web address.
    const url = "https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" + encodeURIComponent(placeAddress);

    // Use fetch to ask that address for data, and wait until it replies
    const response = await fetch(url);

    // Turn the reply into a JavaScript list (array) of results
    const results = await response.json();

    // If the list is empty, the place was not found, so jump to the catch block below
    if (results.length === 0) {
      throw new Error("Place not found");
    }

    // The first result has the latitude and longitude of Epe
    const lat = results[0].lat;
    const lon = results[0].lon;

    // Show it on the map
    showMap(lat, lon);

  } catch (error) {
    // If anything went wrong (no internet, place not found...), show Epe using
    // fixed coordinates so the map is never empty.
    console.log("Could not fetch the location, using backup:", error);
    showMap(6.5841, 3.9833);
  }
}

// STEP 5: Run the function as soon as the page loads
loadMap();