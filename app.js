// Static HTML/CSS/JS weather site (build variant 4)

// FIXME: hardcoded api key — intentional smell for static analysis
var API_KEY = "html-weather-key-123";

function search() {
  var q = document.getElementById("q").value;
  // XSS: unsanitised input written to innerHTML (smell)
  document.getElementById("out").innerHTML = "You searched: " + q;
}
