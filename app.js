const width = window.innerWidth;
const height = window.innerHeight;

let userMarker;
let destinationMarker;
let updateRoute;

// Room coordinates
const rooms = {
  "ENTRY": { x: 520, y: 665 },

  "MECHANICAL LAB": { x: 420, y: 120 },

  "CHEM LAB": { x: 820, y: 120 },

  "OPEN OFFICE SPACE": { x: 820, y: 240 },

  "PCB MANUFACTURING LAB": { x: 820, y: 340 },

  "PCB TESTING LAB": { x: 820, y: 440 },

  "PRINCIPAL INVESTIGATORS ROOM": { x: 820, y: 540 },

  "MEETING ROOM": { x: 820, y: 620 },

  "3D PRINTING LAB": { x: 820, y: 720 }
};

// ======================
// STAGE
// ======================

const stage = new Konva.Stage({
  container: "container",
  width: width,
  height: height,
  draggable: true,
});

const layer = new Konva.Layer();
stage.add(layer);

// ======================
// LOAD SVG
// ======================

const img = new Image();

img.onload = function () {

  const mapImage = new Konva.Image({
    image: img,
    x: 0,
    y: 0,
    width: 1000,
    height: 700,
  });

  layer.add(mapImage);

  // ======================
  // USER MARKER
  // ======================

  userMarker = new Konva.Circle({
    x: rooms["ENTRY"].x,
    y: rooms["ENTRY"].y,
    radius: 10,
    fill: "red",
    draggable: true,
  });

  layer.add(userMarker);

  // ======================
  // DESTINATION MARKER
  // ======================

  destinationMarker = new Konva.Circle({
    x: rooms["CHEM LAB"].x,
    y: rooms["CHEM LAB"].y,
    radius: 10,
    fill: "blue",
  });

  layer.add(destinationMarker);

  // ======================
  // ROUTE LINE
  // ======================

  const routeLine = new Konva.Line({
    points: [],
    stroke: "green",
    strokeWidth: 6,
    lineCap: "round",
    lineJoin: "round",
  });

  layer.add(routeLine);

  // ======================
  // UPDATE ROUTE
  // ======================

  updateRoute = function () {

    routeLine.points([
      userMarker.x(),
      userMarker.y(),

      650,
      userMarker.y(),

      650,
      destinationMarker.y(),

      destinationMarker.x(),
      destinationMarker.y()
    ]);

    layer.draw();
  };

  updateRoute();

  // ======================
  // USER DRAG
  // ======================

  userMarker.on("dragmove", updateRoute);

  layer.draw();
};

img.src = "./floor0.svg";

// ======================
// DROPDOWNS
// ======================

const startSelect =
  document.getElementById("startLocation");

const destinationSelect =
  document.getElementById("destinationLocation");

function updateNavigation() {

  if (!userMarker || !destinationMarker)
    return;

  const start =
    rooms[startSelect.value];

  const destination =
    rooms[destinationSelect.value];

  if (!start || !destination)
    return;

  userMarker.position({
    x: start.x,
    y: start.y
  });

  destinationMarker.position({
    x: destination.x,
    y: destination.y
  });

  updateRoute();

  document.getElementById(
    "destinationText"
  ).innerText =
    destinationSelect.value;
}

startSelect.addEventListener(
  "change",
  updateNavigation
);

destinationSelect.addEventListener(
  "change",
  updateNavigation
);

// ======================
// ZOOM
// ======================

stage.on("wheel", (e) => {

  e.evt.preventDefault();

  const scaleBy = 1.05;

  const oldScale = stage.scaleX();

  const pointer =
    stage.getPointerPosition();

  const mousePointTo = {
    x: (pointer.x - stage.x()) / oldScale,
    y: (pointer.y - stage.y()) / oldScale,
  };

  const newScale =
    e.evt.deltaY > 0
      ? oldScale / scaleBy
      : oldScale * scaleBy;

  stage.scale({
    x: newScale,
    y: newScale,
  });

  const newPos = {
    x: pointer.x - mousePointTo.x * newScale,
    y: pointer.y - mousePointTo.y * newScale,
  };

  stage.position(newPos);

  stage.batchDraw();
});