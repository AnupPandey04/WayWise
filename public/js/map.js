const mapElement = document.getElementById("map");
const coordinates = JSON.parse(mapElement.dataset.coordinates);
maptilersdk.config.apiKey = mapElement.dataset.key;

const map = new maptilersdk.Map({
  container: "map",
  style: maptilersdk.MapStyle.BRIGHT,
  center: coordinates,
  zoom: 9,
});

const popup = new maptilersdk.Popup({ offset: 25 }).setText(mapElement.dataset.title);
new maptilersdk.Marker({ color: "#10574f" })
  .setLngLat(coordinates)
  .setPopup(popup)
  .addTo(map);
