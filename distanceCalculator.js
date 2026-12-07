function haversineDistance(position1, position2) {
  const dLatitude = degreesToRadians(position2.latitude - position1.latitude);
  const dLongitude = degreesToRadians(position2.longitude - position1.longitude);

  return 2 * RADIUS_EARTH_KM * Math.asin(
    Math.sqrt(
      haversine(dLatitude) +
      Math.cos(degreesToRadians(position1.latitude)) *
      Math.cos(degreesToRadians(position2.latitude)) *
      haversine(dLongitude)
    )
  );
}

// phi is an angle in radians. 
function haversine(phi) {
  return (1 - Math.cos(phi)) / 2;
}

function degreesToRadians(angleDegrees) {
  return angleDegrees * Math.PI / DEGREES_PER_PI_RADIANS;
}
