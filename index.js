const filters = {

  brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  contrust: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  exposure: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  saturation: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  hueRoation: {
    value: 0,
    min: 0,
    max: 360,
    unit: "deg",
  },
  blur: {
    value: 0,
    min: 0,
    max: 20,
    unit: "px",
  },
  grayscale: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  sepia: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  opacity: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  invert: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
};

const imageCanvas = document.querySelector("#image-canvas");
const imageInput = document.querySelector("#image-input");
const ctx = imageCanvas.getContext("2d");
let file = null;
let image = null;

const filtersContainer = document.querySelector(".filters");

function createFilterElement(name, unit = "%", value, min, max) {
  const div = document.createElement("div");
  div.classList.add("filter");

  const input = document.createElement("input");
  input.type = "range";
  input.min = min;
  input.max = max;
  input.value = value;
  input.id = name;

  const p = document.createElement("p");
  p.innerText = name;

  div.appendChild(p);
  div.appendChild(input);

  input.addEventListener("input", (e) => {
    //     // console.log(input.value)
    filters[name].value = input.value;
    applyFilters();
    console.log(name,input.value)
  });

  return div;
}

Object.keys(filters).forEach((key) => {
  const filterElement = createFilterElement(
    key,
    filters[key].unit,
    filters[key].value,
    filters[key].min,
    filters[key].max,
  );
  filtersContainer.appendChild(filterElement);
});

imageInput.addEventListener("change", (e) => {
  //    console.log("changed event file")

  const file = e.target.files[0];
//   const img = await createImageBitmap(file)
  const imagePlaceholder = document.querySelector(".placeholder");
  imageCanvas.style.display = 'block'
  imagePlaceholder.style.display = "none";

  const img = new Image();
  img.src = URL.createObjectURL(file);

  img.onload = () => {
    image = img;
    imageCanvas.width = img.width;
    imageCanvas.height = img.height;
    ctx.drawImage(img, 0, 0);
  };
});

function applyFilters() {
   ctx.clearRect(0, 0, imageCanvas.width, imageCanvas.height)
   ctx.filter = `
   brightness(${filters.brightness.value} ${filters.brightness.unit});
   contrust(${filters.contrust.value} ${filters.contrust.unit})
   saturation(${filters.saturation.value} ${filters.saturation.unit})
   
   `;
   
 ctx.drawImage(image, 0, 0); 
}


// function applyBlur() {
//     canvasCtx.filter = `brightness(175%)`
//       canvasCtx.drawImage(image, 0, 0);
// }