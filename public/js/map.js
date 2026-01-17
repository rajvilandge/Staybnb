mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v11",
    center: listing.geometry.coordinates,
    zoom: 9
});

// ✅ ADD THIS PART HERE (before creating the marker)
const el = document.createElement("div");
el.className = "custom-marker";
el.innerHTML = '<i class=\"fa-regular fa-compass\"></i>';




// Now create marker using custom element
const marker = new mapboxgl.Marker({
    element: el
})
.setLngLat(listing.geometry.coordinates)
.setPopup(
    new mapboxgl.Popup({ offset: 25 }).setHTML(
        `<h4>${listing.title}</h4>
        <p>Exact location will be provided after booking</p>`
    )
)
.addTo(map);
