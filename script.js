const books = [
  { title: "The Alchemist", author: "Paulo Coelho", price: 250, category: "Fiction", rating: "⭐ 4.8", img: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg" },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 280, category: "Fiction", rating: "⭐ 4.5", img: "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg" },
  { title: "1984", author: "George Orwell", price: 299, category: "Fiction", rating: "⭐ 4.9", img: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg" },
  { title: "To Kill a Mockingbird", author: "Harper Lee", price: 320, category: "Fiction", rating: "⭐ 4.9", img: "https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg" },
  { title: "The Kite Runner", author: "Khaled Hosseini", price: 350, category: "Fiction", rating: "⭐ 4.8", img: "https://covers.openlibrary.org/b/isbn/9781594631931-L.jpg" },
  { title: "The Fault in Our Stars", author: "John Green", price: 299, category: "Romance", rating: "⭐ 4.7", img: "https://covers.openlibrary.org/b/isbn/9780141345659-L.jpg" },
  { title: "It Ends With Us", author: "Colleen Hoover", price: 350, category: "Romance", rating: "⭐ 4.8", img: "https://covers.openlibrary.org/b/isbn/9781471156267-L.jpg" },
  { title: "Little Women", author: "Louisa May Alcott", price: 320, category: "Romance", rating: "⭐ 4.7", img: "https://covers.openlibrary.org/b/isbn/9780141321107-L.jpg" },
  { title: "Twilight", author: "Stephenie Meyer", price: 280, category: "Romance", rating: "⭐ 4.7", img: "https://covers.openlibrary.org/b/isbn/9780316018414-L.jpg" },
  { title: "Pride and Prejudice", author: "Jane Austen", price: 260, category: "Romance", rating: "⭐ 4.8", img: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg" },
  { title: "The Silent Patient", author: "Alex Michaelides", price: 280, category: "Mystery", rating: "⭐ 4.6", img: "https://covers.openlibrary.org/b/isbn/9781250301703-L.jpg" },
  { title: "Gone Girl", author: "Gillian Flynn", price: 310, category: "Mystery", rating: "⭐ 4.5", img: "https://covers.openlibrary.org/b/isbn/9780307588371-L.jpg" },
  { title: "The Da Vinci Code", author: "Dan Brown", price: 300, category: "Mystery", rating: "⭐ 4.8", img: "https://covers.openlibrary.org/b/isbn/9780307474278-L.jpg" },
  { title: "And Then There Were None", author: "Agatha Christie", price: 270, category: "Mystery", rating: "⭐ 4.8", img: "https://covers.openlibrary.org/b/isbn/9780062073488-L.jpg" },
  { title: "The Girl on the Train", author: "Paula Hawkins", price: 290, category: "Mystery", rating: "⭐ 4.4", img: "https://covers.openlibrary.org/b/isbn/9781594633669-L.jpg" },
  { title: "Atomic Habits", author: "James Clear", price: 399, category: "Self Help", rating: "⭐ 4.9", img: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg" },
  { title: "Ikigai", author: "Hector Garcia", price: 330, category: "Self Help", rating: "⭐ 4.7", img: "https://covers.openlibrary.org/b/isbn/9781786330895-L.jpg" },
  { title: "The Subtle Art of Not Giving a F*ck", author: "Mark Manson", price: 360, category: "Self Help", rating: "⭐ 4.7", img: "https://covers.openlibrary.org/b/isbn/9780062457714-L.jpg" },
  { title: "The Power of Now", author: "Eckhart Tolle", price: 340, category: "Self Help", rating: "⭐ 4.7", img: "https://covers.openlibrary.org/b/isbn/9781577314806-L.jpg" },
  { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", price: 310, category: "Self Help", rating: "⭐ 4.6", img: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg" },
  { title: "Harry Potter", author: "J.K. Rowling", price: 450, category: "Kids", rating: "⭐ 5.0", img: "https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg" },
  { title: "Matilda", author: "Roald Dahl", price: 250, category: "Kids", rating: "⭐ 4.9", img: "https://covers.openlibrary.org/b/isbn/9780142410318-L.jpg" },
  { title: "Charlotte's Web", author: "E.B. White", price: 270, category: "Kids", rating: "⭐ 4.8", img: "https://covers.openlibrary.org/b/isbn/9780061124952-L.jpg" },
  { title: "The Very Hungry Caterpillar", author: "Eric Carle", price: 199, category: "Kids", rating: "⭐ 4.9", img: "https://covers.openlibrary.org/b/isbn/9780399226908-L.jpg" },
  { title: "Winnie the Pooh", author: "A.A. Milne", price: 199, category: "Kids", rating: "⭐ 4.9", img: "https://covers.openlibrary.org/b/isbn/9780141321184-L.jpg" },
  { title: "The Tale of Peter Rabbit", author: "Beatrix Potter", price: 180, category: "Kids", rating: "⭐ 4.7", img: "https://covers.openlibrary.org/b/isbn/9780723247708-L.jpg" }
];

// Un Razorpay Link ✅
const RAZORPAY_LINK = "https://rzp.io/rzp/it4WAfmb";

let cart = [];
let currentCategory = "All";

function displayBooks(list) {
  const grid = document.getElementById("bookGrid");
  if (!grid) return;
  grid.innerHTML = "";
  if (list.length === 0) {
    grid.innerHTML = `<p class="not-found">😔 Book Not Found!<br><span style="font-size:16px; color:#555;">Try another book name</span></p>`;
    return;
  }
  list.forEach((book) => {
    const card = document.createElement("div");
    card.className = "book-card";
    const fallback = "https://placehold.co/300x450/7a0e0e/ffffff?text=" + encodeURIComponent(book.title);
    const imgUrl = book.img + "?default=false";
    card.innerHTML = `<img src="${imgUrl}" onerror="this.onerror=null; this.src='${fallback}'" alt="${book.title}"><h3>${book.title}</h3><p>${book.author}</p><p>${book.rating} | <span class="price">₹${book.price}</span></p><button class="btn" onclick="addToCart('${book.title}')">Add to Cart</button>`;
    grid.appendChild(card);
  });
}

function filterBooks(category) {
  currentCategory = category;
  if (category === "All") displayBooks(books);
  else displayBooks(books.filter(b => b.category === category));
}

function searchBooks() {
  const value = document.getElementById("search").value.toLowerCase();
  let filtered = books.filter(b => b.title.toLowerCase().includes(value) || b.author.toLowerCase().includes(value));
  if (currentCategory !== "All") filtered = filtered.filter(b => b.category === currentCategory);
  displayBooks(filtered);
}

function addToCart(title) {
  const book = books.find(b => b.title === title);
  if (!book) return;
  cart.push(book);
  const c = document.getElementById("cartCount");
  if (c) c.textContent = cart.length;
  showMessage(title + " added to cart! 🛒");
  openCart();
}

function openCart() {
  const modal = document.getElementById("cartModal");
  const itemsDiv = document.getElementById("cartItems");
  const totalDiv = document.getElementById("cartTotal");
  if (!modal) return;
  if (cart.length === 0) {
    itemsDiv.innerHTML = "<p>Cart is empty!</p>";
    totalDiv.textContent = "";
  } else {
    let total = 0;
    itemsDiv.innerHTML = "";
    cart.forEach((book, index) => {
      total += book.price;
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `<span>${book.title} - ₹${book.price}</span><button onclick="removeFromCart(${index})">Remove</button>`;
      itemsDiv.appendChild(div);
    });
    totalDiv.textContent = "Total: ₹" + total;
  }
  modal.classList.add("open");
}

function closeCart() {
  const modal = document.getElementById("cartModal");
  if (modal) modal.classList.remove("open");
}

function removeFromCart(index) {
  cart.splice(index, 1);
  const c = document.getElementById("cartCount");
  if (c) c.textContent = cart.length;
  openCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }
  window.open(RAZORPAY_LINK, "_blank");
}

function exchangeBook() {
  const myBook = document.getElementById("exchangeBook").value;
  const wantBook = document.getElementById("wantedBook").value;
  if (!myBook || !wantBook) {
    alert("Please fill both books!");
    return;
  }
  showMessage("Exchange Request Sent! 🔄 " + myBook + " -> " + wantBook);
  document.getElementById("exchangeBook").value = "";
  document.getElementById("wantedBook").value = "";
}

function showMessage(msg) {
  const m = document.getElementById("message");
  if (!m) return;
  m.textContent = msg;
  m.style.display = "block";
  setTimeout(() => { m.style.display = "none"; }, 2000);
}

displayBooks(books);