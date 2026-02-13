

const courses = [
    {
        id: 1,
        title: "Introduction to User Experience Design",
        instructor: "John Doe",
        rating: 4.6,
        reviews: 250,
        hours: 22,
        lectures: 155,
        level: "All levels",
        price: 45.00,
        image: "../images/a5ce67583529ebf79a21a3cf21d2e38bc1079e6e.png"
    },
    {
        id: 2,
        title: "Advanced UI Design Patterns",
        instructor: "Jane Smith",
        rating: 4.8,
        reviews: 120,
        hours: 15,
        lectures: 80,
        level: "Intermediate",
        price: 35.00,
        image: "../images/a5ce67583529ebf79a21a3cf21d2e38bc1079e6e.png"
    },
    {
        id: 3,
        title: "Advanced UI Design Patterns",
        instructor: "Jane Smith",
        rating: 4.8,
        reviews: 120,
        hours: 15,
        lectures: 80,
        level: "Intermediate",
        price: 35.00,
        image: "../images/a5ce67583529ebf79a21a3cf21d2e38bc1079e6e.png"
    }
];

const container = document.getElementById('cart');

function renderCart() {
    container.innerHTML = courses.map(course => `
        <div class="cart-item">
            <img src="${course.image}" class="course-img" alt="course image">
            
            <div class="item-details">
                <h3>${course.title}</h3>
                <p class="instructor">By ${course.instructor}</p>
                <div class="rating-row">
                    <span class="rating-score">${course.rating}</span>
                    <img src="../images/ratings.png" alt="star" >
                    <span class="text">(${course.reviews} rating)</span><img src="../images/Line 21.png" alt="line" > <span class="text">
                    ${course.hours} Total Hours. ${course.lectures} Lectures. ${course.level}
                </span>
                </div>
                <div class="btns">
                    <button class="save-btn">Save for later</button>
                    <img src="../images/Line 21.png" alt="line" >
                    <button class="remove-btn">Remove</button>
                </div>
            </div>

            <div class="price">$${course.price.toFixed(2)}</div>
        </div>
    `).join('');
}

renderCart();

document.getElementById("cart-btn").addEventListener("click",function(){
    window.location.href="../html/cart.html";
});
