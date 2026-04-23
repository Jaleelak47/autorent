# autorent
Exported from Caffeine project: AutoRent
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Car Rental</title>

<style>
    body {
        font-family: Arial, sans-serif;
        background: #111;
        color: #fff;
        margin: 0;
        padding: 20px;
    }

    h1 {
        text-align: center;
    }

    .container {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 20px;
        margin-top: 20px;
    }

    .card {
        background: #1c1c1c;
        border-radius: 10px;
        overflow: hidden;
        box-shadow: 0 0 10px rgba(0,0,0,0.5);
        text-align: center;
        padding-bottom: 10px;
    }

    .card img {
        width: 100%;
        height: 150px;
        object-fit: cover;
        transition: 0.3s;
    }

    /* Black & White when unavailable */
    .not-available img {
        filter: grayscale(100%);
        opacity: 0.6;
    }

    .title {
        font-size: 18px;
        margin: 10px 0;
    }

    .status {
        font-size: 14px;
        padding: 5px;
        border-radius: 5px;
        display: inline-block;
    }

    .available {
        background: green;
    }

    .unavailable {
        background: red;
    }
</style>
</head>

<body>

<h1>🚗 Car Rental Service</h1>

<div class="container" id="carContainer"></div>

<script>
const cars = [
    { name: "Baleno", img: "https://source.unsplash.com/400x300/?car", available: true },
    { name: "Fronx", img: "https://source.unsplash.com/400x300/?suv", available: false },
    { name: "Innova", img: "https://source.unsplash.com/400x300/?toyota", available: true },
    { name: "Fortuner", img: "https://source.unsplash.com/400x300/?fortuner", available: false },
    { name: "Thar", img: "https://source.unsplash.com/400x300/?jeep", available: true },
    { name: "Mahindra XUV", img: "https://source.unsplash.com/400x300/?mahindra", available: false },
    { name: "Swift", img: "https://source.unsplash.com/400x300/?hatchback", available: true }
];

const container = document.getElementById("carContainer");

cars.forEach(car => {
    const card = document.createElement("div");
    card.classList.add("card");

    if (!car.available) {
        card.classList.add("not-available");
    }

    card.innerHTML = `
        <img src="${car.img}" alt="${car.name}">
        <div class="title">${car.name}</div>
        <div class="status ${car.available ? 'available' : 'unavailable'}">
            ${car.available ? "Available" : "Not Available"}
        </div>
    `;

    container.appendChild(card);
});
</script>

</body>
</html>
