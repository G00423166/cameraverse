 
document.addEventListener("DOMContentLoaded", () => {
 
    fetch("get_cameras.php")
        .then(response => response.json())
        .then(data => {
 
            const cameraList = document.getElementById("camera-list");
 
            cameraList.innerHTML = "";
 
            data.data.forEach(camera => {
                //creates a div for each camera
                const card = document.createElement("div");
                //div name
                card.className = "camera-card";
 
                card.innerHTML = `
                    <h3>${camera.product_name}</h3>
                    <p>${camera.description}</p>
                    <p class="price">€${camera.price}</p>
                    <div class="stock-info">Loading stock...</div>
                `;
 
                cameraList.appendChild(card);
 
 });
 
        })
        .catch(error => console.error("Error:", error));
 
});
 
 